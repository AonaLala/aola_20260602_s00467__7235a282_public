<template>
  <n-drawer v-model:show="visible" :width="480" placement="right">
    <n-drawer-content v-if="shift" :title="`班次 - ${shift.name}`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="名称">{{ shift.name }}</n-descriptions-item>
        <n-descriptions-item label="开始时间">{{ shift.startTime }}</n-descriptions-item>
        <n-descriptions-item label="结束时间">{{ shift.endTime }}</n-descriptions-item>
        <n-descriptions-item label="负责人">{{ shift.assignees.join(', ') }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag>{{ shift.status }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="输出结果">{{ shift.outputResult }}</n-descriptions-item>
        <n-descriptions-item label="异常标签">{{ shift.abnormalTags.join(', ') || '-' }}</n-descriptions-item>
      </n-descriptions>
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag } from 'naive-ui';
import { useShiftStore } from '@/stores/useShiftStore';

const props = defineProps<{ show: boolean; shiftId: string | null }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const shiftStore = useShiftStore();
const shift = computed(() => shiftStore.list.find(s => s.id === props.shiftId));
</script>
