import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Plus,
  CheckCircle2,
  X,
  Lock,
  ArrowRight,
  Copy,
  GripVertical,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday, getWeekdayHindi } from '../utils/dateUtils';

// Helper to format Working Location labels exactly as in Daily Register
const getRegisterLocationLabel = (loc) => {
  switch (loc.id) {
    case 'loc-01':
      return 'Jr Canteen';
    case 'loc-02':
      return 'WM Canteen';
    case 'loc-03':
      return 'Gym+MC+WO';
    case 'loc-04':
      return 'Jr Block A';
    case 'loc-05':
      return 'B,C,D';
    case 'loc-06':
      return '5,6,7';
    case 'loc-07':
      return '8,9,10';
    case 'loc-08':
      return 'WM Block';
    case 'loc-09':
      return 'AM Block';
    case 'loc-10':
      return 'Ladies Block';
    case 'loc-11':
      return 'Sr Canteen';
    case 'loc-12':
      return 'Sr B 1, 2';
    case 'loc-13':
      return '3, 4';
    case 'loc-14':
      return '5, 6';
    case 'loc-15':
      return '7, 8';
    case 'loc-16':
      return '9, 11, 14';
    case 'loc-17':
      return 'Director';
    case 'loc-18':
      return 'Laundry';
    case 'loc-19':
      return 'Water Supply';
    case 'loc-20':
      return 'Garden';
    case 'loc-21':
      return 'General T & B';
    case 'loc-22':
      return 'Outside Work';
    default:
      return loc.displayName || loc.name;
  }
};

