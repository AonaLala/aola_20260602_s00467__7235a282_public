import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { CareTask, DashboardFilter } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useCareTaskStore = defineStore('careTasks', () => {
  const items = ref<CareTask[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);

  async function load() {
    items.value = await getAll<CareTask>(STORES.careTasks);
    loaded.value = true;
  }

  async function add(task: Omit<CareTask, 'id' | 'createdAt' | 'updatedAt' | 'version'>) {
    const now = new Date().toISOString();
    const newTask: CareTask = {
      ...task,
      id: generateId('task'),
      createdAt: now,
      updatedAt: now,
      version: 1,
    };
    await put(STORES.careTasks, newTask);
    items.value.push(newTask);
    return newTask;
  }

  async function update(id: string, patch: Partial<CareTask>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const updated = { ...items.value[idx], ...patch, updatedAt: new Date().toISOString() };
    await put(STORES.careTasks, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.careTasks, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<CareTask>(STORES.careTasks, id);
  }

  function filtered(filter: DashboardFilter) {
    let result = items.value;
    if (filter.status?.length) result = result.filter(i => filter.status!.includes(i.status));
    if (filter.assignee?.length) result = result.filter(i => filter.assignee!.includes(i.assignee));
    if (filter.roomId?.length) result = result.filter(i => i.residentRoomId && filter.roomId!.includes(i.residentRoomId));
    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(i => i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q));
    }
    return result;
  }

  return { items, loaded, list, load, add, update, removeItem, get, filtered };
});
