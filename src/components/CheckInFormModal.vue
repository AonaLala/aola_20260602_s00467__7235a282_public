<template>
  <n-modal v-model:show="visible" title="补录打卡" preset="card" class="w-[480px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="任务ID" path="taskId">
        <n-input v-model:value="form.taskId" />
      </n-form-item>
      <n-form-item label="房间ID" path="roomId">
        <n-input v-model:value="form.roomId" />
      </n-form-item>
      <n-form-item label="来源" path="source">
        <n-select v-model:value="form.source" :options="sourceOptions" />
      </n-form-item>
      <n-form-item label="截止时间" path="deadline">
        <n-date-picker v-model:formatted-value="form.deadline" value-format="yyyy-MM-dd HH:mm:ss" type="datetime" />
      </n-form-item>
      <n-form-item label="确认人" path="confirmedBy">
        <n-input v-model:value="form.confirmedBy" />
      </n-form-item>
      <n-form-item label="风险等级" path="riskLevel">
        <n-select v-model:value="form.riskLevel" :options="riskOptions" />
      </n-form-item>
      <n-form-item label="备注" path="note">
        <n-input v-model:value="form.note" type="textarea" />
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
import { NModal, NForm, NFormItem, NInput, NSelect, NDatePicker, NButton, NSpace, type FormRules } from 'naive-ui';
import type { CheckInRecord } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<CheckInRecord, 'id'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const formRef = ref();
const form = ref({
  taskId: '',
  roomId: '',
  version: 1,
  source: 'manual' as CheckInRecord['source'],
  deadline: '',
  confirmedBy: '',
  confirmedAt: null as string | null,
  riskLevel: 'low' as CheckInRecord['riskLevel'],
  note: '',
  evidenceUrls: [] as string[],
  isMissing: false,
});

const rules: FormRules = {
  taskId: [{ required: true, message: '请输入任务ID', trigger: 'blur' }],
  roomId: [{ required: true, message: '请输入房间ID', trigger: 'blur' }],
};

const sourceOptions = [
  { label: '手动', value: 'manual' },
  { label: 'NFC', value: 'nfc' },
  { label: 'Beacon', value: 'beacon' },
  { label: 'App', value: 'app' },
];

const riskOptions = [
  { label: '低', value: 'low' },
  { label: '中', value: 'medium' },
  { label: '高', value: 'high' },
  { label: '紧急', value: 'critical' },
];

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    emit('submit', { ...form.value });
    form.value = { taskId: '', roomId: '', version: 1, source: 'manual', deadline: '', confirmedBy: '', confirmedAt: null, riskLevel: 'low', note: '', evidenceUrls: [], isMissing: false };
    visible.value = false;
  });
}
</script>
