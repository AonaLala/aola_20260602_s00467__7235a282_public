<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">老人房间矩阵</h1>
      <n-space>
        <n-button @click="showFilter = true">筛选</n-button>
        <n-button type="primary" @click="openCreate">新增房间</n-button>
      </n-space>
    </div>

    <n-card>
      <div class="grid grid-cols-5 gap-4">
        <div
          v-for="room in filteredList"
          :key="room.id"
          class="border rounded-lg p-4 cursor-pointer transition hover:shadow-md"
          :class="cellClass(room.status)"
          @click="openDetail(room.id)"
        >
          <div class="font-bold text-lg">{{ room.code }}</div>
          <div class="text-sm">{{ room.name }}</div>
          <div class="text-xs mt-1">{{ room.residentName }}</div>
          <n-tag :type="tagType(room.status)" size="small" class="mt-2">{{ statusText(room.status) }}</n-tag>
        </div>
      </div>
    </n-card>

    <RoomDrawer v-model:show="drawerVisible" :room-id="selectedRoomId" />
    <RoomFormModal v-model:show="formVisible" @submit="onCreate" />
    <MultiFilterModal v-model:show="showFilter" :fields="filterFields" @apply="applyFilter" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { NCard, NTag, NSpace, NButton, useMessage } from 'naive-ui';
import { useRoomStore } from '@/stores/useRoomStore';
import type { ResidentRoom, DashboardFilter } from '@/types/entities';
import RoomDrawer from '@/components/RoomDrawer.vue';
import RoomFormModal from '@/components/RoomFormModal.vue';
import MultiFilterModal from '@/components/MultiFilterModal.vue';

const roomStore = useRoomStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const showFilter = ref(false);
const selectedRoomId = ref<string | null>(null);
const activeFilter = ref<DashboardFilter>({});

onMounted(async () => {
  if (!roomStore.loaded) await roomStore.load();
});

const filteredList = computed(() => roomStore.filtered(activeFilter.value));

function cellClass(status: ResidentRoom['status']) {
  const map: Record<string, string> = {
    occupied: 'bg-blue-50 border-blue-200',
    vacant: 'bg-gray-50 border-gray-200',
    maintenance: 'bg-orange-50 border-orange-200',
    isolated: 'bg-red-50 border-red-200',
  };
  return map[status] || 'bg-white';
}

function tagType(status: ResidentRoom['status']) {
  const map: Record<string, 'default' | 'success' | 'warning' | 'error'> = {
    occupied: 'success',
    vacant: 'default',
    maintenance: 'warning',
    isolated: 'error',
  };
  return map[status] || 'default';
}

function statusText(status: ResidentRoom['status']) {
  const map: Record<string, string> = {
    occupied: '入住',
    vacant: '空置',
    maintenance: '维修',
    isolated: '隔离',
  };
  return map[status] || status;
}

function openDetail(id: string) {
  selectedRoomId.value = id;
  drawerVisible.value = true;
}

function openCreate() {
  formVisible.value = true;
}

async function onCreate(payload: Omit<ResidentRoom, 'id' | 'createdAt' | 'updatedAt'>) {
  await roomStore.add(payload);
  message.success('房间已创建');
  formVisible.value = false;
}

function applyFilter(filter: DashboardFilter) {
  activeFilter.value = filter;
}

const filterFields = [
  { key: 'status', label: '状态', options: ['occupied', 'vacant', 'maintenance', 'isolated'] },
  { key: 'assignee', label: '负责人', options: ['李秀英', '张桂芳', '陈丽华', '王秀英', '赵淑华'] },
];
</script>
