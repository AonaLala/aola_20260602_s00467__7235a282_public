<template>
  <n-modal v-model:show="visible" title="新增规则" preset="card" class="w-[560px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="规则名称" path="name">
        <n-input v-model:value="form.name" />
      </n-form-item>
      <n-form-item label="描述" path="description">
        <n-input v-model:value="form.description" type="textarea" />
      </n-form-item>
      <n-form-item label="分类" path="category">
        <n-select v-model:value="form.category" :options="categoryOptions" />
      </n-form-item>
      <n-form-item label="优先级" path="priority">
        <n-input-number v-model:value="form.priority" />
      </n-form-item>
      <n-form-item label="输出结果" path="outputResult">
        <n-input v-model:value="form.outputResult" />
      </n-form-item>
    </n-form>
    <template #footer>
      <n-space justify="end">
        <n-button @click="visible = false">取消</n-button>
        <n-button type="primary" @click="submit">提交</n-button>
      </n-space>
    </template>
  </n-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { NModal, NForm, NFormItem, NInput, NSelect, NInputNumber, NButton, NSpace, type FormRules } from 'naive-ui';
import type { RuleConfig } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<RuleConfig, 'id' | 'computedAt'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const formRef = ref();
const form = ref({
  name: '',
  description: '',
  inputParams: {},
  outputResult: '',
  hitRules: [] as string[],
  abnormalTags: [] as string[],
  enabled: true,
  priority: 1,
  category: 'checkin' as RuleConfig['category'],
});

const rules: FormRules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
};

const categoryOptions = [
  { label: '打卡', value: 'checkin' },
  { label: '交接', value: 'handover' },
  { label: '用品', value: 'supply' },
  { label: '评分', value: 'score' },
  { label: '归档', value: 'archive' },
];

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    emit('submit', { ...form.value });
    form.value = { name: '', description: '', inputParams: {}, outputResult: '', hitRules: [], abnormalTags: [], enabled: true, priority: 1, category: 'checkin' };
    visible.value = false;
  });
}
</script>
