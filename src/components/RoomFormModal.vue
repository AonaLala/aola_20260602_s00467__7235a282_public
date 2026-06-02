<template>
  <n-modal v-model:show="visible" title="新增房间" preset="card" class="w-[480px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="房间编号" path="code">
        <n-input v-model:value="form.code" placeholder="如 R-101" />
      </n-form-item>
      <n-form-item label="房间名称" path="name">
        <n-input v-model:value="form.name" />
      </n-form-item>
      <n-form-item label="楼层" path="floor">
        <n-input v-model:value="form.floor" />
      </n-form-item>
      <n-form-item label="负责人" path="assignee">
        <n-select v-model:value="form.assignee" :options="assigneeOptions" />
      </n-form-item>
      <n-form-item label="入住老人" path="residentName">
        <n-input v-model:value="form.residentName" />
      </n-form-item>
      <n-form-item label="护理等级" path="careLevel">
        <n-select v-model:value="form.careLevel" :options="careLevelOptions" />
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
import { NModal, NForm, NFormItem, NInput, NSelect, NButton, NSpace, type FormRules } from 'naive-ui';
import type { ResidentRoom } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<ResidentRoom, 'id' | 'createdAt' | 'updatedAt'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const formRef = ref();
const form = ref({
  code: '',
  name: '',
  floor: '',
  assignee: '',
  status: 'occupied' as ResidentRoom['status'],
  residentName: '',
  careLevel: '轻度护理',
});

const rules: FormRules = {
  code: [{ required: true, message: '请输入编号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
};

const assigneeOptions = [
  { label: '李秀英', value: '李秀英' },
  { label: '张桂芳', value: '张桂芳' },
  { label: '陈丽华', value: '陈丽华' },
  { label: '王秀英', value: '王秀英' },
  { label: '赵淑华', value: '赵淑华' },
];

const careLevelOptions = [
  { label: '轻度护理', value: '轻度护理' },
  { label: '中度护理', value: '中度护理' },
  { label: '重度护理', value: '重度护理' },
  { label: '特级护理', value: '特级护理' },
];

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    emit('submit', { ...form.value });
    form.value = { code: '', name: '', floor: '', assignee: '', status: 'occupied', residentName: '', careLevel: '轻度护理' };
    visible.value = false;
  });
}
</script>
