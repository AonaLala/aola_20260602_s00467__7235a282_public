<template>
  <n-drawer v-model:show="visible" :width="480" placement="right">
    <n-drawer-content v-if="supply" :title="`护理用品 - ${supply.name}`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="名称">{{ supply.name }}</n-descriptions-item>
        <n-descriptions-item label="分类">{{ supply.category }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag>{{ supply.status }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="数量">{{ supply.quantity }} {{ supply.unit }}</n-descriptions-item>
        <n-descriptions-item label="输出结果">{{ supply.outputResult }}</n-descriptions-item>
        <n-descriptions-item label="命中规则">{{ supply.hitRules.join(', ') }}</n-descriptions-item>
        <n-descriptions-item label="异常标签">{{ supply.abnormalTags.join(', ') || '-' }}</n-descriptions-item>
      </n-descriptions>
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag } from 'naive-ui';
import { useSupplyStore } from '@/stores/useSupplyStore';

const props = defineProps<{ show: boolean; supplyId: string | null }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const supplyStore = useSupplyStore();
const supply = computed(() => supplyStore.list.find(s => s.id === props.supplyId));
</script>
