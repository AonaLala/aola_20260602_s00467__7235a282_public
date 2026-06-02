<template>
  <n-drawer v-model:show="visible" :width="560" placement="right">
    <n-drawer-content v-if="rule" :title="`规则 - ${rule.name}`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="名称">{{ rule.name }}</n-descriptions-item>
        <n-descriptions-item label="描述">{{ rule.description }}</n-descriptions-item>
        <n-descriptions-item label="分类">
          <n-tag>{{ rule.category }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="优先级">{{ rule.priority }}</n-descriptions-item>
        <n-descriptions-item label="启用">{{ rule.enabled ? '是' : '否' }}</n-descriptions-item>
        <n-descriptions-item label="输出结果">{{ rule.outputResult }}</n-descriptions-item>
        <n-descriptions-item label="命中规则">{{ rule.hitRules.join(', ') }}</n-descriptions-item>
      </n-descriptions>
      <n-divider />
      <div class="font-bold mb-2">输入参数</div>
      <pre class="bg-gray-100 p-2 rounded text-xs overflow-auto">{{ JSON.stringify(rule.inputParams, null, 2) }}</pre>
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag, NDivider } from 'naive-ui';
import { useRuleStore } from '@/stores/useRuleStore';

const props = defineProps<{ show: boolean; ruleId: string | null }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const ruleStore = useRuleStore();
const rule = computed(() => ruleStore.list.find(r => r.id === props.ruleId));
</script>
