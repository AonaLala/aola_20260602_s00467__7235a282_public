import { createRouter, createWebHashHistory } from 'vue-router';

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', component: () => import('@/pages/DashboardPage.vue') },
  { path: '/tasks', component: () => import('@/pages/TaskListPage.vue') },
  { path: '/rooms', component: () => import('@/pages/RoomMatrixPage.vue') },
  { path: '/checkins', component: () => import('@/pages/CheckInQualityPage.vue') },
  { path: '/handovers', component: () => import('@/pages/HandoverPage.vue') },
  { path: '/supplies', component: () => import('@/pages/SupplyPage.vue') },
  { path: '/shifts', component: () => import('@/pages/ShiftTimelinePage.vue') },
  { path: '/feedbacks', component: () => import('@/pages/FeedbackPage.vue') },
  { path: '/rules', component: () => import('@/pages/RuleConfigPage.vue') },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
});
