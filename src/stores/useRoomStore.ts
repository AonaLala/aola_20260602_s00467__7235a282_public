import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ResidentRoom, DashboardFilter } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useRoomStore = defineStore('rooms', () => {
  const items = ref<ResidentRoom[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);

  async function load() {
    items.value = await getAll<ResidentRoom>(STORES.residentRooms);
    loaded.value = true;
  }

  async function add(room: Omit<ResidentRoom, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString();
    const newRoom: ResidentRoom = {
      ...room,
      id: generateId('room'),
      createdAt: now,
      updatedAt: now,
    };
    await put(STORES.residentRooms, newRoom);
    items.value.push(newRoom);
    return newRoom;
  }

  async function update(id: string, patch: Partial<ResidentRoom>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const updated = { ...items.value[idx], ...patch, updatedAt: new Date().toISOString() };
    await put(STORES.residentRooms, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.residentRooms, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<ResidentRoom>(STORES.residentRooms, id);
  }

  function filtered(filter: DashboardFilter) {
    let result = items.value;
    if (filter.status?.length) result = result.filter(i => filter.status!.includes(i.status));
    if (filter.assignee?.length) result = result.filter(i => filter.assignee!.includes(i.assignee));
    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(i => i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q) || i.residentName.toLowerCase().includes(q));
    }
    return result;
  }

  return { items, loaded, list, load, add, update, removeItem, get, filtered };
});
