import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { FamilyFeedback, DashboardFilter } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useFeedbackStore = defineStore('feedbacks', () => {
  const items = ref<FamilyFeedback[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);

  async function load() {
    items.value = await getAll<FamilyFeedback>(STORES.familyFeedbacks);
    loaded.value = true;
  }

  async function add(feedback: Omit<FamilyFeedback, 'id'>) {
    const newFeedback: FamilyFeedback = {
      ...feedback,
      id: generateId('fb'),
    };
    await put(STORES.familyFeedbacks, newFeedback);
    items.value.push(newFeedback);
    return newFeedback;
  }

  async function update(id: string, patch: Partial<FamilyFeedback>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const updated = { ...items.value[idx], ...patch };
    await put(STORES.familyFeedbacks, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.familyFeedbacks, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<FamilyFeedback>(STORES.familyFeedbacks, id);
  }

  function byRoom(roomId: string) {
    return items.value.filter(i => i.roomId === roomId);
  }

  function filtered(filter: DashboardFilter) {
    let result = items.value;
    if (filter.status?.length) result = result.filter(i => filter.status!.includes(i.status));
    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(i => i.content.toLowerCase().includes(q) || i.familyName.toLowerCase().includes(q));
    }
    return result;
  }

  return { items, loaded, list, load, add, update, removeItem, get, byRoom, filtered };
});
