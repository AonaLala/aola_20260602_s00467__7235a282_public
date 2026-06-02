const DB_NAME = 'CareSuppliesDB';
const DB_VERSION = 1;

export const STORES = {
  careTasks: 'careTasks',
  residentRooms: 'residentRooms',
  checkInRecords: 'checkInRecords',
  handoverRecords: 'handoverRecords',
  careSupplies: 'careSupplies',
  shiftRecords: 'shiftRecords',
  familyFeedbacks: 'familyFeedbacks',
  ruleConfigs: 'ruleConfigs',
} as const;

let dbInstance: IDBDatabase | null = null;

export function openDB(): Promise<IDBDatabase> {
  if (dbInstance) return Promise.resolve(dbInstance);
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      dbInstance = req.result;
      resolve(req.result);
    };
    req.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORES.careTasks)) {
        db.createObjectStore(STORES.careTasks, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.residentRooms)) {
        db.createObjectStore(STORES.residentRooms, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.checkInRecords)) {
        db.createObjectStore(STORES.checkInRecords, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.handoverRecords)) {
        db.createObjectStore(STORES.handoverRecords, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.careSupplies)) {
        db.createObjectStore(STORES.careSupplies, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.shiftRecords)) {
        db.createObjectStore(STORES.shiftRecords, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.familyFeedbacks)) {
        db.createObjectStore(STORES.familyFeedbacks, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.ruleConfigs)) {
        db.createObjectStore(STORES.ruleConfigs, { keyPath: 'id' });
      }
    };
  });
}

export async function getAll<T>(storeName: string): Promise<T[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

export async function getById<T>(storeName: string, id: string): Promise<T | undefined> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

export async function put<T extends { id: string }>(storeName: string, data: T): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.put(data);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function remove(storeName: string, id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function clearStore(storeName: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.clear();
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function bulkPut<T extends { id: string }>(storeName: string, items: T[]): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    for (const item of items) {
      store.put(item);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