export const Allocation = ({ setActiveTab }) => {
  const {
    selectedDate,
    locations,
    allocations,
    unassignedEmployees,
    deployablePresentEmployees,
    isAttendanceSaved,
    allocateEmployee,
    deallocateEmployee,
    copyPreviousDayAllocation,
    autoAllocateDefaults,
    employeeMap,
  } = useWorkforce();

  const [searchEmployeeTerm, setSearchEmployeeTerm] = useState('');
  const [selectedEmpForAssignment, setSelectedEmpForAssignment] = useState(null);
  const [quickAddModal, setQuickAddModal] = useState(null); // { locationId, column: 'col1' | 'col2' }
  const [copyStatusMsg, setCopyStatusMsg] = useState(null);

  // Drag and drop visual feedback states
  const [dragOverCell, setDragOverCell] = useState(null); // { locId, col }
  const [dragOverAvailable, setDragOverAvailable] = useState(false);
  const [isDraggingEmpId, setIsDraggingEmpId] = useState(null);

  // Filter available unassigned employees
  const filteredAvailable = useMemo(() => {
    return unassignedEmployees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(searchEmployeeTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchEmployeeTerm.toLowerCase())
    );
  }, [unassignedEmployees, searchEmployeeTerm]);

  // Drag handlers
  const handleDragStart = (e, empId) => {
    setIsDraggingEmpId(empId);
    e.dataTransfer.setData('text/plain', empId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setIsDraggingEmpId(null);
    setDragOverCell(null);
    setDragOverAvailable(false);
  };

  const handleDragOverCell = (e, locId, col) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverCell?.locId !== locId || dragOverCell?.col !== col) {
      setDragOverCell({ locId, col });
    }
  };

  const handleDragLeaveCell = (e, locId, col) => {
    if (dragOverCell?.locId === locId && dragOverCell?.col === col) {
      setDragOverCell(null);
    }
  };

  const handleDropCell = async (e, locationId, column) => {
    e.preventDefault();
    setDragOverCell(null);
    setIsDraggingEmpId(null);
    const empId = e.dataTransfer.getData('text/plain');
    if (empId) {
      const res = await allocateEmployee(empId, locationId, column);
      if (res && !res.ok && res.reason) {
        setCopyStatusMsg({ type: 'error', text: res.reason });
        setTimeout(() => setCopyStatusMsg(null), 3500);
      }
    }
  };

  // Dropping an employee back into the Available Staff list unallocates them
  const handleDragOverAvailableList = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!dragOverAvailable) setDragOverAvailable(true);
  };

  const handleDragLeaveAvailableList = () => {
    setDragOverAvailable(false);
  };

  const handleDropAvailableList = (e) => {
    e.preventDefault();
    setDragOverAvailable(false);
    setIsDraggingEmpId(null);
    const empId = e.dataTransfer.getData('text/plain');
    if (empId) {
      deallocateEmployee(empId);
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
    <div className="space-y-4 max-w-7xl mx-auto pb-20">
      {/* Top Header & Actions */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-3.5 sm:p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-[#002671] uppercase tracking-wider mb-0.5">
            <span>Workforce Management</span>
            <span>•</span>
            <span>Interactive Allocation Register</span>
          </div>
          <h1 className="text-lg sm:text-xl font-black text-[#17233D] tracking-tight">
            Location Workforce Allocation
          </h1>
          <p className="text-xs text-[#667085]">
            Operating date:{' '}
            <strong className="text-[#17233D]">{formatDisplayDate(selectedDate)}</strong> ({getWeekday(selectedDate)})
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={async () => {
              await autoAllocateDefaults();
              setCopyStatusMsg({ type: 'success', text: 'Automatically placed present staff into their default working locations!' });
              setTimeout(() => setCopyStatusMsg(null), 3500);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-[#EAF0FA] text-xs font-bold text-[#002671] hover:bg-blue-100 transition-colors shadow-2xs"
            title="Auto-assign present staff by their saved default working location"
          >
            <Users className="w-3.5 h-3.5 text-[#002671]" />
            <span>Auto-Allocate Defaults</span>
          </button>
          <button
            onClick={handleCopyPrevDay}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-white text-xs font-bold text-[#002671] hover:bg-[#EAF0FA] transition-colors shadow-2xs"
            title="Copy previous day allocation for currently present employees"
          >
            <Copy className="w-3.5 h-3.5 text-[#002671]" />
            <span>Copy Previous Day</span>
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs"
          >
            <span>View Final Register</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {copyStatusMsg && (
        <div
          className={`p-2.5 rounded-lg text-xs font-bold ${
            copyStatusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
              : 'bg-red-50 text-red-800 border border-red-300'
          }`}
        >
          {copyStatusMsg.text}
        </div>
      )}

      {/* Main 2-Panel Layout: Available Staff (Left) & Register Page (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* =========================================================================
            LEFT PANEL: AVAILABLE PRESENT STAFF (PRESERVED EXACTLY AS DISPLAYED)
            ========================================================================= */}
        <div className="lg:col-span-4 space-y-3">
          <div
            onDragOver={handleDragOverAvailableList}
            onDragLeave={handleDragLeaveAvailableList}
            onDrop={handleDropAvailableList}
            className={`bg-white rounded-xl border transition-all shadow-xs overflow-hidden sticky top-20 ${
              dragOverAvailable
                ? 'border-[#002671] ring-2 ring-blue-300 bg-blue-50/20'
                : 'border-[#D8E0EF]'
            }`}
          >
            {/* Panel Title */}
            <div className="p-3.5 bg-[#FAFBFD] border-b border-[#D8E0EF] flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#002671]">
                  Available Present Staff
                </h3>
                <span className="text-[11px] text-[#667085]">
                  {unassignedEmployees.length} unassigned of {deployablePresentEmployees.length} deployable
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
                filteredAvailable.map((emp) => {
                  const isCurrentDrag = isDraggingEmpId === emp.id;
                  return (
                    <div
                      key={emp.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, emp.id)}
                      onDragEnd={handleDragEnd}
                      onClick={() => setSelectedEmpForAssignment(emp)}
                      className={`p-2 rounded-lg border bg-[#F4F7FC] hover:bg-white hover:border-[#002671] cursor-grab active:cursor-grabbing transition-all flex items-center justify-between group shadow-2xs ${
                        isCurrentDrag
                          ? 'opacity-40 border-dashed border-[#002671]'
                          : 'border-[#D8E0EF]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-3 h-3 text-slate-400 group-hover:text-[#002671]" />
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
                  );
                })
              )}
            </div>

            <div className="p-2 bg-[#F4F7FC] border-t border-[#D8E0EF] text-[10px] text-[#667085] text-center">
              💡 Drag to Register row or tap "Assign"
            </div>
          </div>
        </div>

        {/* =========================================================================
            RIGHT PANEL: REGISTER PAGE LAYOUT (INTERACTIVE REGISTER)
            ========================================================================= */}
        <div className="lg:col-span-8 space-y-3">
          <div className="bg-white rounded-xl border border-[#374151] p-4 sm:p-5 shadow-xs overflow-hidden">
            {/* Minimal Date & Day Register Header */}
            <div className="border-b-2 border-slate-800 pb-2 mb-3 flex items-baseline justify-between">
              <div className="flex items-baseline gap-2.5">
                <span className="text-base sm:text-lg font-bold font-mono tracking-wider text-slate-900">
                  {formatDisplayDate(selectedDate)}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#002671]">
                  {getWeekday(selectedDate)}
                </span>
                <span className="text-[11px] font-medium text-slate-600">
                  {getWeekdayHindi(selectedDate)}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#002671]">
                  MAA BAMLESHWARI ENTERPRISES
                </span>
              </div>
            </div>

            {/* Instruction banner for drag and drop */}
            <div className="mb-3 px-3 py-1.5 bg-[#EAF0FA] border border-[#D8E0EF] rounded-md text-[11px] text-[#002671] flex items-center justify-between">
              <span>
                👉 <strong>Drag & Drop staff</strong> into any working location (<strong>Male → Column 1</strong>, <strong>Female → Column 2</strong>).
              </span>
            </div>

            {/* The Register Table */}
            <div className="overflow-x-auto">
              <table className="register-table w-full">
                <thead>
                  <tr>
                    <th
                      className="register-header-cell text-left whitespace-nowrap bg-slate-100"
                      style={{ width: '24%' }}
                    >
                      Working Location
                    </th>
                    <th
                      className="register-header-cell text-left bg-blue-50/70 text-[#002671]"
                      style={{ width: '40%' }}
                    >
                      Column 1 – Male
                    </th>
                    <th
                      className="register-header-cell text-left bg-pink-50/70 text-pink-900"
                      style={{ width: '36%' }}
                    >
                      Column 2 – Female
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {locations.map((loc) => {
                    const assignment = allocations[loc.id] || { col1: [], col2: [] };
                    const col1List = assignment.col1 || [];
                    const col2List = assignment.col2 || [];
                    const totalAssigned = col1List.length + col2List.length;

                    const locationLabel = getRegisterLocationLabel(loc);

                    const isOverCol1 = dragOverCell?.locId === loc.id && dragOverCell?.col === 'col1';
                    const isOverCol2 = dragOverCell?.locId === loc.id && dragOverCell?.col === 'col2';

                    return (
                      <tr key={loc.id} className="register-row group/row">
                        {/* COLUMN 1: WORKING LOCATION (Single line label) */}
                        <td className="font-semibold text-slate-900 border border-slate-700 bg-slate-50/70 align-middle text-[11px] sm:text-xs whitespace-nowrap py-1.5 px-2.5">
                          <div className="flex items-center justify-between gap-1">
                            <span>{locationLabel}</span>
                            {totalAssigned > 0 && (
                              <span className="text-[10px] font-bold text-[#002671] bg-white border border-[#D8E0EF] px-1 rounded-xs">
                                {totalAssigned}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* COLUMN 2: BLANK HEADING COLUMN (Group 1 Droppable Target) */}
                        <td
                          onDragOver={(e) => handleDragOverCell(e, loc.id, 'col1')}
                          onDragLeave={(e) => handleDragLeaveCell(e, loc.id, 'col1')}
                          onDrop={(e) => handleDropCell(e, loc.id, 'col1')}
                          className={`border border-slate-700 align-top text-[11px] sm:text-xs leading-tight py-1.5 px-2 transition-all min-h-[38px] ${
                            isOverCol1
                              ? 'bg-blue-100/80 ring-2 ring-inset ring-[#002671]'
                              : 'bg-white hover:bg-slate-50/80'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-1.5 min-h-[22px]">
                            {col1List.length === 0 ? (
                              <div className="flex items-center justify-between w-full">
                                <span className="text-slate-300 text-[10px] italic select-none">
                                  {isOverCol1 ? 'Release to drop staff here' : '—'}
                                </span>
                                <button
                                  onClick={() => setQuickAddModal({ locationId: loc.id, column: 'col1' })}
                                  className="opacity-0 group-hover/row:opacity-100 text-[10px] text-[#002671] hover:underline flex items-center gap-0.5 bg-[#EAF0FA] px-1.5 py-0.5 rounded-xs"
                                  title="Add staff to Column 1"
                                >
                                  <Plus className="w-2.5 h-2.5" />
                                  <span>Add</span>
                                </button>
                              </div>
                            ) : (
                              <>
                                {col1List.map((empId) => {
                                  const emp = employeeMap.get(empId);
                                  if (!emp) return null;
                                  const isBeingDragged = isDraggingEmpId === empId;

                                  return (
                                    <div
                                      key={empId}
                                      draggable
                                      onDragStart={(e) => handleDragStart(e, empId)}
                                      onDragEnd={handleDragEnd}
                                      className={`inline-flex items-center gap-1 bg-white border border-slate-300 rounded-sm px-1.5 py-0.5 text-[11px] font-medium text-slate-800 shadow-2xs hover:border-[#002671] cursor-grab active:cursor-grabbing transition-all whitespace-nowrap ${
                                        isBeingDragged ? 'opacity-40 border-dashed border-[#002671]' : ''
                                      }`}
                                      title="Drag to reassign to another row or column"
                                    >
                                      <span>{emp.name}</span>

                                      {/* Remove back to available */}
                                      <button
                                        onClick={() => deallocateEmployee(empId)}
                                        className="text-slate-400 hover:text-[#F04424] p-0.5 rounded-xs"
                                        title="Remove staff back to available"
                                      >
                                        <X className="w-2.5 h-2.5" />
                                      </button>
                                    </div>
                                  );
                                })}

                                <button
                                  onClick={() => setQuickAddModal({ locationId: loc.id, column: 'col1' })}
                                  className="opacity-0 group-hover/row:opacity-100 text-[10px] text-[#002671] hover:underline p-0.5 rounded-xs ml-auto"
                                  title="Add staff to this column"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>

                        {/* COLUMN 3: BLANK HEADING COLUMN (Group 2 Droppable Target) */}
                        <td
                          onDragOver={(e) => handleDragOverCell(e, loc.id, 'col2')}
                          onDragLeave={(e) => handleDragLeaveCell(e, loc.id, 'col2')}
                          onDrop={(e) => handleDropCell(e, loc.id, 'col2')}
                          className={`border border-slate-700 align-top text-[11px] sm:text-xs leading-tight py-1.5 px-2 transition-all min-h-[38px] ${
                            isOverCol2
                              ? 'bg-blue-100/80 ring-2 ring-inset ring-[#002671]'
                              : 'bg-slate-50/40 hover:bg-slate-50/90'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-1.5 min-h-[22px]">
                            {col2List.length === 0 ? (
                              <div className="flex items-center justify-between w-full">
                                <span className="text-slate-300 text-[10px] italic select-none">
                                  {isOverCol2 ? 'Release to drop staff here' : '—'}
                                </span>
                                <button
                                  onClick={() => setQuickAddModal({ locationId: loc.id, column: 'col2' })}
                                  className="opacity-0 group-hover/row:opacity-100 text-[10px] text-[#002671] hover:underline flex items-center gap-0.5 bg-[#EAF0FA] px-1.5 py-0.5 rounded-xs"
                                  title="Add staff to Column 2"
                                >
                                  <Plus className="w-2.5 h-2.5" />
                                  <span>Add</span>
                                </button>
                              </div>
                            ) : (
                              <>
                                {col2List.map((empId) => {
                                  const emp = employeeMap.get(empId);
                                  if (!emp) return null;
                                  const isBeingDragged = isDraggingEmpId === empId;

                                  return (
                                    <div
                                      key={empId}
                                      draggable
                                      onDragStart={(e) => handleDragStart(e, empId)}
                                      onDragEnd={handleDragEnd}
                                      className={`inline-flex items-center gap-1 bg-white border border-slate-300 rounded-sm px-1.5 py-0.5 text-[11px] font-medium text-slate-800 shadow-2xs hover:border-[#002671] cursor-grab active:cursor-grabbing transition-all whitespace-nowrap ${
                                        isBeingDragged ? 'opacity-40 border-dashed border-[#002671]' : ''
                                      }`}
                                      title="Drag to reassign to another row or column"
                                    >
                                      <span>{emp.name}</span>

                                      {/* Remove back to available */}
                                      <button
                                        onClick={() => deallocateEmployee(empId)}
                                        className="text-slate-400 hover:text-[#F04424] p-0.5 rounded-xs"
                                        title="Remove staff back to available"
                                      >
                                        <X className="w-2.5 h-2.5" />
                                      </button>
                                    </div>
                                  );
                                })}

                                <button
                                  onClick={() => setQuickAddModal({ locationId: loc.id, column: 'col2' })}
                                  className="opacity-0 group-hover/row:opacity-100 text-[10px] text-[#002671] hover:underline p-0.5 rounded-xs ml-auto"
                                  title="Add staff to this column"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Register Footer */}
            <div className="mt-3 pt-2 border-t border-slate-300 flex items-center justify-between text-[10px] text-slate-500">
              <span>Verified & Prepared By: <strong>Maa Bamleshwari Enterprises</strong></span>
              <span>All changes auto-saved to database</span>
            </div>
          </div>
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
                    <span className="font-bold text-[#17233D]">{getRegisterLocationLabel(loc)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {selectedEmpForAssignment.gender !== 'F' ? (
                      <button
                        onClick={() => {
                          allocateEmployee(selectedEmpForAssignment.id, loc.id, 'col1');
                          setSelectedEmpForAssignment(null);
                        }}
                        className="px-2.5 py-1 bg-[#002671] text-white font-bold rounded-sm text-[11px] hover:bg-blue-900"
                      >
                        Assign (Male)
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          allocateEmployee(selectedEmpForAssignment.id, loc.id, 'col2');
                          setSelectedEmpForAssignment(null);
                        }}
                        className="px-2.5 py-1 bg-pink-700 text-white font-bold rounded-sm text-[11px] hover:bg-pink-800"
                      >
                        Assign (Female)
                      </button>
                    )}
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
                  {getRegisterLocationLabel(locations.find((l) => l.id === quickAddModal.locationId) || { name: '' })} —{' '}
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
              {(() => {
                const matchingGenderStaff = unassignedEmployees.filter((emp) =>
                  quickAddModal.column === 'col2' ? emp.gender === 'F' : emp.gender !== 'F'
                );
                if (matchingGenderStaff.length === 0) {
                  return (
                    <div className="text-center py-6 text-slate-500">
                      No unassigned {quickAddModal.column === 'col2' ? 'female' : 'male'} staff available
                    </div>
                  );
                }
                return matchingGenderStaff.map((emp) => (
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
                ));
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
