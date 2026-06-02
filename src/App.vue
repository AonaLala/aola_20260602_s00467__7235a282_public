<template>
  <n-message-provider>
    <AppLayout>
      <router-view />
    </AppLayout>
  </n-message-provider>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { NMessageProvider } from 'naive-ui';
import AppLayout from '@/components/AppLayout.vue';
import { seedDatabase, isSeeded } from '@/services/seedService';

onMounted(async () => {
  if (!isSeeded()) {
    await seedDatabase();
  }
});
</script>
