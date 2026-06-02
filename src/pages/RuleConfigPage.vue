<template>
  <div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">规则配置面板</h1>
      <n-space>
        <n-button @click="exportRules">导出规则</n-button>
        <n-button type="primary" @click="openCreate">新增规则</n-button>
      </n-space>
    </div>

    <n-data-table :columns="columns" :data="ruleStore.list" />

    <RuleDrawer v-model:show="drawerVisible" :rule-id="selectedId" />
    <RuleFormModal v-model:show="formVisible" @submit="onCreate" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { NDataTable, NSpace, NButton, NSwitch, useMessage } from 'naive-ui';
import { useRuleStore } from '@/stores/useRuleStore';
import type { RuleConfig } from '@/types/entities';
import RuleDrawer from '@/components/RuleDrawer.vue';
import RuleFormModal from '@/components/RuleFormModal.vue';
import { exportJSON } from '@/utils/exportImport';

const ruleStore = useRuleStore();
const message = useMessage();

const drawerVisible = ref(false);
const formVisible = ref(false);
const selectedId = ref<string | null>(null);

onMounted(async () => {
  if (!ruleStore.loaded) await ruleStore.load();
});

const columns = [
  { title: '名称', key: 'name' },
  { title: '描述', key: 'description' },
  { title: '分类', key: 'category' },
  { title: '优先级', key: 'priority', sorter: 'default' as const },
  {
    title: '启用',
    key: 'enabled',
    render(row: RuleConfig) {
      return h(NSwitch, {
        value: row.enabled,
        onUpdateValue: (v: boolean) => ruleStore.update(row.id, { enabled: v }),
      });
    },
  },
  {
    title: '操作',
    key: 'actions',
    render(row: RuleConfig) {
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

async function onCreate(payload: Omit<RuleConfig, 'id' | 'computedAt'>) {
  await ruleStore.add(payload);
  message.success('规则已创建');
  formVisible.value = false;
}

function exportRules() {
  exportJSON(ruleStore.list, 'rule_configs.json');
}

import { h } from 'vue';
</script>
