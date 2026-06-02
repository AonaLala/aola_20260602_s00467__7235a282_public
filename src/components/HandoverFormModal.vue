<template>
  <n-modal v-model:show="visible" title="生成异常交接" preset="card" class="w-[560px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="任务ID" path="taskId">
        <n-input v-model:value="form.taskId" />
      </n-form-item>
      <n-form-item label="房间ID" path="roomId">
        <n-input v-model:value="form.roomId" />
      </n-form-item>
      <n-form-item label="触发原因" path="triggerReason">
        <n-input v-model:value="form.triggerReason" type="textarea" />
      </n-form-item>
      <n-form-item label="处理人" path="handler">
        <n-input v-model:value="form.handler" />
      </n-form-item>
      <n-form-item label="证据快照(JSON)" path="evidenceSnapshot">
        <n-input v-model:value="evidenceJson" type="textarea" placeholder='{"key":"value"}' />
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
import { NModal, NForm, NFormItem, NInput, NButton, NSpace, type FormRules } from 'naive-ui';
import type { HandoverRecord } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<HandoverRecord, 'id' | 'createdAt' | 'version' | 'previousVersionId'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const formRef = ref();
const form = ref({
  taskId: '',
  roomId: '',
  triggerReason: '',
  handler: '',
  conclusion: '',
  evidenceSnapshot: {} as Record<string, unknown>,
  status: 'open' as HandoverRecord['status'],
  closedAt: null as string | null,
});
const evidenceJson = ref('{}');

const rules: FormRules = {
  taskId: [{ required: true, message: '请输入任务ID', trigger: 'blur' }],
  roomId: [{ required: true, message: '请输入房间ID', trigger: 'blur' }],
  triggerReason: [{ required: true, message: '请输入触发原因', trigger: 'blur' }],
  handler: [{ required: true, message: '请输入处理人', trigger: 'blur' }],
};

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    try {
      form.value.evidenceSnapshot = JSON.parse(evidenceJson.value || '{}');
    } catch {
      form.value.evidenceSnapshot = {};
    }
    emit('submit', { ...form.value });
    form.value = { taskId: '', roomId: '', triggerReason: '', handler: '', conclusion: '', evidenceSnapshot: {}, status: 'open', closedAt: null };
    evidenceJson.value = '{}';
    visible.value = false;
  });
}
</script>
