import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { HandoverRecord, DashboardFilter } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useHandoverStore = defineStore('handovers', () => {
  const items = ref<HandoverRecord[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);

  async function load() {
    items.value = await getAll<HandoverRecord>(STORES.handoverRecords);
    loaded.value = true;
  }

  async function add(record: Omit<HandoverRecord, 'id' | 'createdAt' | 'version' | 'previousVersionId'>) {
    const now = new Date().toISOString();
    const newRecord: HandoverRecord = {
      ...record,
      id: generateId('ho'),
      createdAt: now,
      version: 1,
      previousVersionId: null,
    };
    await put(STORES.handoverRecords, newRecord);
    items.value.push(newRecord);
    return newRecord;
  }

  async function update(id: string, patch: Partial<HandoverRecord>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const old = items.value[idx];
    const snapshot = { ...old };
    const updated: HandoverRecord = {
      ...old,
      ...patch,
      version: old.version + 1,
      previousVersionId: old.id,
      evidenceSnapshot: { ...old.evidenceSnapshot, ...patch.evidenceSnapshot, previousSnapshot: snapshot },
    };
    await put(STORES.handoverRecords, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.handoverRecords, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<HandoverRecord>(STORES.handoverRecords, id);
  }

  function byTask(taskId: string) {
    return items.value.filter(i => i.taskId === taskId);
  }

  function filtered(filter: DashboardFilter) {
    let result = items.value;
    if (filter.status?.length) result = result.filter(i => filter.status!.includes(i.status));
    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(i => i.triggerReason.toLowerCase().includes(q) || i.handler.toLowerCase().includes(q));
    }
    return result;
  }

  return { items, loaded, list, load, add, update, removeItem, get, byTask, filtered };
});
