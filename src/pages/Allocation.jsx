import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Plus,
  Trash2,
  ArrowRightLeft,
  CheckCircle2,
  AlertTriangle,
  Building2,
  ChevronDown,
  ChevronUp,
  X,
  Lock,
  ArrowRight,
  Sparkles,
  Layers,
  Copy,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday } from '../utils/dateUtils';

export const Allocation = ({ setActiveTab }) => {
  const {
    selectedDate,
    locations,
    locationGroups,
    allocations,
    unassignedEmployees,
    presentEmployees,
    isAttendanceSaved,
    allocateEmployee,
    moveEmployeeColumn,
    deallocateEmployee,
    copyPreviousDayAllocation,
    employeeMap,
  } = useWorkforce();

  const [searchEmployeeTerm, setSearchEmployeeTerm] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [selectedEmpForAssignment, setSelectedEmpForAssignment] = useState(null);
  const [quickAddModal, setQuickAddModal] = useState(null); // { locationId, column: 'col1' | 'col2' }
  const [copyStatusMsg, setCopyStatusMsg] = useState(null);

  // Group locations by their respective 7 categories
  const groupedLocations = useMemo(() => {
    const groups = {};
    locationGroups.forEach((grp) => {
      groups[grp.id] = {
        group: grp,
        locations: locations.filter((loc) => loc.groupId === grp.id),
      };
    });
    return groups;
  }, [locations, locationGroups]);

  // Filter available unassigned employees
  const filteredAvailable = useMemo(() => {
    return unassignedEmployees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(searchEmployeeTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchEmployeeTerm.toLowerCase())
    );
  }, [unassignedEmployees, searchEmployeeTerm]);

  // Toggle group collapse
  const toggleGroup = (groupId) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  // Drag and drop handlers using HTML5 native drag (lightweight, zero bundle lag, highly responsive)
  const handleDragStart = (e, empId) => {
    e.dataTransfer.setData('text/plain', empId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, locationId, column) => {
    e.preventDefault();
    const empId = e.dataTransfer.getData('text/plain');
    if (empId) {
      allocateEmployee(empId, locationId, column);
    }
  };

  const handleCopyPrevDay = async () => {
    try {
      await copyPreviousDayAllocation();
      setCopyStatusMsg({ type: 'success', text: 'Copied allocations from previous day for present staff!' });
    } catch (err) {
      setCopyStatusMsg({ type: 'error', text: err.message || 'Failed to copy previous day' });
    }
    setTimeout(() => setCopyStatusMsg(null), 4000);
  };

  // If attendance is not saved yet, prompt user
  if (!isAttendanceSaved) {
    return (
      <div className="max-w-2xl mx-auto my-12 bg-white rounded-xl border border-[#D8E0EF] p-8 text-center shadow-sm space-y-4">
        <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-[#17233D]">
          Attendance Mandatory Before Allocation
        </h2>
        <p className="text-xs text-[#667085] leading-relaxed max-w-md mx-auto">
          Only confirmed present employees can be deployed to working locations. Please mark and save attendance for{' '}
          <strong>{formatDisplayDate(selectedDate)}</strong> first.
        </p>
        <button
          onClick={() => setActiveTab('attendance')}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#002671] text-white text-xs font-bold rounded-lg hover:bg-blue-900 shadow-xs"
        >
          <span>Go to Attendance Register</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-7xl mx-auto pb-20">
      {/* Top Controls Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#002671] uppercase tracking-wider mb-1">
            <span>Workforce Management</span>
            <span>•</span>
            <span>Step 2: 2-Column Allocation</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
            Location Workforce Allocation
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-0.5">
            Operating date:{' '}
            <strong className="text-[#17233D]">{formatDisplayDate(selectedDate)}</strong> ({getWeekday(selectedDate)})
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyPrevDay}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8E0EF] bg-white text-xs font-bold text-[#002671] hover:bg-[#EAF0FA] transition-colors shadow-xs"
            title="Copy previous day allocation for currently present employees"
          >
            <Copy className="w-3.5 h-3.5 text-[#002671]" />
            <span>Copy Previous Day</span>
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs"
          >
            <span>Preview Daily Register</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {copyStatusMsg && (
        <div
          className={`p-3 rounded-lg text-xs font-bold ${
            copyStatusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
              : 'bg-red-50 text-red-800 border border-red-300'
          }`}
        >
          {copyStatusMsg.text}
        </div>
      )}

      {/* Main 2-Panel Layout: Available Employees (Left) & Locations (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT PANEL: AVAILABLE PRESENT EMPLOYEES (Sticky on Desktop) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden sticky top-20">
            {/* Panel Title */}
            <div className="p-3.5 bg-[#FAFBFD] border-b border-[#D8E0EF] flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#002671]">
                  Available Present Staff
                </h3>
                <span className="text-[11px] text-[#667085]">
                  {unassignedEmployees.length} unassigned of {presentEmployees.length} present
                </span>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-black ${
                  unassignedEmployees.length > 0
                    ? 'bg-[#F04424] text-white'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {unassignedEmployees.length}
              </span>
            </div>

            {/* Search Box */}
            <div className="p-2.5 border-b border-[#D8E0EF] bg-white">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#667085]" />
                <input
                  type="text"
                  placeholder="Filter available..."
                  value={searchEmployeeTerm}
                  onChange={(e) => setSearchEmployeeTerm(e.target.value)}
                  className="w-full pl-8 pr-2 py-1 text-xs bg-[#F4F7FC] border border-[#D8E0EF] rounded-md focus:outline-hidden focus:bg-white text-[#17233D]"
                />
              </div>
            </div>

            {/* Available Employee List */}
            <div className="p-2 space-y-1.5 max-h-[calc(100vh-280px)] overflow-y-auto">
              {filteredAvailable.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#667085]">
                  {unassignedEmployees.length === 0 ? (
                    <div className="space-y-1">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                      <p className="font-bold text-[#17233D]">All Staff Assigned</p>
                      <p className="text-[11px] text-[#667085]">No unassigned present employees</p>
                    </div>
                  ) : (
                    'No staff matching filter'
                  )}
                </div>
              ) : (
                filteredAvailable.map((emp) => (
                  <div
                    key={emp.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, emp.id)}
                    onClick={() => setSelectedEmpForAssignment(emp)}
                    className="p-2 rounded-lg border border-[#D8E0EF] bg-[#F4F7FC] hover:bg-white hover:border-[#002671] cursor-grab active:cursor-grabbing transition-all flex items-center justify-between group shadow-2xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#002671] bg-[#EAF0FA] px-1.5 py-0.5 rounded-xs">
                        {emp.id}
                      </span>
                      <span className="text-xs font-semibold text-[#17233D] group-hover:text-[#002671]">
                        {emp.name}
                      </span>
                    </div>

                    {/* Mobile Tap-to-assign prompt */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedEmpForAssignment(emp);
                      }}
                      className="text-[10px] font-bold text-[#002671] hover:underline bg-white px-2 py-0.5 rounded-sm border border-[#D8E0EF]"
                    >
                      Assign
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-2 bg-[#F4F7FC] border-t border-[#D8E0EF] text-[10px] text-[#667085] text-center">
              💡 Drag to location column or tap "Assign"
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: 22 WORKING LOCATIONS WITH TWO COLUMNS */}
        <div className="lg:col-span-8 space-y-5">
          {Object.entries(groupedLocations).map(([groupId, { group, locations: locList }]) => {
            const isCollapsed = collapsedGroups[groupId];
            const groupStaffCount = locList.reduce((sum, loc) => {
              const a = allocations[loc.id] || { col1: [], col2: [] };
              return sum + (a.col1 || []).length + (a.col2 || []).length;
            }, 0);

            return (
              <div
                key={groupId}
                className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden"
              >
                {/* Group Header Banner */}
                <button
                  type="button"
                  onClick={() => toggleGroup(groupId)}
                  className="w-full px-4 py-3 bg-[#FAFBFD] border-b border-[#D8E0EF] flex items-center justify-between text-left hover:bg-[#F0F4FC] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-[#002671]" />
                    <div>
                      <h3 className="font-black text-xs uppercase tracking-wider text-[#002671]">
                        {group.name}
                      </h3>
                      <span className="text-[11px] text-[#667085]">
                        {locList.length} Location{locList.length > 1 ? 's' : ''} • {groupStaffCount} Assigned
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-[#EAF0FA] text-[#002671] px-2 py-0.5 rounded-full">
                      {groupStaffCount}
                    </span>
                    {isCollapsed ? (
                      <ChevronDown className="w-4 h-4 text-[#667085]" />
                    ) : (
                      <ChevronUp className="w-4 h-4 text-[#667085]" />
                    )}
                  </div>
                </button>

                {/* Locations in this Group */}
                {!isCollapsed && (
                  <div className="divide-y divide-[#EAF0FA]">
                    {locList.map((loc) => {
                      const assignment = allocations[loc.id] || { col1: [], col2: [] };
                      const col1List = assignment.col1 || [];
                      const col2List = assignment.col2 || [];
                      const totalAssigned = col1List.length + col2List.length;

                      return (
                        <div key={loc.id} className="p-3 sm:p-4 hover:bg-[#FCFDFF] transition-colors">
                          {/* Location Header */}
                          <div className="flex items-center justify-between mb-2.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-[#17233D]">
                                {loc.name}
                              </span>
                              {loc.capacity && (
                                <span className="text-[10px] text-[#667085] bg-slate-100 px-1.5 py-0.5 rounded-sm">
                                  Cap: {loc.capacity}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] font-bold text-[#002671] bg-[#EAF0FA] px-2 py-0.5 rounded-full">
                              Total: {totalAssigned} staff
                            </span>
                          </div>

                          {/* EXACT TWO EMPLOYEE COLUMNS PER LOCATION */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* COLUMN 1 */}
                            <div
                              onDragOver={handleDragOver}
                              onDrop={(e) => handleDrop(e, loc.id, 'col1')}
                              className="rounded-lg border border-[#D8E0EF] bg-[#F8FAFC] p-2.5 flex flex-col justify-between min-h-[90px] hover:border-[#002671]/60 transition-colors"
                            >
                              <div>
                                <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-200">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#002671]">
                                    Column 1 ({col1List.length})
                                  </span>
                                  <button
                                    onClick={() => setQuickAddModal({ locationId: loc.id, column: 'col1' })}
                                    className="text-[10px] font-bold text-[#002671] hover:underline flex items-center gap-0.5"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Add</span>
                                  </button>
                                </div>

                                {/* Names in Column 1 */}
                                <div className="flex flex-wrap gap-1.5">
                                  {col1List.length === 0 ? (
                                    <span className="text-[11px] text-slate-400 italic">
                                      Drop employee here
                                    </span>
                                  ) : (
                                    col1List.map((empId) => {
                                      const emp = employeeMap.get(empId);
                                      if (!emp) return null;
                                      return (
                                        <div
                                          key={empId}
                                          className="inline-flex items-center gap-1 bg-white border border-[#D8E0EF] text-[#17233D] text-[11px] font-medium px-2 py-0.5 rounded-md shadow-2xs group"
                                        >
                                          <span>{emp.name}</span>
                                          {/* Move to Col 2 */}
                                          <button
                                            onClick={() => moveEmployeeColumn(empId, loc.id, 'col2')}
                                            className="text-slate-400 hover:text-[#002671] p-0.5"
                                            title="Move to Column 2"
                                          >
                                            <ArrowRightLeft className="w-2.5 h-2.5" />
                                          </button>
                                          {/* Remove */}
                                          <button
                                            onClick={() => deallocateEmployee(empId)}
                                            className="text-slate-400 hover:text-[#F04424] p-0.5"
                                            title="Remove back to available"
                                          >
                                            <X className="w-2.5 h-2.5" />
                                          </button>
                                        </div>
                                      );
                                    })
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* COLUMN 2 */}
                            <div
                              onDragOver={handleDragOver}
                              onDrop={(e) => handleDrop(e, loc.id, 'col2')}
                              className="rounded-lg border border-[#D8E0EF] bg-[#F8FAFC] p-2.5 flex flex-col justify-between min-h-[90px] hover:border-[#F04424]/60 transition-colors"
                            >
                              <div>
                                <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-200">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F04424]">
                                    Column 2 ({col2List.length})
                                  </span>
                                  <button
                                    onClick={() => setQuickAddModal({ locationId: loc.id, column: 'col2' })}
                                    className="text-[10px] font-bold text-[#F04424] hover:underline flex items-center gap-0.5"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Add</span>
                                  </button>
                                </div>

                                {/* Names in Column 2 */}
                                <div className="flex flex-wrap gap-1.5">
                                  {col2List.length === 0 ? (
                                    <span className="text-[11px] text-slate-400 italic">
                                      Drop employee here
                                    </span>
                                  ) : (
                                    col2List.map((empId) => {
                                      const emp = employeeMap.get(empId);
                                      if (!emp) return null;
                                      return (
                                        <div
                                          key={empId}
                                          className="inline-flex items-center gap-1 bg-white border border-[#D8E0EF] text-[#17233D] text-[11px] font-medium px-2 py-0.5 rounded-md shadow-2xs group"
                                        >
                                          <span>{emp.name}</span>
                                          {/* Move to Col 1 */}
                                          <button
                                            onClick={() => moveEmployeeColumn(empId, loc.id, 'col1')}
                                            className="text-slate-400 hover:text-[#002671] p-0.5"
                                            title="Move to Column 1"
                                          >
                                            <ArrowRightLeft className="w-2.5 h-2.5" />
                                          </button>
                                          {/* Remove */}
                                          <button
                                            onClick={() => deallocateEmployee(empId)}
                                            className="text-slate-400 hover:text-[#F04424] p-0.5"
                                            title="Remove back to available"
                                          >
                                            <X className="w-2.5 h-2.5" />
                                          </button>
                                        </div>
                                      );
                                    })
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* MODAL 1: Tap-to-assign for Mobile (Assigning Selected Employee) */}
      {selectedEmpForAssignment && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-[#D8E0EF]">
            <div className="p-4 bg-[#002671] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-200">
                  Select Working Location
                </span>
                <h3 className="text-sm font-bold">
                  Assign: {selectedEmpForAssignment.name} ({selectedEmpForAssignment.id})
                </h3>
              </div>
              <button
                onClick={() => setSelectedEmpForAssignment(null)}
                className="p-1 rounded-sm text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 overflow-y-auto divide-y divide-slate-100 text-xs">
              {locations.map((loc) => (
                <div key={loc.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-[#667085] uppercase font-bold block">
                      {loc.groupName}
                    </span>
                    <span className="font-bold text-[#17233D]">{loc.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        allocateEmployee(selectedEmpForAssignment.id, loc.id, 'col1');
                        setSelectedEmpForAssignment(null);
                      }}
                      className="px-2.5 py-1 bg-[#002671] text-white font-bold rounded-sm text-[11px] hover:bg-blue-900"
                    >
                      Col 1
                    </button>
                    <button
                      onClick={() => {
                        allocateEmployee(selectedEmpForAssignment.id, loc.id, 'col2');
                        setSelectedEmpForAssignment(null);
                      }}
                      className="px-2.5 py-1 bg-[#F04424] text-white font-bold rounded-sm text-[11px] hover:bg-red-700"
                    >
                      Col 2
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Quick Add Modal from Location Column */}
      {quickAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-[#D8E0EF]">
            <div className="p-4 bg-[#002671] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-200">
                  Select Staff to Add
                </span>
                <h3 className="text-sm font-bold">
                  {locations.find((l) => l.id === quickAddModal.locationId)?.name} —{' '}
                  {quickAddModal.column === 'col1' ? 'Column 1' : 'Column 2'}
                </h3>
              </div>
              <button
                onClick={() => setQuickAddModal(null)}
                className="p-1 rounded-sm text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 overflow-y-auto divide-y divide-slate-100 text-xs">
              {unassignedEmployees.length === 0 ? (
                <div className="text-center py-6 text-slate-500">
                  No unassigned present staff available
                </div>
              ) : (
                unassignedEmployees.map((emp) => (
                  <button
                    key={emp.id}
                    onClick={() => {
                      allocateEmployee(emp.id, quickAddModal.locationId, quickAddModal.column);
                      setQuickAddModal(null);
                    }}
                    className="w-full text-left py-2 px-1 hover:bg-[#F4F7FC] rounded-sm flex items-center justify-between"
                  >
                    <div>
                      <span className="font-mono text-[10px] text-[#002671] mr-2">
                        {emp.id}
                      </span>
                      <span className="font-semibold text-[#17233D]">{emp.name}</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#002671]">+ Add</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

