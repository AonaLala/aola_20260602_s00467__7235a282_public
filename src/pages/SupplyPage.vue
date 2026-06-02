<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">护理用品分配</h1>
      <n-space>
        <n-button @click="showFilter = true">筛选</n-button>
        <n-button type="primary" @click="openCreate">新增用品</n-button>
      </n-space>
    </div>

    <n-data-table :columns="columns" :data="filteredList" />

    <SupplyDrawer v-model:show="drawerVisible" :supply-id="selectedId" />
    <SupplyFormModal v-model:show="formVisible" @submit="onCreate" />
    <MultiFilterModal v-model:show="showFilter" :fields="filterFields" @apply="applyFilter" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { NDataTable, NSpace, NButton, useMessage } from 'naive-ui';
import { useSupplyStore } from '@/stores/useSupplyStore';
import type { CareSupply, DashboardFilter } from '@/types/entities';
import SupplyDrawer from '@/components/SupplyDrawer.vue';
import SupplyFormModal from '@/components/SupplyFormModal.vue';
import MultiFilterModal from '@/components/MultiFilterModal.vue';

const supplyStore = useSupplyStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const showFilter = ref(false);
const selectedId = ref<string | null>(null);
const activeFilter = ref<DashboardFilter>({});

onMounted(async () => {
  if (!supplyStore.loaded) await supplyStore.load();
});

const filteredList = computed(() => supplyStore.filtered(activeFilter.value));

const columns = [
  { title: '名称', key: 'name' },
  { title: '分类', key: 'category' },
  { title: '状态', key: 'status' },
  { title: '数量', key: 'quantity' },
  { title: '异常标签', key: 'abnormalTags' },
  {
    title: '操作',
    key: 'actions',
    render(row: CareSupply) {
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

async function onCreate(payload: Omit<CareSupply, 'id'>) {
  await supplyStore.add(payload);
  message.success('用品已新增');
  formVisible.value = false;
}

function applyFilter(filter: DashboardFilter) {
  activeFilter.value = filter;
}

import { h } from 'vue';

const filterFields = [
  { key: 'status', label: '状态', options: ['allocated', 'consumed', 'returned', 'expired'] },
];
</script>
