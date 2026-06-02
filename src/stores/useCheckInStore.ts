import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { CheckInRecord, DashboardFilter } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useCheckInStore = defineStore('checkIns', () => {
  const items = ref<CheckInRecord[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);

  async function load() {
    items.value = await getAll<CheckInRecord>(STORES.checkInRecords);
    loaded.value = true;
  }

  async function add(record: Omit<CheckInRecord, 'id'>) {
    const newRecord: CheckInRecord = {
      ...record,
      id: generateId('ci'),
    };
    await put(STORES.checkInRecords, newRecord);
    items.value.push(newRecord);
    return newRecord;
  }

  async function update(id: string, patch: Partial<CheckInRecord>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const updated = { ...items.value[idx], ...patch };
    await put(STORES.checkInRecords, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.checkInRecords, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<CheckInRecord>(STORES.checkInRecords, id);
  }

  function byTask(taskId: string) {
    return items.value.filter(i => i.taskId === taskId);
  }

  function byRoom(roomId: string) {
    return items.value.filter(i => i.roomId === roomId);
  }

  function filtered(filter: DashboardFilter) {
    let result = items.value;
    if (filter.status?.length) {
      result = result.filter(i => {
        if (filter.status!.includes('missing')) return i.isMissing;
        if (filter.status!.includes('completed')) return !!i.confirmedAt && !i.isMissing;
        return true;
      });
    }
    if (filter.riskLevel?.length) result = result.filter(i => filter.riskLevel!.includes(i.riskLevel));
    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(i => i.note.toLowerCase().includes(q) || i.confirmedBy.toLowerCase().includes(q));
    }
    return result;
  }

  return { items, loaded, list, load, add, update, removeItem, get, byTask, byRoom, filtered };
});
