<template>
  <n-drawer v-model:show="visible" :width="480" placement="right">
    <n-drawer-content v-if="feedback" :title="`家属反馈`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="家属姓名">{{ feedback.familyName }}</n-descriptions-item>
        <n-descriptions-item label="联系电话">{{ feedback.contactPhone }}</n-descriptions-item>
        <n-descriptions-item label="内容">{{ feedback.content }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag>{{ feedback.status }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="输出结果">{{ feedback.outputResult }}</n-descriptions-item>
        <n-descriptions-item label="命中规则">{{ feedback.hitRules.join(', ') }}</n-descriptions-item>
        <n-descriptions-item label="异常标签">{{ feedback.abnormalTags.join(', ') || '-' }}</n-descriptions-item>
      </n-descriptions>
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag } from 'naive-ui';
import { useFeedbackStore } from '@/stores/useFeedbackStore';

const props = defineProps<{ show: boolean; feedbackId: string | null }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const feedbackStore = useFeedbackStore();
const feedback = computed(() => feedbackStore.list.find(f => f.id === props.feedbackId));
</script>
