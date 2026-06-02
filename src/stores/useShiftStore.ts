import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ShiftRecord, DashboardFilter } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useShiftStore = defineStore('shifts', () => {
  const items = ref<ShiftRecord[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);

  async function load() {
    items.value = await getAll<ShiftRecord>(STORES.shiftRecords);
    loaded.value = true;
  }

  async function add(shift: Omit<ShiftRecord, 'id'>) {
    const newShift: ShiftRecord = {
      ...shift,
      id: generateId('sh'),
    };
    await put(STORES.shiftRecords, newShift);
    items.value.push(newShift);
    return newShift;
  }

  async function update(id: string, patch: Partial<ShiftRecord>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const updated = { ...items.value[idx], ...patch };
    await put(STORES.shiftRecords, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.shiftRecords, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<ShiftRecord>(STORES.shiftRecords, id);
  }

  function filtered(filter: DashboardFilter) {
    let result = items.value;
    if (filter.status?.length) result = result.filter(i => filter.status!.includes(i.status));
    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(i => i.name.toLowerCase().includes(q));
    }
    return result;
  }

  return { items, loaded, list, load, add, update, removeItem, get, filtered };
});
