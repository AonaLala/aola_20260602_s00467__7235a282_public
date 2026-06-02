<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">照护任务详情</h1>
      <n-space>
        <n-button @click="showFilter = true">多维筛选</n-button>
        <n-button type="primary" @click="openCreate">新建任务</n-button>
        <n-button @click="exportData">导出 JSON</n-button>
      </n-space>
    </div>

    <n-data-table :columns="columns" :data="filteredList" :row-key="row => row.id" @update:checked-row-keys="handleCheck" />

    <n-space>
      <n-button :disabled="checkedRowKeys.length === 0" @click="batchReview">批量复核</n-button>
      <n-button :disabled="checkedRowKeys.length === 0" @click="batchArchive">批量归档</n-button>
    </n-space>

    <TaskDrawer v-model:show="drawerVisible" :task-id="selectedTaskId" @refresh="refresh" />
    <TaskFormModal v-model:show="formVisible" @submit="onCreate" />
    <MultiFilterModal v-model:show="showFilter" :fields="filterFields" @apply="applyFilter" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { NDataTable, NButton, NSpace, useMessage } from 'naive-ui';
import { useCareTaskStore } from '@/stores/useCareTaskStore';
import type { CareTask, DashboardFilter } from '@/types/entities';
import TaskDrawer from '@/components/TaskDrawer.vue';
import TaskFormModal from '@/components/TaskFormModal.vue';
import MultiFilterModal from '@/components/MultiFilterModal.vue';
import { exportJSON } from '@/utils/exportImport';

const taskStore = useCareTaskStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const showFilter = ref(false);
const selectedTaskId = ref<string | null>(null);
const checkedRowKeys = ref<string[]>([]);
const activeFilter = ref<DashboardFilter>({});

onMounted(async () => {
  if (!taskStore.loaded) await taskStore.load();
});

const filteredList = computed(() => taskStore.filtered(activeFilter.value));

const columns = [
  { type: 'selection' as const },
  { title: '编号', key: 'code', sorter: 'default' as const },
  { title: '名称', key: 'name' },
  { title: '负责人', key: 'assignee', filterOptions: [], filter: false },
  { title: '状态', key: 'status' },
  { title: '优先级分', key: 'priorityScore', sorter: 'default' as const },
  { title: '更新时间', key: 'updatedAt', sorter: 'default' as const },
  {
    title: '操作',
    key: 'actions',
    render(row: CareTask) {
      return h(NSpace, {}, {
        default: () => [
          h(NButton, { size: 'small', onClick: () => openDetail(row.id) }, { default: () => '详情' }),
          h(NButton, { size: 'small', onClick: () => toggleStatus(row) }, { default: () => '状态流转' }),
        ],
      });
    },
  },
];

function openDetail(id: string) {
  selectedTaskId.value = id;
  drawerVisible.value = true;
}

function openCreate() {
  formVisible.value = true;
}

async function onCreate(payload: Omit<CareTask, 'id' | 'createdAt' | 'updatedAt' | 'version'>) {
  await taskStore.add(payload);
  message.success('创建成功');
  formVisible.value = false;
}

function handleCheck(keys: (string | number)[]) {
  checkedRowKeys.value = keys as string[];
}

async function batchReview() {
  for (const id of checkedRowKeys.value) {
    await taskStore.update(id, { status: 'awaiting_review' });
  }
  message.success('批量复核已提交');
  checkedRowKeys.value = [];
}

async function batchArchive() {
  for (const id of checkedRowKeys.value) {
    const t = taskStore.list.find(i => i.id === id);
    if (!t?.residentRoomId) {
      message.warning(`任务 ${t?.code} 缺少房间关联，无法归档`);
      continue;
    }
    await taskStore.update(id, { status: 'archived' });
  }
  message.success('批量归档完成');
  checkedRowKeys.value = [];
}

function toggleStatus(row: CareTask) {
  const next: Record<string, string> = {
    pending: 'in_progress',
    in_progress: 'awaiting_review',
    awaiting_review: 'archived',
    disputed: 'awaiting_review',
  };
  if (next[row.status]) {
    taskStore.update(row.id, { status: next[row.status] as CareTask['status'] });
    message.success('状态已流转');
  }
}

function applyFilter(filter: DashboardFilter) {
  activeFilter.value = filter;
}

function exportData() {
  exportJSON(taskStore.list, 'care_tasks.json');
}

function refresh() {
  taskStore.load();
}

import { h } from 'vue';

const filterFields = [
  { key: 'status', label: '状态', options: ['pending', 'in_progress', 'awaiting_review', 'disputed', 'archived'] },
  { key: 'assignee', label: '负责人', options: ['李秀英', '张桂芳', '陈丽华', '王秀英', '赵淑华'] },
];
</script>
