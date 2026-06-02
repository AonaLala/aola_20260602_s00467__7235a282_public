import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { RuleConfig } from '@/types/entities';
import { STORES, getAll, put, remove, getById } from '@/services/db';
import { generateId } from '@/utils/id';

export const useRuleStore = defineStore('rules', () => {
  const items = ref<RuleConfig[]>([]);
  const loaded = ref(false);

  const list = computed(() => items.value);
  const enabledRules = computed(() => items.value.filter(r => r.enabled));

  async function load() {
    items.value = await getAll<RuleConfig>(STORES.ruleConfigs);
    loaded.value = true;
  }

  async function add(rule: Omit<RuleConfig, 'id' | 'computedAt'>) {
    const newRule: RuleConfig = {
      ...rule,
      id: generateId('rule'),
      computedAt: new Date().toISOString(),
    };
    await put(STORES.ruleConfigs, newRule);
    items.value.push(newRule);
    return newRule;
  }

  async function update(id: string, patch: Partial<RuleConfig>) {
    const idx = items.value.findIndex(i => i.id === id);
    if (idx === -1) return;
    const updated = { ...items.value[idx], ...patch, computedAt: new Date().toISOString() };
    await put(STORES.ruleConfigs, updated);
    items.value[idx] = updated;
  }

  async function removeItem(id: string) {
    await remove(STORES.ruleConfigs, id);
    items.value = items.value.filter(i => i.id !== id);
  }

  async function get(id: string) {
    return getById<RuleConfig>(STORES.ruleConfigs, id);
  }

  function byCategory(category: RuleConfig['category']) {
    return items.value.filter(i => i.category === category);
  }

  return { items, loaded, list, enabledRules, load, add, update, removeItem, get, byCategory };
});
