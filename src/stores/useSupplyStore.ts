import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { CareSupply, DashboardFilter } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useSupplyStore = defineStore('supplies', () => {
  const items = ref<CareSupply[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);

  async function load() {
    items.value = await getAll<CareSupply>(STORES.careSupplies);
    loaded.value = true;
  }

  async function add(supply: Omit<CareSupply, 'id'>) {
    const newSupply: CareSupply = {
      ...supply,
      id: generateId('sp'),
    };
    await put(STORES.careSupplies, newSupply);
    items.value.push(newSupply);
    return newSupply;
  }

  async function update(id: string, patch: Partial<CareSupply>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const updated = { ...items.value[idx], ...patch };
    await put(STORES.careSupplies, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.careSupplies, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<CareSupply>(STORES.careSupplies, id);
  }

  function byTask(taskId: string) {
    return items.value.filter(i => i.taskId === taskId);
  }

  function filtered(filter: DashboardFilter) {
    let result = items.value;
    if (filter.status?.length) result = result.filter(i => filter.status!.includes(i.status));
    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(i => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
    }
    return result;
  }

  return { items, loaded, list, load, add, update, removeItem, get, byTask, filtered };
});
