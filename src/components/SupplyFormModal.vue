<template>
  <n-modal v-model:show="visible" title="新增护理用品" preset="card" class="w-[480px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="名称" path="name">
        <n-input v-model:value="form.name" />
      </n-form-item>
      <n-form-item label="分类" path="category">
        <n-input v-model:value="form.category" />
      </n-form-item>
      <n-form-item label="任务ID" path="taskId">
        <n-input v-model:value="form.taskId" />
      </n-form-item>
      <n-form-item label="房间ID" path="roomId">
        <n-input v-model:value="form.roomId" />
      </n-form-item>
      <n-form-item label="数量" path="quantity">
        <n-input-number v-model:value="form.quantity" />
      </n-form-item>
      <n-form-item label="单位" path="unit">
        <n-input v-model:value="form.unit" />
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
import { NModal, NForm, NFormItem, NInput, NInputNumber, NButton, NSpace, type FormRules } from 'naive-ui';
import type { CareSupply } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<CareSupply, 'id'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const formRef = ref();
const form = ref({
  taskId: '',
  roomId: '',
  name: '',
  category: '',
  inputParams: {},
  outputResult: '已分配',
  hitRules: [] as string[],
  computedAt: new Date().toISOString(),
  abnormalTags: [] as string[],
  status: 'allocated' as CareSupply['status'],
  quantity: 1,
  unit: '个',
});

const rules: FormRules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  category: [{ required: true, message: '请输入分类', trigger: 'blur' }],
};

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    emit('submit', { ...form.value });
    form.value = { taskId: '', roomId: '', name: '', category: '', inputParams: {}, outputResult: '已分配', hitRules: [], computedAt: new Date().toISOString(), abnormalTags: [], status: 'allocated', quantity: 1, unit: '个' };
    visible.value = false;
  });
}
</script>
