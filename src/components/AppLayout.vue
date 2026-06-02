<template>
  <n-layout has-sider class="h-full">
    <n-layout-sider bordered collapse-mode="width" :collapsed-width="64" :width="240" :collapsed="collapsed" @collapse="collapsed = true" @expand="collapsed = false">
      <n-menu :collapsed="collapsed" :collapsed-width="64" :collapsed-icon-size="22" :options="menuOptions" :value="activeKey" @update:value="handleMenuSelect" />
    </n-layout-sider>
    <n-layout>
      <n-layout-header bordered class="px-4 h-14 flex items-center justify-between">
        <div class="font-bold text-lg">护理用品准备清单</div>
        <n-space>
          <n-button size="small" @click="resetSeed">重置 Seed</n-button>
          <n-button size="small" @click="exportAll">导出全部</n-button>
        </n-space>
      </n-layout-header>
      <n-layout-content class="p-4 overflow-auto">
        <slot />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { NLayout, NLayoutSider, NLayoutHeader, NLayoutContent, NMenu, NSpace, NButton, useMessage } from 'naive-ui';
import type { MenuOption } from 'naive-ui';
import { resetDatabase } from '@/services/seedService';
import { exportJSON } from '@/utils/exportImport';
import { useCareTaskStore } from '@/stores/useCareTaskStore';
import { useRoomStore } from '@/stores/useRoomStore';
import { useCheckInStore } from '@/stores/useCheckInStore';
import { useHandoverStore } from '@/stores/useHandoverStore';
import { useSupplyStore } from '@/stores/useSupplyStore';
import { useShiftStore } from '@/stores/useShiftStore';
import { useFeedbackStore } from '@/stores/useFeedbackStore';
import { useRuleStore } from '@/stores/useRuleStore';

const route = useRoute();
const router = useRouter();
const message = useMessage();
const collapsed = ref(false);

const activeKey = computed(() => route.path);

const menuOptions: MenuOption[] = [
  { label: '业务对象总览', key: '/dashboard' },
  { label: '照护任务详情', key: '/tasks' },
  { label: '老人房间矩阵', key: '/rooms' },
  { label: '核对打卡质量', key: '/checkins' },
  { label: '异常交接复核', key: '/handovers' },
  { label: '护理用品分配', key: '/supplies' },
  { label: '班次时间线', key: '/shifts' },
  { label: '家属反馈', key: '/feedbacks' },
  { label: '规则配置面板', key: '/rules' },
];

function handleMenuSelect(key: string) {
  router.push(key);
}

async function resetSeed() {
  await resetDatabase();
  message.success('Seed 已重置，请刷新页面');
}

async function exportAll() {
  const taskStore = useCareTaskStore();
  const roomStore = useRoomStore();
  const checkInStore = useCheckInStore();
  const handoverStore = useHandoverStore();
  const supplyStore = useSupplyStore();
  const shiftStore = useShiftStore();
  const feedbackStore = useFeedbackStore();
  const ruleStore = useRuleStore();

  if (!taskStore.loaded) await taskStore.load();
  if (!roomStore.loaded) await roomStore.load();
  if (!checkInStore.loaded) await checkInStore.load();
  if (!handoverStore.loaded) await handoverStore.load();
  if (!supplyStore.loaded) await supplyStore.load();
  if (!shiftStore.loaded) await shiftStore.load();
  if (!feedbackStore.loaded) await feedbackStore.load();
  if (!ruleStore.loaded) await ruleStore.load();

  exportJSON({
    careTasks: taskStore.list,
    residentRooms: roomStore.list,
    checkInRecords: checkInStore.list,
    handoverRecords: handoverStore.list,
    careSupplies: supplyStore.list,
    shiftRecords: shiftStore.list,
    familyFeedbacks: feedbackStore.list,
    ruleConfigs: ruleStore.list,
  }, 'all_data.json');
}
</script>
