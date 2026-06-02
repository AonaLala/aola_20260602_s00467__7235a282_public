<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">核对打卡质量专区</h1>
      <n-space>
        <n-button @click="showFilter = true">筛选</n-button>
        <n-button type="primary" @click="openCreate">补录打卡</n-button>
      </n-space>
    </div>

    <n-card title="打卡质量热力格">
      <div class="grid grid-cols-6 gap-2">
        <div
          v-for="ci in checkInStore.list"
          :key="ci.id"
          class="h-16 rounded flex items-center justify-center text-xs text-white cursor-pointer"
          :class="heatClass(ci)"
          @click="openDetail(ci.id)"
        >
          <div class="text-center">
            <div>{{ ci.confirmedBy || '未确认' }}</div>
            <div>{{ ci.isMissing ? '缺失' : '正常' }}</div>
          </div>
        </div>
      </div>
    </n-card>

    <n-data-table :columns="columns" :data="filteredList" />

    <CheckInDrawer v-model:show="drawerVisible" :check-in-id="selectedId" />
    <CheckInFormModal v-model:show="formVisible" @submit="onCreate" />
    <MultiFilterModal v-model:show="showFilter" :fields="filterFields" @apply="applyFilter" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { NDataTable, NCard, NSpace, NButton, useMessage } from 'naive-ui';
import { useCheckInStore } from '@/stores/useCheckInStore';
import type { CheckInRecord, DashboardFilter } from '@/types/entities';
import CheckInDrawer from '@/components/CheckInDrawer.vue';
import CheckInFormModal from '@/components/CheckInFormModal.vue';
import MultiFilterModal from '@/components/MultiFilterModal.vue';

const checkInStore = useCheckInStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const showFilter = ref(false);
const selectedId = ref<string | null>(null);
const activeFilter = ref<DashboardFilter>({});

onMounted(async () => {
  if (!checkInStore.loaded) await checkInStore.load();
});

const filteredList = computed(() => checkInStore.filtered(activeFilter.value));

function heatClass(ci: CheckInRecord) {
  if (ci.isMissing) return 'bg-red-500';
  if (ci.riskLevel === 'critical') return 'bg-orange-600';
  if (ci.riskLevel === 'high') return 'bg-orange-400';
  if (ci.riskLevel === 'medium') return 'bg-yellow-400 text-black';
  return 'bg-green-500';
}

const columns = [
  { title: '任务ID', key: 'taskId' },
  { title: '来源', key: 'source' },
  { title: '截止时间', key: 'deadline' },
  { title: '确认人', key: 'confirmedBy' },
  { title: '风险等级', key: 'riskLevel' },
  { title: '缺失', key: 'isMissing' },
  {
    title: '操作',
    key: 'actions',
    render(row: CheckInRecord) {
      return h(NButton, { size: 'small', onClick: () => openDetail(row.id) }, { default: () => '详情' });
    },
  },
];

function openDetail(id: string) {
  selectedId.value = id;
  drawerVisible.value = true;
}

function openCreate() {
  formVisible.value = true;
}

async function onCreate(payload: Omit<CheckInRecord, 'id'>) {
  await checkInStore.add(payload);
  message.success('打卡补录成功');
  formVisible.value = false;
}

function applyFilter(filter: DashboardFilter) {
  activeFilter.value = filter;
}

import { h } from 'vue';

const filterFields = [
  { key: 'status', label: '状态', options: ['missing', 'completed'] },
  { key: 'riskLevel', label: '风险等级', options: ['low', 'medium', 'high', 'critical'] },
];
</script>
