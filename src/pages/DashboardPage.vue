<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold">业务对象总览</h1>
    <n-grid :cols="4" :x-gap="16" :y-gap="16">
      <n-gi>
        <n-card title="照护任务">
          <div class="text-3xl font-bold text-blue-600">{{ taskStore.list.length }}</div>
          <div class="text-sm text-gray-500">待复核 {{ pendingReviewCount }} / 争议 {{ disputedCount }}</div>
        </n-card>
      </n-gi>
      <n-gi>
        <n-card title="老人房间">
          <div class="text-3xl font-bold text-green-600">{{ roomStore.list.length }}</div>
          <div class="text-sm text-gray-500">入住 {{ occupiedCount }} / 隔离 {{ isolatedCount }}</div>
        </n-card>
      </n-gi>
      <n-gi>
        <n-card title="打卡记录">
          <div class="text-3xl font-bold text-orange-600">{{ checkInStore.list.length }}</div>
          <div class="text-sm text-gray-500">缺失 {{ missingCount }}</div>
        </n-card>
      </n-gi>
      <n-gi>
        <n-card title="异常交接">
          <div class="text-3xl font-bold text-red-600">{{ handoverStore.list.length }}</div>
          <div class="text-sm text-gray-500">待处理 {{ openHandoverCount }}</div>
        </n-card>
      </n-gi>
    </n-grid>

    <n-card title="打卡完整率分析">
      <div class="flex items-center space-x-4">
        <n-progress type="circle" :percentage="completenessRate" :status="completenessRate >= 90 ? 'success' : 'warning'" />
        <div>
          <div class="text-lg font-semibold">整体打卡完整率 {{ completenessRate }}%</div>
          <div class="text-sm text-gray-500">已确认 {{ confirmedCount }} / 缺失 {{ missingCount }}</div>
        </div>
      </div>
    </n-card>

    <n-card title="最近活跃">
      <n-data-table :columns="recentColumns" :data="recentTasks" :pagination="false" size="small" />
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { NGrid, NGi, NCard, NProgress, NDataTable } from 'naive-ui';
import { useCareTaskStore } from '@/stores/useCareTaskStore';
import { useRoomStore } from '@/stores/useRoomStore';
import { useCheckInStore } from '@/stores/useCheckInStore';
import { useHandoverStore } from '@/stores/useHandoverStore';

const taskStore = useCareTaskStore();
const roomStore = useRoomStore();
const checkInStore = useCheckInStore();
const handoverStore = useHandoverStore();

onMounted(async () => {
  if (!taskStore.loaded) await taskStore.load();
  if (!roomStore.loaded) await roomStore.load();
  if (!checkInStore.loaded) await checkInStore.load();
  if (!handoverStore.loaded) await handoverStore.load();
});

const pendingReviewCount = computed(() => taskStore.list.filter(t => t.status === 'awaiting_review').length);
const disputedCount = computed(() => taskStore.list.filter(t => t.status === 'disputed').length);
const occupiedCount = computed(() => roomStore.list.filter(r => r.status === 'occupied').length);
const isolatedCount = computed(() => roomStore.list.filter(r => r.status === 'isolated').length);
const missingCount = computed(() => checkInStore.list.filter(c => c.isMissing).length);
const confirmedCount = computed(() => checkInStore.list.filter(c => !!c.confirmedAt && !c.isMissing).length);
const completenessRate = computed(() => {
  const total = checkInStore.list.length;
  if (total === 0) return 100;
  return Math.round((confirmedCount.value / total) * 100);
});
const openHandoverCount = computed(() => handoverStore.list.filter(h => h.status === 'open' || h.status === 'processing').length);

const recentTasks = computed(() => taskStore.list.slice(0, 5).map(t => ({
  code: t.code,
  name: t.name,
  assignee: t.assignee,
  status: t.status,
  updatedAt: t.updatedAt,
})));

const recentColumns = [
  { title: '编号', key: 'code' },
  { title: '名称', key: 'name' },
  { title: '负责人', key: 'assignee' },
  { title: '状态', key: 'status' },
  { title: '更新时间', key: 'updatedAt' },
];
</script>
