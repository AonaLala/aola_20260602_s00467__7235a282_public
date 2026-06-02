<template>
  <n-drawer v-model:show="visible" :width="560" placement="right">
    <n-drawer-content v-if="task" :title="`照护任务 - ${task.code}`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="编号">{{ task.code }}</n-descriptions-item>
        <n-descriptions-item label="名称">{{ task.name }}</n-descriptions-item>
        <n-descriptions-item label="负责人">{{ task.assignee }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag>{{ task.status }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="优先级分">{{ task.priorityScore }}</n-descriptions-item>
        <n-descriptions-item label="版本">{{ task.version }}</n-descriptions-item>
        <n-descriptions-item label="更新时间">{{ task.updatedAt }}</n-descriptions-item>
      </n-descriptions>

      <n-divider />
      <div class="font-bold mb-2">领域评分解释</div>
      <ScoreExplanationCard :explanation="explanation" />

      <n-divider />
      <div class="font-bold mb-2">关联打卡记录</div>
      <n-data-table :columns="ciColumns" :data="checkIns" size="small" />

      <n-divider />
      <div class="font-bold mb-2">关联异常交接</div>
      <n-data-table :columns="hoColumns" :data="handovers" size="small" />
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag, NDivider, NDataTable } from 'naive-ui';
import { useCareTaskStore } from '@/stores/useCareTaskStore';
import { useCheckInStore } from '@/stores/useCheckInStore';
import { useHandoverStore } from '@/stores/useHandoverStore';
import { useFeedbackStore } from '@/stores/useFeedbackStore';
import { computeScoreExplanation } from '@/utils/domainCalc';
import type { ScoreExplanation } from '@/types/entities';
import ScoreExplanationCard from './ScoreExplanationCard.vue';

const props = defineProps<{
  show: boolean;
  taskId: string | null;
}>();

const emit = defineEmits<{
  (e: 'update:show', v: boolean): void;
  (e: 'refresh'): void;
}>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const taskStore = useCareTaskStore();
const checkInStore = useCheckInStore();
const handoverStore = useHandoverStore();
const feedbackStore = useFeedbackStore();

const task = computed(() => taskStore.list.find(t => t.id === props.taskId));
const checkIns = computed(() => props.taskId ? checkInStore.byTask(props.taskId) : []);
const handovers = computed(() => props.taskId ? handoverStore.byTask(props.taskId) : []);

const explanation = computed<ScoreExplanation>(() => {
  if (!props.taskId || !task.value) return { score: 100, hitRules: [], deductions: [], suggestions: [] };
  const roomId = task.value.residentRoomId || '';
  const feedbacks = feedbackStore.byRoom(roomId);
  const abnormalCount = handovers.value.filter(h => h.status !== 'closed').length;
  const dwellHours = Math.floor((Date.now() - new Date(task.value.createdAt).getTime()) / 3600000);
  return computeScoreExplanation(checkIns.value, handovers.value, feedbacks, abnormalCount, dwellHours);
});

const ciColumns = [
  { title: '来源', key: 'source' },
  { title: '确认人', key: 'confirmedBy' },
  { title: '缺失', key: 'isMissing' },
];

const hoColumns = [
  { title: '触发原因', key: 'triggerReason' },
  { title: '处理人', key: 'handler' },
  { title: '状态', key: 'status' },
];
</script>
