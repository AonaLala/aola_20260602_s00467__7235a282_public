import { describe, it, expect, beforeEach } from 'vitest'
import { openDB, STORES, put, getById, getAll, remove, clearStore } from '@/services/db'

describe('IndexedDB service', () => {
  beforeEach(async () => {
    const db = await openDB()
    // Clear all stores before each test
    for (const store of Object.values(STORES)) {
      await clearStore(store)
    }
  })

  it('should put and get an item', async () => {
    const item = { id: 'test_1', name: 'Test' }
    await put(STORES.careTasks, item)
    const result = await getById<typeof item>(STORES.careTasks, 'test_1')
    expect(result).toEqual(item)
  })

  it('should get all items', async () => {
    const items = [
      { id: 'a', name: 'A' },
      { id: 'b', name: 'B' },
    ]
    for (const item of items) {
      await put(STORES.residentRooms, item)
    }
    const result = await getAll<{ id: string; name: string }>(STORES.residentRooms)
    expect(result.length).toBe(2)
  })

  it('should remove an item', async () => {
    const item = { id: 'del_1', name: 'Del' }
    await put(STORES.checkInRecords, item)
    await remove(STORES.checkInRecords, 'del_1')
    const result = await getById<typeof item>(STORES.checkInRecords, 'del_1')
    expect(result).toBeUndefined()
  })
})
