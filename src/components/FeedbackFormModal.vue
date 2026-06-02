<template>
  <n-modal v-model:show="visible" title="登记家属反馈" preset="card" class="w-[480px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="房间ID" path="roomId">
        <n-input v-model:value="form.roomId" />
      </n-form-item>
      <n-form-item label="家属姓名" path="familyName">
        <n-input v-model:value="form.familyName" />
      </n-form-item>
      <n-form-item label="联系电话" path="contactPhone">
        <n-input v-model:value="form.contactPhone" />
      </n-form-item>
      <n-form-item label="反馈内容" path="content">
        <n-input v-model:value="form.content" type="textarea" />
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
import type { FamilyFeedback } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<FamilyFeedback, 'id'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const formRef = ref();
const form = ref({
  roomId: '',
  familyName: '',
  contactPhone: '',
  content: '',
  inputParams: {},
  outputResult: '已登记',
  hitRules: [] as string[],
  computedAt: new Date().toISOString(),
  abnormalTags: [] as string[],
  status: 'submitted' as FamilyFeedback['status'],
  closedAt: null as string | null,
});

const rules: FormRules = {
  roomId: [{ required: true, message: '请输入房间ID', trigger: 'blur' }],
  familyName: [{ required: true, message: '请输入家属姓名', trigger: 'blur' }],
  content: [{ required: true, message: '请输入反馈内容', trigger: 'blur' }],
};

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    emit('submit', { ...form.value });
    form.value = { roomId: '', familyName: '', contactPhone: '', content: '', inputParams: {}, outputResult: '已登记', hitRules: [], computedAt: new Date().toISOString(), abnormalTags: [], status: 'submitted', closedAt: null };
    visible.value = false;
  });
}
</script>
