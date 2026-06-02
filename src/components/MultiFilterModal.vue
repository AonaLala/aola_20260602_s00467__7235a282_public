<template>
  <n-modal v-model:show="visible" title="多维筛选" preset="card" class="w-[480px]">
    <n-form :model="form" label-placement="left" label-width="80">
      <n-form-item v-for="field in fields" :key="field.key" :label="field.label">
        <n-select v-model:value="form[field.key]" multiple :options="field.options.map(o => ({ label: o, value: o }))" clearable />
      </n-form-item>
      <n-form-item label="关键词">
        <n-input v-model:value="form.query" placeholder="输入关键词搜索" clearable />
      </n-form-item>
    </n-form>
    <template #footer>
      <n-space justify="end">
        <n-button @click="visible = false">取消</n-button>
        <n-button type="primary" @click="apply">应用</n-button>
      </n-space>
    </template>
  </n-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { NModal, NForm, NFormItem, NSelect, NInput, NButton, NSpace } from 'naive-ui';
import type { DashboardFilter } from '@/types/entities';

interface FilterField {
  key: string;
  label: string;
  options: string[];
}

const props = defineProps<{
  show: boolean;
  fields: FilterField[];
}>();

const emit = defineEmits<{
  (e: 'update:show', v: boolean): void;
  (e: 'apply', filter: DashboardFilter): void;
}>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const form = ref<Record<string, string[]> & { query?: string }>({});

function apply() {
  const filter: DashboardFilter = {};
  for (const field of props.fields) {
    const val = form.value[field.key];
    if (val && val.length) {
      (filter as Record<string, unknown>)[field.key] = val;
    }
  }
  if (form.value.query) filter.query = form.value.query;
  emit('apply', filter);
  visible.value = false;
}
</script>
