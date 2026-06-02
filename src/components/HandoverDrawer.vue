<template>
  <n-drawer v-model:show="visible" :width="560" placement="right">
    <n-drawer-content v-if="record" :title="`异常交接`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="触发原因">{{ record.triggerReason }}</n-descriptions-item>
        <n-descriptions-item label="处理人">{{ record.handler }}</n-descriptions-item>
        <n-descriptions-item label="处理结论">{{ record.conclusion || '-' }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag>{{ record.status }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="版本">{{ record.version }}</n-descriptions-item>
        <n-descriptions-item label="创建时间">{{ record.createdAt }}</n-descriptions-item>
        <n-descriptions-item label="关闭时间">{{ record.closedAt || '-' }}</n-descriptions-item>
      </n-descriptions>
      <n-divider />
      <div class="font-bold mb-2">证据快照</div>
      <pre class="bg-gray-100 p-2 rounded text-xs overflow-auto">{{ JSON.stringify(record.evidenceSnapshot, null, 2) }}</pre>
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag, NDivider } from 'naive-ui';
import { useHandoverStore } from '@/stores/useHandoverStore';

const props = defineProps<{ show: boolean; handoverId: string | null }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const handoverStore = useHandoverStore();
const record = computed(() => handoverStore.list.find(h => h.id === props.handoverId));
</script>
