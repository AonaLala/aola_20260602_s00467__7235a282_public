import {
  seedRooms,
  seedTasks,
  seedCheckIns,
  seedHandovers,
  seedSupplies,
  seedShifts,
  seedFeedbacks,
  seedRules,
} from '@/data/seed';
import { STORES, bulkPut, clearStore } from './db';
import type {
  CareTask,
  ResidentRoom,
  CheckInRecord,
  HandoverRecord,
  CareSupply,
  ShiftRecord,
  FamilyFeedback,
  RuleConfig,
} from '@/types/entities';

export async function seedDatabase(): Promise<void> {
  await clearStore(STORES.residentRooms);
  await clearStore(STORES.careTasks);
  await clearStore(STORES.checkInRecords);
  await clearStore(STORES.handoverRecords);
  await clearStore(STORES.careSupplies);
  await clearStore(STORES.shiftRecords);
  await clearStore(STORES.familyFeedbacks);
  await clearStore(STORES.ruleConfigs);

  await bulkPut<ResidentRoom>(STORES.residentRooms, seedRooms);
  await bulkPut<CareTask>(STORES.careTasks, seedTasks);
  await bulkPut<CheckInRecord>(STORES.checkInRecords, seedCheckIns);
  await bulkPut<HandoverRecord>(STORES.handoverRecords, seedHandovers);
  await bulkPut<CareSupply>(STORES.careSupplies, seedSupplies);
  await bulkPut<ShiftRecord>(STORES.shiftRecords, seedShifts);
  await bulkPut<FamilyFeedback>(STORES.familyFeedbacks, seedFeedbacks);
  await bulkPut<RuleConfig>(STORES.ruleConfigs, seedRules);

  localStorage.setItem('care_db_seeded', 'true');
}

export function isSeeded(): boolean {
  return localStorage.getItem('care_db_seeded') === 'true';
}

export async function resetDatabase(): Promise<void> {
  localStorage.removeItem('care_db_seeded');
  await seedDatabase();
}
