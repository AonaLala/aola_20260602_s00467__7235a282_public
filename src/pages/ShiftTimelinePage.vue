<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">班次时间线</h1>
      <n-space>
        <n-button @click="showFilter = true">筛选</n-button>
        <n-button type="primary" @click="openCreate">新增班次</n-button>
      </n-space>
    </div>

    <n-timeline>
      <n-timeline-item
        v-for="shift in filteredList"
        :key="shift.id"
        :type="timelineType(shift.status)"
        :title="shift.name"
        :content="`${shift.assignees.join(', ')} | ${shift.outputResult}`"
        :time="`${shift.startTime} ~ ${shift.endTime}`"
      />
    </n-timeline>

    <ShiftDrawer v-model:show="drawerVisible" :shift-id="selectedId" />
    <ShiftFormModal v-model:show="formVisible" @submit="onCreate" />
    <MultiFilterModal v-model:show="showFilter" :fields="filterFields" @apply="applyFilter" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { NTimeline, NTimelineItem, NSpace, NButton, useMessage } from 'naive-ui';
import { useShiftStore } from '@/stores/useShiftStore';
import type { ShiftRecord, DashboardFilter } from '@/types/entities';
import ShiftDrawer from '@/components/ShiftDrawer.vue';
import ShiftFormModal from '@/components/ShiftFormModal.vue';
import MultiFilterModal from '@/components/MultiFilterModal.vue';

const shiftStore = useShiftStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const showFilter = ref(false);
const selectedId = ref<string | null>(null);
const activeFilter = ref<DashboardFilter>({});

onMounted(async () => {
  if (!shiftStore.loaded) await shiftStore.load();
});

const filteredList = computed(() => shiftStore.filtered(activeFilter.value));

function timelineType(status: ShiftRecord['status']) {
  const map: Record<string, 'default' | 'success' | 'info' | 'warning' | 'error'> = {
    scheduled: 'default',
    active: 'info',
    handover: 'warning',
    completed: 'success',
  };
  return map[status] || 'default';
}

function openDetail(id: string) {
  selectedId.value = id;
  drawerVisible.value = true;
}

function openCreate() {
  formVisible.value = true;
}

async function onCreate(payload: Omit<ShiftRecord, 'id'>) {
  await shiftStore.add(payload);
  message.success('班次已创建');
  formVisible.value = false;
}

function applyFilter(filter: DashboardFilter) {
  activeFilter.value = filter;
}

const filterFields = [
  { key: 'status', label: '状态', options: ['scheduled', 'active', 'handover', 'completed'] },
];
</script>
