import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  initDBData,
  getAll,
  getById,
  putItem,
  deleteItem,
  clearStore,
  exportFullDatabaseJSON,
  restoreFullDatabaseJSON,
} from '../services/db';
import { getTodayDateString, getPreviousDateString } from '../utils/dateUtils';
import { isExcludedFromDeployment, resolveDefaultLocationId } from '../utils/deploymentUtils';
import { INITIAL_EMPLOYEES } from '../data/initialEmployees';
import { INITIAL_LOCATIONS, LOCATION_GROUPS } from '../data/initialLocations';

const sortEmployeesList = (list) => {
  return [...list].sort((a, b) => {
    const srA = Number.isFinite(Number(a.srNo)) ? Number(a.srNo) : null;
    const srB = Number.isFinite(Number(b.srNo)) ? Number(b.srNo) : null;
    if (srA !== null && srB !== null && srA !== srB) return srA - srB;
    if (srA !== null && srB === null) return -1;
    if (srA === null && srB !== null) return 1;
    return a.id.localeCompare(b.id, undefined, { numeric: true });
  });
};

const WorkforceContext = createContext(null);

export const WorkforceProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [locations, setLocations] = useState([]);
  const [locationGroups, setLocationGroups] = useState([]);
  
  // Date State
  const [selectedDate, setSelectedDate] = useState(getTodayDateString());
  
  // Attendance State for selectedDate: { [empId]: 'present' | 'absent' }
  const [attendance, setAttendance] = useState({});
  const [isAttendanceSaved, setIsAttendanceSaved] = useState(false);
  
  // Allocations State for selectedDate:
  // { [locationId]: { col1: [empId, ...], col2: [empId, ...] } }
  const [allocations, setAllocations] = useState({});

  // Initialize DB and load master data
  useEffect(() => {
    const initialize = async () => {
      try {
        await initDBData();
        const [empData, locData, grpData] = await Promise.all([
          getAll('employees'),
          getAll('locations'),
          getAll('locationGroups'),
        ]);

        setEmployees(sortEmployeesList(empData));
        setLocations(locData.sort((a, b) => (a.order || 0) - (b.order || 0)));
        setLocationGroups(grpData.sort((a, b) => (a.order || 0) - (b.order || 0)));
      } catch (err) {
        console.error('Failed to initialize workforce database:', err);
      } finally {
        setLoading(false);
      }
    };
    initialize();
  }, []);

  // Load date-specific attendance and allocations whenever selectedDate changes
  const loadDateData = useCallback(async (date) => {
    try {
      const [savedAttendance, savedAllocations] = await Promise.all([
        getById('attendance', date),
        getById('allocations', date),
      ]);

      if (savedAttendance && savedAttendance.records) {
        setAttendance(savedAttendance.records);
        setIsAttendanceSaved(true);
      } else {
        // Default: if no saved attendance, initialize empty or all unassigned
        setAttendance({});
        setIsAttendanceSaved(false);
      }

      if (savedAllocations && savedAllocations.assignments) {
        setAllocations(savedAllocations.assignments);
      } else {
        // Fresh empty allocations for all locations
        setAllocations({});
      }
    } catch (err) {
      console.error('Failed to load data for date:', date, err);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      loadDateData(selectedDate);
    }
  }, [selectedDate, loading, loadDateData]);

  // Derived Active Employees
  const activeEmployees = useMemo(() => {
    return employees.filter((e) => e.active !== false);
  }, [employees]);

  // Derived Attendance Stats
  const presentEmployees = useMemo(() => {
    return activeEmployees.filter((e) => attendance[e.id] === 'present');
  }, [activeEmployees, attendance]);

  const absentEmployees = useMemo(() => {
    return activeEmployees.filter((e) => attendance[e.id] === 'absent');
  }, [activeEmployees, attendance]);

  const attendancePercentage = useMemo(() => {
    if (activeEmployees.length === 0) return 0;
    return Math.round((presentEmployees.length / activeEmployees.length) * 100);
  }, [activeEmployees, presentEmployees]);

  // Derived Allocated Employee IDs
  const allocatedEmployeeIds = useMemo(() => {
    const ids = new Set();
    Object.values(allocations).forEach((loc) => {
      if (loc && loc.col1) loc.col1.forEach((id) => ids.add(id));
      if (loc && loc.col2) loc.col2.forEach((id) => ids.add(id));
    });
    return ids;
  }, [allocations]);

  // Derived Deployable Present Employees (excludes restricted designations/categories)
  const deployablePresentEmployees = useMemo(() => {
    return presentEmployees.filter((e) => !isExcludedFromDeployment(e));
  }, [presentEmployees]);

  // Derived Unassigned Employees (Only deployable PRESENT employees not yet allocated, in master sequence)
  const unassignedEmployees = useMemo(() => {
    return deployablePresentEmployees.filter((e) => !allocatedEmployeeIds.has(e.id));
  }, [deployablePresentEmployees, allocatedEmployeeIds]);

  // Map employee ID to employee object
  const employeeMap = useMemo(() => {
    const map = new Map();
    employees.forEach((emp) => map.set(emp.id, emp));
    return map;
  }, [employees]);

  // ----------------------------------------------------------------------
  // ATTENDANCE ACTIONS
  // ----------------------------------------------------------------------

  const markAttendance = useCallback((empId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [empId]: status,
    }));
  }, []);

  const markAllAttendance = useCallback((status) => {
    setAttendance((prev) => {
      const next = { ...prev };
      activeEmployees.forEach((emp) => {
        next[emp.id] = status;
      });
      return next;
    });
  }, [activeEmployees]);

  // Build automatic default-location allocations for present, non-excluded employees
  const buildDefaultAllocations = useCallback(
    (baseAllocations, currentAttendance) => {
      const next = {};
      const alreadyAssigned = new Set();

      // 1. Preserve valid existing allocations (present, non-excluded, matching gender column)
      Object.keys(baseAllocations || {}).forEach((locId) => {
        const loc = baseAllocations[locId];
        if (!loc) return;
        const validCol1 = (loc.col1 || []).filter((id) => {
          const emp = employeeMap.get(id);
          if (!emp || currentAttendance[id] !== 'present' || isExcludedFromDeployment(emp) || emp.gender === 'F') {
            return false;
          }
          if (alreadyAssigned.has(id)) return false;
          alreadyAssigned.add(id);
          return true;
        });
        const validCol2 = (loc.col2 || []).filter((id) => {
          const emp = employeeMap.get(id);
          if (!emp || currentAttendance[id] !== 'present' || isExcludedFromDeployment(emp) || emp.gender !== 'F') {
            return false;
          }
          if (alreadyAssigned.has(id)) return false;
          alreadyAssigned.add(id);
          return true;
        });
        if (validCol1.length > 0 || validCol2.length > 0) {
          next[locId] = { col1: validCol1, col2: validCol2 };
        }
      });

      // 2. Auto-place remaining present, non-excluded employees by defaultLocation in master sequence
      activeEmployees.forEach((emp) => {
        if (currentAttendance[emp.id] !== 'present') return;
        if (isExcludedFromDeployment(emp)) return;
        if (alreadyAssigned.has(emp.id)) return;

        const targetLocId = resolveDefaultLocationId(emp.defaultLocation, locations);
        if (!targetLocId) return; // Keep in unassigned list for manual allocation

        if (!next[targetLocId]) {
          next[targetLocId] = { col1: [], col2: [] };
        }
        if (emp.gender === 'F') {
          next[targetLocId].col2.push(emp.id);
        } else {
          next[targetLocId].col1.push(emp.id);
        }
        alreadyAssigned.add(emp.id);
      });

      return next;
    },
    [activeEmployees, employeeMap, locations]
  );

  const saveAttendance = useCallback(async () => {
    // Auto-allocate present, non-excluded employees to their default working locations
    // (preserving any existing valid manual assignments and excluding absent/rest/excluded staff)
    const nextAllocations = buildDefaultAllocations(allocations, attendance);

    // Save attendance & synced allocations to IndexedDB
    await putItem('attendance', {
      date: selectedDate,
      records: attendance,
      updatedAt: new Date().toISOString(),
    });

    setAllocations(nextAllocations);
    await putItem('allocations', {
      date: selectedDate,
      assignments: nextAllocations,
      updatedAt: new Date().toISOString(),
    });

    setIsAttendanceSaved(true);
  }, [selectedDate, attendance, allocations, buildDefaultAllocations]);

  const unlockAttendance = useCallback(() => {
    setIsAttendanceSaved(false);
  }, []);

  // Reset attendance & allocations ONLY for the currently selected date
  const resetAttendance = useCallback(async () => {
    setAttendance({});
    setIsAttendanceSaved(false);
    setAllocations({});
    await Promise.all([
      deleteItem('attendance', selectedDate),
      deleteItem('allocations', selectedDate),
    ]);
  }, [selectedDate]);

  // ----------------------------------------------------------------------
  // ALLOCATION ACTIONS
  // ----------------------------------------------------------------------

  // Allocate or Reassign an employee to a location and column (enforcing gender column & exclusion rules)
  const allocateEmployee = useCallback(async (empId, targetLocationId, targetColumn = 'col1') => {
    // Business Rule: Only present, non-excluded employees can be allocated
    if (attendance[empId] !== 'present') {
      console.warn(`Cannot allocate absent or unmarked employee ${empId}`);
      return { ok: false, reason: 'Only Present employees can be allocated.' };
    }

    const emp = employeeMap.get(empId);
    if (!emp || isExcludedFromDeployment(emp)) {
      return { ok: false, reason: 'This designation is excluded from working-location deployment.' };
    }

    // Enforce Column 1 = Male, Column 2 = Female
    if (emp.gender === 'F' && targetColumn !== 'col2') {
      return { ok: false, reason: `${emp.name} is Female and can only be placed in Column 2 (Female).` };
    }
    if (emp.gender !== 'F' && targetColumn === 'col2') {
      return { ok: false, reason: `${emp.name} is Male and can only be placed in Column 1 (Male).` };
    }

    setAllocations((prev) => {
      const next = {};
      // 1. Remove employee from all existing locations (1 location per day rule)
      Object.keys(prev).forEach((locId) => {
        const loc = prev[locId] || { col1: [], col2: [] };
        next[locId] = {
          col1: (loc.col1 || []).filter((id) => id !== empId),
          col2: (loc.col2 || []).filter((id) => id !== empId),
        };
      });

      // 2. Add to target location and column
      const targetLoc = next[targetLocationId] || { col1: [], col2: [] };
      const colKey = targetColumn === 'col2' ? 'col2' : 'col1';
      
      next[targetLocationId] = {
        col1: colKey === 'col1' ? [...targetLoc.col1, empId] : targetLoc.col1,
        col2: colKey === 'col2' ? [...targetLoc.col2, empId] : targetLoc.col2,
      };

      // Persist to IndexedDB
      putItem('allocations', {
        date: selectedDate,
        assignments: next,
        updatedAt: new Date().toISOString(),
      }).catch((e) => console.error('Save allocation error:', e));

      return next;
    });

    return { ok: true };
  }, [attendance, employeeMap, selectedDate]);

  // Move employee between Column 1 and Column 2 of the SAME location
  const moveEmployeeColumn = useCallback(async (empId, locationId, targetColumn) => {
    setAllocations((prev) => {
      const loc = prev[locationId] || { col1: [], col2: [] };
      const colKey = targetColumn === 'col2' ? 'col2' : 'col1';

      // Remove from both columns of this location first
      const cleanCol1 = (loc.col1 || []).filter((id) => id !== empId);
      const cleanCol2 = (loc.col2 || []).filter((id) => id !== empId);

      const next = {
        ...prev,
        [locationId]: {
          col1: colKey === 'col1' ? [...cleanCol1, empId] : cleanCol1,
          col2: colKey === 'col2' ? [...cleanCol2, empId] : cleanCol2,
        },
      };

      putItem('allocations', {
        date: selectedDate,
        assignments: next,
        updatedAt: new Date().toISOString(),
      }).catch((e) => console.error('Save allocation error:', e));

      return next;
    });
  }, [selectedDate]);

  // Remove employee from location back to available unassigned pool
  const deallocateEmployee = useCallback(async (empId) => {
    setAllocations((prev) => {
      const next = {};
      Object.keys(prev).forEach((locId) => {
        const loc = prev[locId] || { col1: [], col2: [] };
        next[locId] = {
          col1: (loc.col1 || []).filter((id) => id !== empId),
          col2: (loc.col2 || []).filter((id) => id !== empId),
        };
      });

      putItem('allocations', {
        date: selectedDate,
        assignments: next,
        updatedAt: new Date().toISOString(),
      }).catch((e) => console.error('Save allocation error:', e));

      return next;
    });
  }, [selectedDate]);

  // Copy previous day's allocation (only present active employees copied!)
  const copyPreviousDayAllocation = useCallback(async (prevDateStr) => {
    const targetDate = prevDateStr || getPreviousDateString(selectedDate);
    const prevAllocRecord = await getById('allocations', targetDate);

    if (!prevAllocRecord || !prevAllocRecord.assignments) {
      throw new Error(`No saved allocation record found for ${targetDate}`);
    }

    const prevAssignments = prevAllocRecord.assignments;
    const copiedAssignments = {};

    // Filter to only employees who are currently marked PRESENT today & not excluded
    const seen = new Set();
    Object.keys(prevAssignments).forEach((locId) => {
      const loc = prevAssignments[locId];
      if (!loc) return;

      const validCol1 = (loc.col1 || []).filter((id) => {
        const emp = employeeMap.get(id);
        if (!emp || attendance[id] !== 'present' || isExcludedFromDeployment(emp) || emp.gender === 'F' || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
      const validCol2 = (loc.col2 || []).filter((id) => {
        const emp = employeeMap.get(id);
        if (!emp || attendance[id] !== 'present' || isExcludedFromDeployment(emp) || emp.gender !== 'F' || seen.has(id)) return false;
        seen.add(id);
        return true;
      });

      copiedAssignments[locId] = {
        col1: validCol1,
        col2: validCol2,
      };
    });

    setAllocations(copiedAssignments);

    await putItem('allocations', {
      date: selectedDate,
      assignments: copiedAssignments,
      updatedAt: new Date().toISOString(),
    });

    return true;
  }, [selectedDate, attendance, employeeMap]);

  // Re-apply automatic default working location allocation for present non-excluded staff
  const autoAllocateDefaults = useCallback(async () => {
    const nextAllocations = buildDefaultAllocations({}, attendance);
    setAllocations(nextAllocations);
    await putItem('allocations', {
      date: selectedDate,
      assignments: nextAllocations,
      updatedAt: new Date().toISOString(),
    });
    return true;
  }, [buildDefaultAllocations, attendance, selectedDate]);

  // ----------------------------------------------------------------------
  // EMPLOYEE MANAGEMENT ACTIONS
  // ----------------------------------------------------------------------

  const addEmployee = useCallback(async (empInput) => {
    const isString = typeof empInput === 'string';
    const rawName = isString ? empInput : empInput?.name;
    if (!rawName || !rawName.trim()) return;

    // Generate next EMP id
    const currentMaxNum = employees.reduce((max, e) => {
      const match = e.id.match(/^EMP(\d+)$/i);
      if (match) {
        const num = parseInt(match[1], 10);
        return num > max ? num : max;
      }
      return max;
    }, 0);

    const nextId = `EMP${String(currentMaxNum + 1).padStart(3, '0')}`;
    const data = isString ? {} : empInput;
    const parsedSrNo =
      data.srNo !== undefined && data.srNo !== '' && !Number.isNaN(Number(data.srNo))
        ? Number(data.srNo)
        : undefined;

    const newEmp = {
      id: nextId,
      name: rawName.trim(),
      tableName: (data.tableName || '').trim() || undefined,
      srNo: parsedSrNo,
      company: (data.company || 'MBE').trim(),
      category: (data.category || data.tableName || data.designation || '').trim() || undefined,
      designation: (data.designation || '').trim() || undefined,
      gender: data.gender || 'M',
      defaultLocation: (data.defaultLocation || '').trim() || 'Not Defined',
      restDay: (data.restDay || '').trim() || 'Day Not Provided',
      stable: Boolean(data.stable),
      active: data.active !== false,
      sourceList: isString ? 'custom' : data.sourceList || 'custom',
      createdAt: new Date().toISOString(),
    };

    await putItem('employees', newEmp);
    setEmployees((prev) => sortEmployeesList([...prev, newEmp]));
    return newEmp;
  }, [employees]);

  const updateEmployee = useCallback(async (id, updates) => {
    const existing = employees.find((e) => e.id === id);
    if (!existing) return;

    const normalizedUpdates = { ...updates };
    if ('srNo' in normalizedUpdates) {
      normalizedUpdates.srNo =
        normalizedUpdates.srNo !== '' && normalizedUpdates.srNo !== null && !Number.isNaN(Number(normalizedUpdates.srNo))
          ? Number(normalizedUpdates.srNo)
          : undefined;
    }

    const updated = {
      ...existing,
      ...normalizedUpdates,
      updatedAt: new Date().toISOString(),
    };

    await putItem('employees', updated);
    setEmployees((prev) => sortEmployeesList(prev.map((e) => (e.id === id ? updated : e))));
  }, [employees]);

  const deleteEmployee = useCallback(async (id) => {
    await deleteItem('employees', id);
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    setAttendance((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    deallocateEmployee(id);
  }, [deallocateEmployee]);

  const toggleEmployeeActive = useCallback(async (id) => {
    const existing = employees.find((e) => e.id === id);
    if (!existing) return;

    const nextActive = !existing.active;
    await updateEmployee(id, { active: nextActive });

    // If deactivating, remove from today's attendance & allocation
    if (!nextActive) {
      markAttendance(id, 'absent');
      deallocateEmployee(id);
    }
  }, [employees, updateEmployee, markAttendance, deallocateEmployee]);

  // ----------------------------------------------------------------------
  // LOCATION MANAGEMENT ACTIONS
  // ----------------------------------------------------------------------

  const addLocation = useCallback(async (locData) => {
    const newId = `loc-${Date.now()}`;
    const maxOrder = locations.reduce((m, l) => Math.max(m, l.order || 0), 0);
    const newLoc = {
      id: newId,
      name: locData.name,
      displayName: locData.displayName || locData.name,
      prefix: locData.prefix || '',
      groupId: locData.groupId || 'grp-oth-dept',
      groupName: locData.groupName || 'Other Departments',
      order: locData.order ? Number(locData.order) : maxOrder + 1,
      capacity: locData.capacity ? parseInt(locData.capacity, 10) : null,
      active: true,
    };

    await putItem('locations', newLoc);
    setLocations((prev) => [...prev, newLoc].sort((a, b) => (a.order || 0) - (b.order || 0)));
    return newLoc;
  }, [locations]);

  const updateLocation = useCallback(async (id, updates) => {
    const existing = locations.find((l) => l.id === id);
    if (!existing) return;

    const updated = {
      ...existing,
      ...updates,
      order: updates.order !== undefined ? Number(updates.order) : existing.order,
      capacity: updates.capacity !== undefined ? (updates.capacity ? parseInt(updates.capacity, 10) : null) : existing.capacity,
    };

    await putItem('locations', updated);
    setLocations((prev) =>
      prev.map((l) => (l.id === id ? updated : l)).sort((a, b) => (a.order || 0) - (b.order || 0))
    );
  }, [locations]);

  const deleteLocation = useCallback(async (id) => {
    await deleteItem('locations', id);
    setLocations((prev) => prev.filter((l) => l.id !== id));
    setAllocations((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      putItem('allocations', {
        date: selectedDate,
        assignments: next,
        updatedAt: new Date().toISOString(),
      }).catch((e) => console.error('Save allocation error:', e));
      return next;
    });
  }, [selectedDate]);

  // Reset database back to default factory 169 employees and 22 locations
  const resetDatabase = useCallback(async () => {
    await Promise.all([
      clearStore('employees'),
      clearStore('locations'),
      clearStore('locationGroups'),
      clearStore('attendance'),
      clearStore('allocations'),
    ]);

    await initDBData();
    const [empData, locData, grpData] = await Promise.all([
      getAll('employees'),
      getAll('locations'),
      getAll('locationGroups'),
    ]);

    setEmployees(empData.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true })));
    setLocations(locData.sort((a, b) => (a.order || 0) - (b.order || 0)));
    setLocationGroups(grpData.sort((a, b) => (a.order || 0) - (b.order || 0)));
    setAttendance({});
    setIsAttendanceSaved(false);
    setAllocations({});
  }, []);

  const value = {
    loading,
    employees,
    activeEmployees,
    locations,
    locationGroups,
    selectedDate,
    setSelectedDate,
    attendance,
    isAttendanceSaved,
    allocations,
    employeeMap,

    // Statistics
    presentEmployees,
    deployablePresentEmployees,
    absentEmployees,
    attendancePercentage,
    allocatedEmployeeIds,
    unassignedEmployees,

    // Actions
    markAttendance,
    markAllAttendance,
    saveAttendance,
    unlockAttendance,
    resetAttendance,
    allocateEmployee,
    moveEmployeeColumn,
    deallocateEmployee,
    copyPreviousDayAllocation,
    autoAllocateDefaults,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    toggleEmployeeActive,
    addLocation,
    updateLocation,
    deleteLocation,
    resetDatabase,
    loadDateData,
  };

  return <WorkforceContext.Provider value={value}>{children}</WorkforceContext.Provider>;
};

export const useWorkforce = () => {
  const context = useContext(WorkforceContext);
  if (!context) {
    throw new Error('useWorkforce must be used within a WorkforceProvider');
  }
  return context;
};

