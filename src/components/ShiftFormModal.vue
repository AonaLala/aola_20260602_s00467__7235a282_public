<template>
  <n-modal v-model:show="visible" title="新增班次" preset="card" class="w-[480px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="班次名称" path="name">
        <n-input v-model:value="form.name" />
      </n-form-item>
      <n-form-item label="开始时间" path="startTime">
        <n-date-picker v-model:formatted-value="form.startTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
      </n-form-item>
      <n-form-item label="结束时间" path="endTime">
        <n-date-picker v-model:formatted-value="form.endTime" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
      </n-form-item>
      <n-form-item label="负责人" path="assignees">
        <n-select v-model:value="form.assignees" multiple :options="assigneeOptions" />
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
import { NModal, NForm, NFormItem, NInput, NDatePicker, NSelect, NButton, NSpace, type FormRules } from 'naive-ui';
import type { ShiftRecord } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<ShiftRecord, 'id'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const formRef = ref();
const form = ref({
  name: '',
  startTime: '',
  endTime: '',
  assignees: [] as string[],
  inputParams: {},
  outputResult: '待开始',
  hitRules: [] as string[],
  computedAt: new Date().toISOString(),
  abnormalTags: [] as string[],
  status: 'scheduled' as ShiftRecord['status'],
  taskIds: [] as string[],
});

const rules: FormRules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
};

const assigneeOptions = [
  { label: '李秀英', value: '李秀英' },
  { label: '张桂芳', value: '张桂芳' },
  { label: '陈丽华', value: '陈丽华' },
  { label: '王秀英', value: '王秀英' },
  { label: '赵淑华', value: '赵淑华' },
];

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    emit('submit', { ...form.value });
    form.value = { name: '', startTime: '', endTime: '', assignees: [], inputParams: {}, outputResult: '待开始', hitRules: [], computedAt: new Date().toISOString(), abnormalTags: [], status: 'scheduled', taskIds: [] };
    visible.value = false;
  });
}
</script>
