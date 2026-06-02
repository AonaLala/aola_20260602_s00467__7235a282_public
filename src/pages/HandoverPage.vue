<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">生成异常交接复核</h1>
      <n-space>
        <n-button @click="showFilter = true">筛选</n-button>
        <n-button type="primary" @click="openCreate">生成异常交接</n-button>
      </n-space>
    </div>

    <n-data-table :columns="columns" :data="filteredList" />

    <HandoverDrawer v-model:show="drawerVisible" :handover-id="selectedId" />
    <HandoverFormModal v-model:show="formVisible" @submit="onCreate" />
    <MultiFilterModal v-model:show="showFilter" :fields="filterFields" @apply="applyFilter" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { NDataTable, NSpace, NButton, useMessage } from 'naive-ui';
import { useHandoverStore } from '@/stores/useHandoverStore';
import type { HandoverRecord, DashboardFilter } from '@/types/entities';
import HandoverDrawer from '@/components/HandoverDrawer.vue';
import HandoverFormModal from '@/components/HandoverFormModal.vue';
import MultiFilterModal from '@/components/MultiFilterModal.vue';

const handoverStore = useHandoverStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const showFilter = ref(false);
const selectedId = ref<string | null>(null);
const activeFilter = ref<DashboardFilter>({});

onMounted(async () => {
  if (!handoverStore.loaded) await handoverStore.load();
});

const filteredList = computed(() => handoverStore.filtered(activeFilter.value));

const columns = [
  { title: '触发原因', key: 'triggerReason' },
  { title: '处理人', key: 'handler' },
  { title: '状态', key: 'status' },
  { title: '创建时间', key: 'createdAt' },
  { title: '关闭时间', key: 'closedAt' },
  {
    title: '操作',
    key: 'actions',
    render(row: HandoverRecord) {
      return h(NSpace, {}, {
        default: () => [
          h(NButton, { size: 'small', onClick: () => openDetail(row.id) }, { default: () => '详情' }),
          h(NButton, { size: 'small', onClick: () => resolveItem(row) }, { default: () => '关闭' }),
        ],
      });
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

async function onCreate(payload: Omit<HandoverRecord, 'id' | 'createdAt' | 'version' | 'previousVersionId'>) {
  await handoverStore.add(payload);
  message.success('异常交接已生成');
  formVisible.value = false;
}

async function resolveItem(row: HandoverRecord) {
  await handoverStore.update(row.id, { status: 'closed', closedAt: new Date().toISOString() });
  message.success('已关闭');
}

function applyFilter(filter: DashboardFilter) {
  activeFilter.value = filter;
}

import { h } from 'vue';

const filterFields = [
  { key: 'status', label: '状态', options: ['open', 'processing', 'resolved', 'closed'] },
];
</script>
