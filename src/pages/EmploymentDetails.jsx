import React, { useState, useMemo } from 'react';
import {
  Search,
  Edit2,
  Check,
  X,
  Building2,
  Users,
  Plus,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { CANONICAL_LOCATION_LABELS, resolveDefaultLocationId } from '../utils/deploymentUtils';

const COMPANY_OPTIONS = ['MBE', 'THRIVENI', 'LLOYDS'];
const GENDER_OPTIONS = [
  { value: 'M', label: 'Male' },
  { value: 'F', label: 'Female' },
];

export const EmploymentDetails = () => {
  const {
    activeEmployees,
    locations,
    updateEmployee,
    updateLocation,
  } = useWorkforce();

  const [activeSubTab, setActiveSubTab] = useState('employees'); // 'employees' | 'locations'
  const [searchTerm, setSearchTerm] = useState('');
  const [companyFilter, setCompanyFilter] = useState('ALL');

  // Inline Employee Editing State
  const [editingEmpId, setEditingEmpId] = useState(null);
  const [empDraft, setEmpDraft] = useState({});

  // Inline Location Editing State
  const [editingLocId, setEditingLocId] = useState(null);
  const [locDraft, setLocDraft] = useState({});
  const [assignModalLoc, setAssignModalLoc] = useState(null);
  const [assignSearch, setAssignSearch] = useState('');

  // Ordered 22 working locations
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
      const locId = resolveDefaultLocationId(emp.defaultLocation);
      if (locId && map.has(locId)) {
        map.get(locId).push(emp);
      }
    });
    return map;
  }, [activeEmployees, orderedLocations]);

  // Filtered employees preserving exact master sequence
  const filteredEmployees = useMemo(() => {
    return activeEmployees.filter((emp) => {
      const matchesCompany =
        companyFilter === 'ALL' || (emp.company || 'MBE').toUpperCase() === companyFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        (emp.designation || '').toLowerCase().includes(q) ||
        (emp.defaultLocation || '').toLowerCase().includes(q);
      return matchesCompany && matchesSearch;
    });
  }, [activeEmployees, companyFilter, searchTerm]);

  // Master sequence map
  const sequenceMap = useMemo(() => {
    const m = new Map();
    activeEmployees.forEach((emp, i) => m.set(emp.id, i + 1));
    return m;
  }, [activeEmployees]);

  // Employee edit handlers
  const startEditEmployee = (emp) => {
    setEditingEmpId(emp.id);
    setEmpDraft({
      name: emp.name || '',
      company: emp.company || 'MBE',
      designation: emp.designation || '',
      gender: emp.gender || 'M',
      defaultLocation: emp.defaultLocation || 'Not Defined',
      restDay: emp.restDay || '',
    });
  };

  const saveEditEmployee = async () => {
    if (!editingEmpId || !empDraft.name.trim()) return;
    await updateEmployee(editingEmpId, {
      name: empDraft.name.trim(),
      company: empDraft.company,
      designation: empDraft.designation.trim(),
      gender: empDraft.gender,
      defaultLocation: empDraft.defaultLocation,
      restDay: empDraft.restDay.trim(),
    });
    setEditingEmpId(null);
    setEmpDraft({});
  };

  // Location edit handlers
  const startEditLocation = (loc) => {
    setEditingLocId(loc.id);
    setLocDraft({
      displayName: CANONICAL_LOCATION_LABELS[loc.id] || loc.displayName || loc.name,
      name: loc.name || '',
      capacity: loc.capacity ?? '',
    });
  };

  const saveEditLocation = async () => {
    if (!editingLocId || !locDraft.displayName.trim()) return;
    await updateLocation(editingLocId, {
      displayName: locDraft.displayName.trim(),
      name: locDraft.name.trim() || locDraft.displayName.trim(),
      capacity: locDraft.capacity === '' ? null : Number(locDraft.capacity),
    });
    setEditingLocId(null);
    setLocDraft({});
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
            Editable master list of {activeEmployees.length} employees and {orderedLocations.length} working locations. Changes sync across Attendance & Deployment.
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
            <span>Employees ({activeEmployees.length})</span>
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
          TAB 1: EDITABLE EMPLOYEE MASTER LIST
          ========================================================================= */}
      {activeSubTab === 'employees' && (
        <>
          {/* Filter Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-[#D8E0EF] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#667085]" />
              <input
                type="text"
                placeholder="Search by name, designation, or default location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F4F7FC] border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671] focus:bg-white text-[#17233D]"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-[#F4F7FC] p-1 rounded-lg border border-[#D8E0EF] text-xs">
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
          </div>

          {/* Employee Master Table */}
          <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#002671] text-white text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-2.5 px-3 w-14 text-center border-r border-[#1a3a8a]">Sr.</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Employee Name</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Company</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Designation</th>
                    <th className="py-2.5 px-3 text-center border-r border-[#1a3a8a]">Gender</th>
                    <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Default Location</th>
                    <th className="py-2.5 px-3 w-24 text-center">Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAF0FA] text-xs">
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="py-8 text-center text-[#667085]">
                        No employees matching filter criteria
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((emp, idx) => {
                      const isEditing = editingEmpId === emp.id;
                      const srNo = sequenceMap.get(emp.id) ?? idx + 1;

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
                        <tr key={emp.id} className="hover:bg-[#F4F7FC] transition-colors">
                          <td className={`py-2 px-3 text-center font-mono font-bold border-r border-[#EAF0FA] ${srNoGenderClass}`}>
                            {srNo}
                          </td>

                          {/* Name */}
                          <td className={`py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap ${nameRoleClass}`}>
                            {isEditing ? (
                              <input
                                type="text"
                                value={empDraft.name}
                                onChange={(e) => setEmpDraft((d) => ({ ...d, name: e.target.value }))}
                                className="w-full min-w-[150px] px-2 py-1 text-xs border border-[#002671] rounded-sm bg-white"
                              />
                            ) : (
                              <span className="inline-flex items-center gap-1 font-semibold text-[#17233D]">
                                <span>{emp.name}</span>
                                {emp.stable && (
                                  <sup className="text-[#002671] font-black text-[10px] leading-none" title="Stable Employee">★</sup>
                                )}
                              </span>
                            )}
                          </td>

                          {/* Company */}
                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap font-semibold text-[#17233D]">
                            {isEditing ? (
                              <select
                                value={empDraft.company}
                                onChange={(e) => setEmpDraft((d) => ({ ...d, company: e.target.value }))}
                                className="px-2 py-1 text-xs border border-[#002671] rounded-sm bg-white"
                              >
                                {COMPANY_OPTIONS.map((c) => (
                                  <option key={c} value={c}>{c}</option>
                                ))}
                              </select>
                            ) : (
                              emp.company || 'MBE'
                            )}
                          </td>

                          {/* Designation */}
                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap text-[#667085]">
                            {isEditing ? (
                              <input
                                type="text"
                                value={empDraft.designation}
                                onChange={(e) => setEmpDraft((d) => ({ ...d, designation: e.target.value }))}
                                className="w-full min-w-[120px] px-2 py-1 text-xs border border-[#002671] rounded-sm bg-white"
                              />
                            ) : (
                              emp.designation || '—'
                            )}
                          </td>

                          {/* Gender */}
                          <td className="py-2 px-3 text-center border-r border-[#EAF0FA] whitespace-nowrap">
                            {isEditing ? (
                              <select
                                value={empDraft.gender}
                                onChange={(e) => setEmpDraft((d) => ({ ...d, gender: e.target.value }))}
                                className="px-2 py-1 text-xs border border-[#002671] rounded-sm bg-white"
                              >
                                {GENDER_OPTIONS.map((g) => (
                                  <option key={g.value} value={g.value}>{g.label}</option>
                                ))}
                              </select>
                            ) : emp.gender === 'M' ? (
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

                          {/* Default Working Location */}
                          <td className="py-2 px-3 border-r border-[#EAF0FA] whitespace-nowrap text-[#17233D]">
                            {isEditing ? (
                              <select
                                value={empDraft.defaultLocation}
                                onChange={(e) => setEmpDraft((d) => ({ ...d, defaultLocation: e.target.value }))}
                                className="px-2 py-1 text-xs border border-[#002671] rounded-sm bg-white max-w-[180px]"
                              >
                                <option value="Not Defined">Not Defined</option>
                                <option value="Other">Other</option>
                                {locationSelectOptions.map((opt) => (
                                  <option key={opt.id} value={opt.label}>
                                    {opt.label}
                                  </option>
                                ))}
                                {empDraft.defaultLocation &&
                                  empDraft.defaultLocation !== 'Not Defined' &&
                                  empDraft.defaultLocation !== 'Other' &&
                                  !locationSelectOptions.some((o) => o.label === empDraft.defaultLocation) && (
                                    <option value={empDraft.defaultLocation}>
                                      {empDraft.defaultLocation}
                                    </option>
                                  )}
                              </select>
                            ) : (
                              emp.defaultLocation || '—'
                            )}
                          </td>

                          {/* Actions */}
                          <td className="py-2 px-3 text-center whitespace-nowrap">
                            {isEditing ? (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={saveEditEmployee}
                                  className="p-1 bg-emerald-600 text-white rounded-sm hover:bg-emerald-700"
                                  title="Save changes"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingEmpId(null)}
                                  className="p-1 bg-slate-200 text-slate-700 rounded-sm hover:bg-slate-300"
                                  title="Cancel"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => startEditEmployee(emp)}
                                className="p-1.5 rounded-md hover:bg-[#EAF0FA] text-[#002671]"
                                title="Edit Employee Details"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                            )}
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
          TAB 2: ALL 22 WORKING LOCATIONS (EXACT SEQUENCE, EDITABLE & ASSIGNABLE)
          ========================================================================= */}
      {activeSubTab === 'locations' && (
        <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#002671] text-white text-[11px] font-bold uppercase tracking-wider">
                  <th className="py-2.5 px-3 w-14 text-center border-r border-[#1a3a8a]">Sr.</th>
                  <th className="py-2.5 px-3 w-44 border-r border-[#1a3a8a]">Working Location</th>
                  <th className="py-2.5 px-3 border-r border-[#1a3a8a]">Assigned Default Staff (M / F)</th>
                  <th className="py-2.5 px-3 w-28 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAF0FA] text-xs">
                {orderedLocations.map((loc, idx) => {
                  const isEditing = editingLocId === loc.id;
                  const label = CANONICAL_LOCATION_LABELS[loc.id] || loc.displayName || loc.name;
                  const assignedEmps = employeesByLocationId.get(loc.id) || [];

                  return (
                    <tr key={loc.id} className="hover:bg-[#F4F7FC] transition-colors">
                      <td className="py-2.5 px-3 text-center font-mono font-bold text-[#002671] border-r border-[#EAF0FA]">
                        {idx + 1}
                      </td>

                      {/* Location Name */}
                      <td className="py-2.5 px-3 font-bold text-[#17233D] border-r border-[#EAF0FA] whitespace-nowrap">
                        {isEditing ? (
                          <input
                            type="text"
                            value={locDraft.displayName}
                            onChange={(e) => setLocDraft((d) => ({ ...d, displayName: e.target.value }))}
                            className="w-full px-2 py-1 text-xs border border-[#002671] rounded-sm bg-white"
                          />
                        ) : (
                          <span>{label}</span>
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
                        {isEditing ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={saveEditLocation}
                              className="p-1 bg-emerald-600 text-white rounded-sm hover:bg-emerald-700"
                              title="Save Location"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingLocId(null)}
                              className="p-1 bg-slate-200 text-slate-700 rounded-sm hover:bg-slate-300"
                              title="Cancel"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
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
                              onClick={() => startEditLocation(loc)}
                              className="p-1.5 rounded-md hover:bg-[#EAF0FA] text-[#002671]"
                              title="Edit location details"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Assign Employee to Default Location Modal */}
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
    </div>
  );
};
