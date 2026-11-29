import { INITIAL_EMPLOYEES } from '../data/initialEmployees';
import { INITIAL_LOCATIONS, LOCATION_GROUPS } from '../data/initialLocations';

const DB_NAME = 'mbe_workforce_db';
// Bump version to 2 to trigger onupgradeneeded migration:
// clears the old 169-employee list and re-seeds with the new 77-employee master list.
const DB_VERSION = 2;

let dbInstance = null;

export const openDB = () => {
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      console.error('IndexedDB error:', event.target.error);
      reject(event.target.error);
    };

    request.onsuccess = (event) => {
      dbInstance = event.target.result;
      resolve(dbInstance);
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      const oldVersion = event.oldVersion; // 0 = brand-new, 1 = previous version

      // ── Version 2 migration: clear & re-seed employees with new master list ──
      // This runs for both new installs (oldVersion 0→2) and upgrades (1→2).
      if (oldVersion < 2 && db.objectStoreNames.contains('employees')) {
        // Store exists from v1 — clear all old employees via the upgrade transaction
        const tx = event.target.transaction;
        const empStore = tx.objectStore('employees');
        empStore.clear();
        INITIAL_EMPLOYEES.forEach((emp) => empStore.put(emp));
        console.log('DB v2 migration: employee store cleared and re-seeded with 77 employees.');
      }

      // 1. Employees store (created on first install, i.e. oldVersion === 0)
      if (!db.objectStoreNames.contains('employees')) {
        const empStore = db.createObjectStore('employees', { keyPath: 'id' });
        empStore.createIndex('name', 'name', { unique: false });
        empStore.createIndex('active', 'active', { unique: false });
      }

      // 2. Locations store
      if (!db.objectStoreNames.contains('locations')) {
        const locStore = db.createObjectStore('locations', { keyPath: 'id' });
        locStore.createIndex('groupId', 'groupId', { unique: false });
        locStore.createIndex('order', 'order', { unique: false });
      }

      // 3. Location Groups store
      if (!db.objectStoreNames.contains('locationGroups')) {
        db.createObjectStore('locationGroups', { keyPath: 'id' });
      }

      // 4. Attendance store (key: YYYY-MM-DD)
      if (!db.objectStoreNames.contains('attendance')) {
        db.createObjectStore('attendance', { keyPath: 'date' });
      }

      // 5. Allocations store (key: YYYY-MM-DD)
      if (!db.objectStoreNames.contains('allocations')) {
        db.createObjectStore('allocations', { keyPath: 'date' });
      }

      // 6. Settings store
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };
  });
};

/**
 * Initialize DB with default 77 employees and 22 locations if empty
 */
export const initDBData = async () => {
  const db = await openDB();

  // Check employees
  const empCount = await countStoreItems(db, 'employees');
  if (empCount === 0) {
    const tx = db.transaction(['employees', 'locationGroups', 'locations'], 'readwrite');
    const empStore = tx.objectStore('employees');
    const grpStore = tx.objectStore('locationGroups');
    const locStore = tx.objectStore('locations');

    INITIAL_EMPLOYEES.forEach((emp) => empStore.put(emp));
    LOCATION_GROUPS.forEach((grp) => grpStore.put(grp));
    INITIAL_LOCATIONS.forEach((loc) => locStore.put(loc));

    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    console.log('Database initialized with 77 employees and 22 locations.');
  }
};

const countStoreItems = (db, storeName) => {
  return new Promise((resolve) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const countReq = store.count();
    countReq.onsuccess = () => resolve(countReq.result);
    countReq.onerror = () => resolve(0);
  });
};

// Generic store operations
export const getAll = async (storeName) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
};

export const getById = async (storeName, id) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
};

export const putItem = async (storeName, item) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.put(item);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
};

export const putBatch = async (storeName, items) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    items.forEach((it) => store.put(it));
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
};

export const deleteItem = async (storeName, id) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.delete(id);
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error);
  });
};

export const clearStore = async (storeName) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.clear();
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error);
  });
};

// Export entire database as JSON
export const exportFullDatabaseJSON = async () => {
  const [employees, locations, locationGroups, attendance, allocations] = await Promise.all([
    getAll('employees'),
    getAll('locations'),
    getAll('locationGroups'),
    getAll('attendance'),
    getAll('allocations'),
  ]);

  return {
    application: 'MBE Employee Management System',
    company: 'MAA BAMLESHWARI ENTERPRISES',
    version: '1.0.0',
    exportTimestamp: new Date().toISOString(),
    data: {
      employees,
      locations,
      locationGroups,
      attendance,
      allocations,
    },
  };
};

// Restore database from JSON backup
export const restoreFullDatabaseJSON = async (backupData) => {
  if (!backupData || !backupData.data) {
    throw new Error('Invalid backup file format');
  }

  const { employees, locations, locationGroups, attendance, allocations } = backupData.data;

  const db = await openDB();
  const tx = db.transaction(['employees', 'locations', 'locationGroups', 'attendance', 'allocations'], 'readwrite');

  if (Array.isArray(employees)) {
    const s = tx.objectStore('employees');
    s.clear();
    employees.forEach((e) => s.put(e));
  }
  if (Array.isArray(locations)) {
    const s = tx.objectStore('locations');
    s.clear();
    locations.forEach((l) => s.put(l));
  }
  if (Array.isArray(locationGroups)) {
    const s = tx.objectStore('locationGroups');
    s.clear();
    locationGroups.forEach((g) => s.put(g));
  }
  if (Array.isArray(attendance)) {
    const s = tx.objectStore('attendance');
    s.clear();
    attendance.forEach((a) => s.put(a));
  }
  if (Array.isArray(allocations)) {
    const s = tx.objectStore('allocations');
    s.clear();
    allocations.forEach((al) => s.put(al));
  }

  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
};

