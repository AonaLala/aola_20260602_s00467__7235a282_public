<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">家属反馈</h1>
      <n-space>
        <n-button @click="showFilter = true">筛选</n-button>
        <n-button type="primary" @click="openCreate">登记反馈</n-button>
      </n-space>
    </div>

    <n-data-table :columns="columns" :data="filteredList" />

    <FeedbackDrawer v-model:show="drawerVisible" :feedback-id="selectedId" />
    <FeedbackFormModal v-model:show="formVisible" @submit="onCreate" />
    <MultiFilterModal v-model:show="showFilter" :fields="filterFields" @apply="applyFilter" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { NDataTable, NSpace, NButton, useMessage } from 'naive-ui';
import { useFeedbackStore } from '@/stores/useFeedbackStore';
import type { FamilyFeedback, DashboardFilter } from '@/types/entities';
import FeedbackDrawer from '@/components/FeedbackDrawer.vue';
import FeedbackFormModal from '@/components/FeedbackFormModal.vue';
import MultiFilterModal from '@/components/MultiFilterModal.vue';

const feedbackStore = useFeedbackStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const showFilter = ref(false);
const selectedId = ref<string | null>(null);
const activeFilter = ref<DashboardFilter>({});

onMounted(async () => {
  if (!feedbackStore.loaded) await feedbackStore.load();
});

const filteredList = computed(() => feedbackStore.filtered(activeFilter.value));

const columns = [
  { title: '家属姓名', key: 'familyName' },
  { title: '内容', key: 'content' },
  { title: '状态', key: 'status' },
  { title: '异常标签', key: 'abnormalTags' },
  {
    title: '操作',
    key: 'actions',
    render(row: FamilyFeedback) {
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

async function onCreate(payload: Omit<FamilyFeedback, 'id'>) {
  await feedbackStore.add(payload);
  message.success('反馈已登记');
  formVisible.value = false;
}

function applyFilter(filter: DashboardFilter) {
  activeFilter.value = filter;
}

import { h } from 'vue';

const filterFields = [
  { key: 'status', label: '状态', options: ['submitted', 'acknowledged', 'in_progress', 'closed'] },
];
</script>
