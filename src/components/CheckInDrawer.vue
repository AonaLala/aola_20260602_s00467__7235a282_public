<template>
  <n-drawer v-model:show="visible" :width="480" placement="right">
    <n-drawer-content v-if="record" :title="`打卡记录`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="来源">{{ record.source }}</n-descriptions-item>
        <n-descriptions-item label="截止时间">{{ record.deadline }}</n-descriptions-item>
        <n-descriptions-item label="确认人">{{ record.confirmedBy || '-' }}</n-descriptions-item>
        <n-descriptions-item label="确认时间">{{ record.confirmedAt || '-' }}</n-descriptions-item>
        <n-descriptions-item label="风险等级">
          <n-tag :type="record.riskLevel === 'critical' ? 'error' : record.riskLevel === 'high' ? 'warning' : 'default'">{{ record.riskLevel }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="缺失">{{ record.isMissing ? '是' : '否' }}</n-descriptions-item>
        <n-descriptions-item label="备注">{{ record.note }}</n-descriptions-item>
      </n-descriptions>
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag } from 'naive-ui';
import { useCheckInStore } from '@/stores/useCheckInStore';

const props = defineProps<{ show: boolean; checkInId: string | null }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const checkInStore = useCheckInStore();
const record = computed(() => checkInStore.list.find(c => c.id === props.checkInId));
</script>
