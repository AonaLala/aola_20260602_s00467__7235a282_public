<template>
  <n-card>
    <div class="flex items-center space-x-4 mb-4">
      <n-progress type="circle" :percentage="explanation.score" :status="explanation.score >= 80 ? 'success' : explanation.score >= 60 ? 'warning' : 'error'" />
      <div>
        <div class="text-xl font-bold">综合评分 {{ explanation.score }}</div>
        <div class="text-sm text-gray-500">命中规则: {{ explanation.hitRules.join(', ') || '无' }}</div>
      </div>
    </div>
    <n-list bordered>
      <n-list-item v-for="(d, idx) in explanation.deductions" :key="idx">
        <n-thing :title="d.reason" :description="`扣分: ${d.points}`" />
      </n-list-item>
    </n-list>
    <n-divider />
    <div class="font-bold mb-2">建议动作</div>
    <n-space>
      <n-tag v-for="(s, idx) in explanation.suggestions" :key="idx" type="info">{{ s }}</n-tag>
    </n-space>
  </n-card>
</template>

<script setup lang="ts">
import { NCard, NProgress, NList, NListItem, NThing, NDivider, NSpace, NTag } from 'naive-ui';
import type { ScoreExplanation } from '@/types/entities';

defineProps<{
  explanation: ScoreExplanation;
}>();
</script>
