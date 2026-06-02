<template>
  <n-modal v-model:show="visible" title="新建照护任务" preset="card" class="w-[560px]">
    <n-form :model="form" :rules="rules" ref="formRef">
      <n-form-item label="任务名称" path="name">
        <n-input v-model:value="form.name" placeholder="请输入任务名称" />
      </n-form-item>
      <n-form-item label="负责人" path="assignee">
        <n-select v-model:value="form.assignee" :options="assigneeOptions" />
      </n-form-item>
      <n-form-item label="关联房间" path="residentRoomId">
        <n-select v-model:value="form.residentRoomId" :options="roomOptions" clearable />
      </n-form-item>
      <n-form-item label="描述" path="description">
        <n-input v-model:value="form.description" type="textarea" />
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
import { ref, watch, computed, onMounted } from 'vue';
import { NModal, NForm, NFormItem, NInput, NSelect, NButton, NSpace, type FormRules } from 'naive-ui';
import { useRoomStore } from '@/stores/useRoomStore';
import type { CareTask } from '@/types/entities';

const props = defineProps<{ show: boolean }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void; (e: 'submit', v: Omit<CareTask, 'id' | 'createdAt' | 'updatedAt' | 'version'>): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const roomStore = useRoomStore();
onMounted(async () => { if (!roomStore.loaded) await roomStore.load(); });

const formRef = ref();
const form = ref({
  code: '',
  name: '',
  assignee: '',
  status: 'pending' as CareTask['status'],
  residentRoomId: null as string | null,
  description: '',
  priorityScore: 50,
  checkInIds: [] as string[],
  handoverIds: [] as string[],
  supplyIds: [] as string[],
});

const rules: FormRules = {
  name: [{ required: true, message: '请输入任务名称', trigger: 'blur' }],
  assignee: [{ required: true, message: '请选择负责人', trigger: 'change' }],
};

const assigneeOptions = [
  { label: '李秀英', value: '李秀英' },
  { label: '张桂芳', value: '张桂芳' },
  { label: '陈丽华', value: '陈丽华' },
  { label: '王秀英', value: '王秀英' },
  { label: '赵淑华', value: '赵淑华' },
];

const roomOptions = computed(() => roomStore.list.map(r => ({ label: `${r.code} ${r.name}`, value: r.id })));

function submit() {
  formRef.value?.validate((errors: unknown) => {
    if (errors) return;
    const payload: Omit<CareTask, 'id' | 'createdAt' | 'updatedAt' | 'version'> = {
      ...form.value,
      code: `CT-${Date.now()}`,
    };
    emit('submit', payload);
    form.value = { code: '', name: '', assignee: '', status: 'pending', residentRoomId: null, description: '', priorityScore: 50, checkInIds: [], handoverIds: [], supplyIds: [] };
    visible.value = false;
  });
}
</script>
