<template>
  <n-drawer v-model:show="visible" :width="480" placement="right">
    <n-drawer-content v-if="room" :title="`老人房间 - ${room.code}`">
      <n-descriptions bordered :column="1">
        <n-descriptions-item label="编号">{{ room.code }}</n-descriptions-item>
        <n-descriptions-item label="名称">{{ room.name }}</n-descriptions-item>
        <n-descriptions-item label="楼层">{{ room.floor }}</n-descriptions-item>
        <n-descriptions-item label="负责人">{{ room.assignee }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag>{{ room.status }}</n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="入住老人">{{ room.residentName }}</n-descriptions-item>
        <n-descriptions-item label="护理等级">{{ room.careLevel }}</n-descriptions-item>
      </n-descriptions>
    </n-drawer-content>
  </n-drawer>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { NDrawer, NDrawerContent, NDescriptions, NDescriptionsItem, NTag } from 'naive-ui';
import { useRoomStore } from '@/stores/useRoomStore';

const props = defineProps<{ show: boolean; roomId: string | null }>();
const emit = defineEmits<{ (e: 'update:show', v: boolean): void }>();

const visible = ref(props.show);
watch(() => props.show, v => visible.value = v);
watch(visible, v => emit('update:show', v));

const roomStore = useRoomStore();
const room = computed(() => roomStore.list.find(r => r.id === props.roomId));
</script>
