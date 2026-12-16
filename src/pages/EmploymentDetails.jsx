import React, { useState, useMemo } from 'react';
import {
  Search,
  Edit2,
  X,
  Building2,
  Users,
  Plus,
  Trash2,
  AlertCircle,
  Save,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { CANONICAL_LOCATION_LABELS, resolveDefaultLocationId } from '../utils/deploymentUtils';

const COMPANY_OPTIONS = ['MBE', 'THRIVENI', 'LLOYDS'];
const GENDER_OPTIONS = [
  { value: 'M', label: 'Male' },
  { value: 'F', label: 'Female' },
];
const REST_DAY_OPTIONS = [
  'Day Not Provided',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const EmploymentDetails = () => {
  const {
    employees,
    activeEmployees,
    locations,
    locationGroups,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    addLocation,
    updateLocation,
    deleteLocation,
  } = useWorkforce();

  const [activeSubTab, setActiveSubTab] = useState('employees'); // 'employees' | 'locations'
  const [searchTerm, setSearchTerm] = useState('');
  const [companyFilter, setCompanyFilter] = useState('ALL');

  // Add / Edit Employee Modal State
  const [empModal, setEmpModal] = useState(null); // { mode: 'add' | 'edit', id?: string, draft: {...} }

  // Add / Edit Location Modal State
  const [locModal, setLocModal] = useState(null); // { mode: 'add' | 'edit', id?: string, draft: {...} }

  // Assign Staff to Location Modal State
  const [assignModalLoc, setAssignModalLoc] = useState(null);
  const [assignSearch, setAssignSearch] = useState('');

  // Delete Confirmation Modal State
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { title, message, onConfirm }

  // Ordered working locations
  const orderedLocations = useMemo(() => {
    return [...locations].sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [locations]);

  // Location options for defaultLocation dropdown
  const locationSelectOptions = useMemo(() => {
    return orderedLocations.map((loc) => ({
      id: loc.id,
      label: CANONICAL_LOCATION_LABELS[loc.id] || loc.displayName || loc.name,
    }));
  }, [orderedLocations]);

  // Employees grouped by resolved default location
  const employeesByLocationId = useMemo(() => {
    const map = new Map();
    orderedLocations.forEach((loc) => map.set(loc.id, []));
    activeEmployees.forEach((emp) => {
      const locId = resolveDefaultLocationId(emp.defaultLocation, orderedLocations);
      if (locId && map.has(locId)) {
        map.get(locId).push(emp);
      }
    });
    return map;
  }, [activeEmployees, orderedLocations]);

  // Filtered employees preserving exact master sequence
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesCompany =
        companyFilter === 'ALL' || (emp.company || 'MBE').toUpperCase() === companyFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        (emp.tableName || emp.category || '').toLowerCase().includes(q) ||
        (emp.designation || '').toLowerCase().includes(q) ||
        (emp.defaultLocation || '').toLowerCase().includes(q) ||
        (emp.restDay || '').toLowerCase().includes(q);
      return matchesCompany && matchesSearch;
    });
  }, [employees, companyFilter, searchTerm]);

  // Master sequence map
  const sequenceMap = useMemo(() => {
    const m = new Map();
    employees.forEach((emp, i) => m.set(emp.id, emp.srNo ?? i + 1));
    return m;
  }, [employees]);

  // Open Add Employee Modal
  const openAddEmployeeModal = () => {
    setEmpModal({
      mode: 'add',
      draft: {
        srNo: employees.length + 1,
        tableName: 'Housekeeping Staff',
        name: '',
        company: 'MBE',
        designation: 'Housekeeping Staff',
        gender: 'M',
        defaultLocation: 'Not Defined',
        restDay: 'Day Not Provided',
        stable: false,
        active: true,
      },
    });
  };

  // Open Edit Employee Modal
  const openEditEmployeeModal = (emp, fallbackSrNo) => {
    setEmpModal({
      mode: 'edit',
      id: emp.id,
      draft: {
        srNo: emp.srNo ?? fallbackSrNo,
        tableName: emp.tableName || emp.category || '',
        name: emp.name || '',
        company: emp.company || 'MBE',
        designation: emp.designation || '',
        gender: emp.gender || 'M',
        defaultLocation: emp.defaultLocation || 'Not Defined',
        restDay: emp.restDay || 'Day Not Provided',
        stable: Boolean(emp.stable),
        active: emp.active !== false,
      },
    });
  };

  const handleSaveEmployeeModal = async (e) => {
    e.preventDefault();
    if (!empModal) return;
    const { mode, id, draft } = empModal;
    if (!draft.name.trim()) return;

    const payload = {
      srNo: draft.srNo !== '' && !Number.isNaN(Number(draft.srNo)) ? Number(draft.srNo) : undefined,
      tableName: draft.tableName.trim() || undefined,
      category: draft.tableName.trim() || draft.designation.trim() || undefined,
      name: draft.name.trim(),
      company: draft.company.trim() || 'MBE',
      designation: draft.designation.trim() || undefined,
      gender: draft.gender,
      defaultLocation: draft.defaultLocation.trim() || 'Not Defined',
      restDay: draft.restDay.trim() || 'Day Not Provided',
      stable: Boolean(draft.stable),
      active: Boolean(draft.active),
    };

    if (mode === 'add') {
      await addEmployee(payload);
    } else if (id) {
      await updateEmployee(id, payload);
    }
    setEmpModal(null);
  };

  const handleRequestDeleteEmployee = (emp) => {
    setDeleteConfirm({
      title: 'Remove Employee',
      message: `Are you sure you want to permanently remove "${emp.name}" from the employee database?`,
      onConfirm: async () => {
        await deleteEmployee(emp.id);
        setDeleteConfirm(null);
      },
    });
  };

  // Open Add Working Location Modal
  const openAddLocationModal = () => {
    const defaultGrp = locationGroups[0] || { id: 'grp-oth-dept', name: 'Other Departments' };
    setLocModal({
      mode: 'add',
      draft: {
        order: orderedLocations.length + 1,
        displayName: '',
        name: '',
        groupId: defaultGrp.id,
        groupName: defaultGrp.name,
        capacity: '',
      },
    });
  };

  // Open Edit Working Location Modal
  const openEditLocationModal = (loc) => {
    setLocModal({
      mode: 'edit',
      id: loc.id,
      draft: {
        order: loc.order ?? '',
        displayName: CANONICAL_LOCATION_LABELS[loc.id] || loc.displayName || loc.name,
        name: loc.name || '',
        groupId: loc.groupId || 'grp-oth-dept',
        groupName: loc.groupName || 'Other Departments',
        capacity: loc.capacity ?? '',
      },
    });
  };

  const handleSaveLocationModal = async (e) => {
    e.preventDefault();
    if (!locModal) return;
    const { mode, id, draft } = locModal;
    if (!draft.displayName.trim()) return;

    const matchedGroup = locationGroups.find((g) => g.id === draft.groupId);
    const payload = {
      order: draft.order !== '' ? Number(draft.order) : orderedLocations.length + 1,
      displayName: draft.displayName.trim(),
      name: draft.name.trim() || draft.displayName.trim(),
      groupId: draft.groupId,
      groupName: matchedGroup ? matchedGroup.name : draft.groupName,
      capacity: draft.capacity === '' ? null : Number(draft.capacity),
    };

    if (mode === 'add') {
      await addLocation(payload);
    } else if (id) {
      await updateLocation(id, payload);
    }
    setLocModal(null);
  };

  const handleRequestDeleteLocation = (loc, label) => {
    setDeleteConfirm({
      title: 'Remove Working Location',
      message: `Are you sure you want to remove working location "${label}"? Employees with this default location will remain in the database.`,
      onConfirm: async () => {
        await deleteLocation(loc.id);
        setDeleteConfirm(null);
      },
    });
  };

  const handleAssignEmpToLocation = async (empId, locLabel) => {
    await updateEmployee(empId, { defaultLocation: locLabel });
    setAssignModalLoc(null);
    setAssignSearch('');
  };

  const handleRemoveEmpFromLocation = async (empId) => {
    await updateEmployee(empId, { defaultLocation: 'Not Defined' });
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-[#002671] uppercase tracking-wider mb-0.5">
            <span>Centralized Master Directory</span>
            <span>•</span>
            <span>MBE & THRIVENI</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
            Employment Details
          </h1>
          <p className="text-xs text-[#667085] mt-0.5">
            Add, edit, or remove {employees.length} employees and {orderedLocations.length} working locations. Changes sync dynamically across the entire application.
          </p>
        </div>

        {/* Sub-tab Switcher */}
        <div className="flex items-center bg-[#F4F7FC] p-1 rounded-lg border border-[#D8E0EF] self-start md:self-auto">
          <button
            type="button"
            onClick={() => setActiveSubTab('employees')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeSubTab === 'employees'
                ? 'bg-[#002671] text-white shadow-xs'
                : 'text-[#667085] hover:text-[#17233D]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Employees ({employees.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('locations')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeSubTab === 'locations'
                ? 'bg-[#002671] text-white shadow-xs'
                : 'text-[#667085] hover:text-[#17233D]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Working Locations ({orderedLocations.length})</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          TAB 1: EDITABLE EMPLOYEE MASTER LIST (ADD / EDIT / REMOVE)
          ========================================================================= */}
      {activeSubTab === 'employees' && (
        <>
          {/* Filter & Add Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-[#D8E0EF] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#667085]" />
              <input
                type="text"
                placeholder="Search by name, table name, designation, location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F4F7FC] border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671] focus:bg-white text-[#17233D]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 bg-[#F4F7FC] p-1 rounded-lg border border-[#D8E0EF] text-xs">
                {['ALL', 'MBE', 'THRIVENI', 'LLOYDS'].map((comp) => (
                  <button
                    key={comp}
                    type="button"
                    onClick={() => setCompanyFilter(comp)}
                    className={`px-2.5 py-1 rounded-md font-bold transition-all ${
                      companyFilter === comp
                        ? 'bg-white text-[#002671] shadow-xs'
                        : 'text-[#667085] hover:text-[#17233D]'
                    }`}
                  >
                    {comp}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={openAddEmployeeModal}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Employee</span>
              </button>
            </div>
          </div>

          {/* Employee Master Table */}
          <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#002671] text-white text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-2.5 px-3 w-14 text-center border-r border-[#1a3a8a]">Sr. No.</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Table Name</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Employee Name</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Company</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Designation</th>
                    <th className="py-2.5 px-3 text-center border-r border-[#1a3a8a]">Gender</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Default Location</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Rest Day</th>
                    <th className="py-2.5 px-3 text-center border-r border-[#1a3a8a]">Stable</th>
                    <th className="py-2.5 px-3 w-24 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAF0FA] text-xs">
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan="10" className="py-8 text-center text-[#667085]">
                        No employees matching filter criteria
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((emp, idx) => {
                      const srNo = sequenceMap.get(emp.id) ?? idx + 1;
                      const tableName = emp.tableName || emp.category || '—';

                      const srNoGenderClass =
                        emp.gender === 'M'
                          ? 'bg-blue-100/70 text-[#002671]'
                          : emp.gender === 'F'
                          ? 'bg-pink-100/70 text-pink-900'
                          : 'text-[#002671]';

                      const nameRoleClass =
                        emp.category === 'Manager'
                          ? 'bg-amber-50'
                          : emp.category === 'Supervisor'
                          ? 'bg-emerald-50'
                          : '';

                      return (
                        <tr
                          key={emp.id}
                          className={`hover:bg-[#F4F7FC] transition-colors ${
                            emp.active === false ? 'opacity-50 bg-slate-50' : ''
                          }`}
                        >
                          <td className={`py-2 px-3 text-center font-mono font-bold border-r border-[#EAF0FA] ${srNoGenderClass}`}>
                            {srNo}
                          </td>

                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap text-[#667085]">
                            {tableName}
                          </td>

                          <td className={`py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap ${nameRoleClass}`}>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#17233D]">
                              <span>{emp.name}</span>
                              {emp.stable && (
                                <sup className="text-[#002671] font-black text-[10px] leading-none" title="Stable Employee">★</sup>
                              )}
                            </span>
                            {emp.active === false && (
                              <span className="ml-1.5 px-1.5 py-0.5 rounded-sm bg-slate-200 text-slate-700 text-[9px] font-bold">
                                Inactive
                              </span>
                            )}
                          </td>

                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap font-semibold text-[#17233D]">
                            {emp.company || 'MBE'}
                          </td>

                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap text-[#667085]">
                            {emp.designation || '—'}
                          </td>

                          <td className="py-2 px-3 text-center border-r border-[#EAF0FA] whitespace-nowrap">
                            {emp.gender === 'M' ? (
                              <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                                Male
                              </span>
                            ) : emp.gender === 'F' ? (
                              <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-100 text-pink-800">
                                Female
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>

                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap text-[#17233D]">
                            {emp.defaultLocation || '—'}
                          </td>

                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap text-[#667085]">
                            {emp.restDay || 'Day Not Provided'}
                          </td>

                          <td className="py-2 px-3 text-center border-r border-[#EAF0FA] whitespace-nowrap">
                            {emp.stable ? (
                              <span className="inline-block px-2 py-0.5 rounded-full bg-[#EAF0FA] text-[#002671] font-bold text-[10px]">
                                Yes
                              </span>
                            ) : (
                              <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-bold text-[10px]">
                                No
                              </span>
                            )}
                          </td>

                          <td className="py-2 px-3 text-center whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditEmployeeModal(emp, srNo)}
                                className="p-1.5 rounded-md hover:bg-[#EAF0FA] text-[#002671]"
                                title="Edit Employee Details"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRequestDeleteEmployee(emp)}
                                className="p-1.5 rounded-md hover:bg-red-50 text-red-600"
                                title="Remove Employee"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* =========================================================================
          TAB 2: WORKING LOCATIONS (ADD / EDIT / REMOVE / ASSIGN STAFF)
          ========================================================================= */}
      {activeSubTab === 'locations' && (
        <div className="space-y-3">
          <div className="bg-white p-3.5 rounded-xl border border-[#D8E0EF] shadow-xs flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#667085]">
              Manage working locations ({orderedLocations.length} total) and assign default staff.
            </span>
            <button
              type="button"
              onClick={openAddLocationModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Working Location</span>
            </button>
          </div>

          <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#002671] text-white text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-2.5 px-3 w-14 text-center border-r border-[#1a3a8a]">Sr.</th>
                    <th className="py-2.5 px-3 w-44 border-r border-[#1a3a8a]">Working Location</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Assigned Default Staff (M / F)</th>
                    <th className="py-2.5 px-3 w-32 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAF0FA] text-xs">
                  {orderedLocations.map((loc, idx) => {
                    const label = CANONICAL_LOCATION_LABELS[loc.id] || loc.displayName || loc.name;
                    const assignedEmps = employeesByLocationId.get(loc.id) || [];

                    return (
                      <tr key={loc.id} className="hover:bg-[#F4F7FC] transition-colors">
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-[#002671] border-r border-[#EAF0FA]">
                          {loc.order ?? idx + 1}
                        </td>

                        {/* Location Name */}
                        <td className="py-2.5 px-3 font-bold text-[#17233D] border-r border-[#EAF0FA] whitespace-nowrap">
                          <span>{label}</span>
                          {loc.groupName && (
                            <span className="block text-[10px] font-normal text-[#667085]">
                              {loc.groupName}
                            </span>
                          )}
                        </td>

                        {/* Assigned Employees */}
                        <td className="py-2.5 px-3 border-r border-[#EAF0FA]">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {assignedEmps.length === 0 ? (
                              <span className="text-slate-400 italic text-[11px]">No default staff assigned</span>
                            ) : (
                              assignedEmps.map((emp) => (
                                <span
                                  key={emp.id}
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[11px] font-medium border ${
                                    emp.gender === 'F'
                                      ? 'bg-pink-50 border-pink-200 text-pink-900'
                                      : 'bg-blue-50 border-blue-200 text-[#002671]'
                                  }`}
                                >
                                  <span>{emp.name}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveEmpFromLocation(emp.id)}
                                    className="text-slate-400 hover:text-red-600"
                                    title="Remove default location"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </span>
                              ))
                            )}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-2.5 px-3 text-center whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setAssignModalLoc({ id: loc.id, label })}
                              className="p-1.5 rounded-md hover:bg-[#EAF0FA] text-emerald-700"
                              title="Assign employee to this default location"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditLocationModal(loc)}
                              className="p-1.5 rounded-md hover:bg-[#EAF0FA] text-[#002671]"
                              title="Edit location details"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRequestDeleteLocation(loc, label)}
                              className="p-1.5 rounded-md hover:bg-red-50 text-red-600"
                              title="Remove working location"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 1: ADD / EDIT EMPLOYEE (ALL FIELDS)
          ========================================================================= */}
      {empModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
          <div className="bg-white rounded-xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-[#D8E0EF]">
            <div className="p-4 bg-[#002671] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-200">
                  {empModal.mode === 'add' ? 'New Employee Record' : `Edit Employee (${empModal.id})`}
                </span>
                <h3 className="text-sm font-bold">
                  {empModal.mode === 'add' ? 'Add Employee' : empModal.draft.name || 'Edit Employee Details'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEmpModal(null)}
                className="p-1 rounded-sm text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEmployeeModal} className="p-4 overflow-y-auto space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Serial Number (Sr. No.)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={empModal.draft.srNo}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, srNo: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Table Name / Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Housekeeping Staff, Semi/Gardener..."
                    value={empModal.draft.tableName}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, tableName: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Employee Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full employee name"
                    value={empModal.draft.name}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, name: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    list="company-options-list"
                    value={empModal.draft.company}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, company: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                  />
                  <datalist id="company-options-list">
                    {COMPANY_OPTIONS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Housekeeping Staff, Driver..."
                    value={empModal.draft.designation}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, designation: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Gender
                  </label>
                  <select
                    value={empModal.draft.gender}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, gender: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg bg-white focus:outline-hidden focus:border-[#002671]"
                  >
                    {GENDER_OPTIONS.map((g) => (
                      <option key={g.value} value={g.value}>{g.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Default Working Location
                  </label>
                  <select
                    value={empModal.draft.defaultLocation}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, defaultLocation: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg bg-white focus:outline-hidden focus:border-[#002671]"
                  >
                    <option value="Not Defined">Not Defined</option>
                    <option value="Not Assigned">Not Assigned</option>
                    <option value="Other">Other</option>
                    {locationSelectOptions.map((opt) => (
                      <option key={opt.id} value={opt.label}>
                        {opt.label}
                      </option>
                    ))}
                    {empModal.draft.defaultLocation &&
                      !['Not Defined', 'Not Assigned', 'Other'].includes(empModal.draft.defaultLocation) &&
                      !locationSelectOptions.some((o) => o.label === empModal.draft.defaultLocation) && (
                        <option value={empModal.draft.defaultLocation}>
                          {empModal.draft.defaultLocation}
                        </option>
                      )}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Weekly Off / Rest Day
                  </label>
                  <select
                    value={empModal.draft.restDay}
                    onChange={(e) =>
                      setEmpModal((m) => ({ ...m, draft: { ...m.draft, restDay: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg bg-white focus:outline-hidden focus:border-[#002671]"
                  >
                    {REST_DAY_OPTIONS.map((day) => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-5 pt-4">
                  <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-[#17233D]">
                    <input
                      type="checkbox"
                      checked={empModal.draft.stable}
                      onChange={(e) =>
                        setEmpModal((m) => ({ ...m, draft: { ...m.draft, stable: e.target.checked } }))
                      }
                      className="rounded-sm border-[#D8E0EF] text-[#002671]"
                    />
                    <span>Stable Employee (★)</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-[#17233D]">
                    <input
                      type="checkbox"
                      checked={empModal.draft.active}
                      onChange={(e) =>
                        setEmpModal((m) => ({ ...m, draft: { ...m.draft, active: e.target.checked } }))
                      }
                      className="rounded-sm border-[#D8E0EF] text-[#002671]"
                    />
                    <span>Active</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAF0FA] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEmpModal(null)}
                  className="px-4 py-2 rounded-lg border border-[#D8E0EF] font-bold text-[#667085] hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#002671] text-white font-bold hover:bg-blue-900 shadow-xs"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{empModal.mode === 'add' ? 'Add Employee' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: ADD / EDIT WORKING LOCATION
          ========================================================================= */}
      {locModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
          <div className="bg-white rounded-xl max-w-md w-full flex flex-col shadow-2xl overflow-hidden border border-[#D8E0EF]">
            <div className="p-4 bg-[#002671] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-200">
                  {locModal.mode === 'add' ? 'New Working Location' : 'Edit Working Location'}
                </span>
                <h3 className="text-sm font-bold">
                  {locModal.mode === 'add' ? 'Add Working Location' : locModal.draft.displayName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLocModal(null)}
                className="p-1 rounded-sm text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLocationModal} className="p-4 space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-[#667085] mb-1">
                  Display Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jr Canteen, Main Gate"
                  value={locModal.draft.displayName}
                  onChange={(e) =>
                    setLocModal((m) => ({ ...m, draft: { ...m.draft, displayName: e.target.value } }))
                  }
                  className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#667085] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Optional full location title"
                  value={locModal.draft.name}
                  onChange={(e) =>
                    setLocModal((m) => ({ ...m, draft: { ...m.draft, name: e.target.value } }))
                  }
                  className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Sequence Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={locModal.draft.order}
                    onChange={(e) =>
                      setLocModal((m) => ({ ...m, draft: { ...m.draft, order: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#667085] mb-1">
                    Capacity (Optional)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={locModal.draft.capacity}
                    onChange={(e) =>
                      setLocModal((m) => ({ ...m, draft: { ...m.draft, capacity: e.target.value } }))
                    }
                    className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#667085] mb-1">
                  Category Group
                </label>
                <select
                  value={locModal.draft.groupId}
                  onChange={(e) =>
                    setLocModal((m) => ({ ...m, draft: { ...m.draft, groupId: e.target.value } }))
                  }
                  className="w-full px-3 py-1.5 border border-[#D8E0EF] rounded-lg bg-white focus:outline-hidden focus:border-[#002671]"
                >
                  {locationGroups.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>

              <div className="pt-3 border-t border-[#EAF0FA] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setLocModal(null)}
                  className="px-4 py-2 rounded-lg border border-[#D8E0EF] font-bold text-[#667085] hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#002671] text-white font-bold hover:bg-blue-900 shadow-xs"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{locModal.mode === 'add' ? 'Add Location' : 'Save Location'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: ASSIGN EMPLOYEE TO DEFAULT LOCATION
          ========================================================================= */}
      {assignModalLoc && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-[#D8E0EF]">
            <div className="p-4 bg-[#002671] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-200">
                  Assign Default Location
                </span>
                <h3 className="text-sm font-bold">{assignModalLoc.label}</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAssignModalLoc(null);
                  setAssignSearch('');
                }}
                className="p-1 rounded-sm text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-2.5 border-b border-[#D8E0EF]">
              <input
                type="text"
                placeholder="Search employee name..."
                value={assignSearch}
                onChange={(e) => setAssignSearch(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-[#F4F7FC] border border-[#D8E0EF] rounded-md"
              />
            </div>

            <div className="p-2 overflow-y-auto divide-y divide-slate-100 text-xs">
              {activeEmployees
                .filter(
                  (e) =>
                    !assignSearch.trim() ||
                    e.name.toLowerCase().includes(assignSearch.trim().toLowerCase())
                )
                .map((emp) => (
                  <button
                    key={emp.id}
                    type="button"
                    onClick={() => handleAssignEmpToLocation(emp.id, assignModalLoc.label)}
                    className="w-full text-left py-2 px-2 hover:bg-[#F4F7FC] rounded-sm flex items-center justify-between"
                  >
                    <div>
                      <span className="font-semibold text-[#17233D]">{emp.name}</span>
                      <span className="text-[10px] text-[#667085] ml-2">
                        ({emp.company || 'MBE'} • {emp.defaultLocation || 'Unassigned'})
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#002671]">+ Assign</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 4: DELETE CONFIRMATION
          ========================================================================= */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl border border-[#D8E0EF]">
            <div className="flex items-center gap-3 text-[#F04424] mb-3">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold text-[#17233D]">{deleteConfirm.title}</h3>
            </div>
            <p className="text-xs text-[#667085] leading-relaxed mb-5">
              {deleteConfirm.message}
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 rounded-lg border border-[#D8E0EF] text-xs font-bold text-[#667085] hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={deleteConfirm.onConfirm}
                className="px-4 py-2 rounded-lg bg-[#F04424] text-xs font-bold text-white hover:bg-red-700 shadow-xs"
              >
                Confirm Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
