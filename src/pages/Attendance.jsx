import React, { useState, useMemo } from 'react';
import {
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Save,
  Lock,
  Unlock,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Check,
  X,
  RotateCcw,
  Coffee,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday } from '../utils/dateUtils';

export const Attendance = ({ setActiveTab }) => {
  const {
    selectedDate,
    setSelectedDate,
    activeEmployees,
    attendance,
    isAttendanceSaved,
    markAttendance,
    markAllAttendance,
    saveAttendance,
    unlockAttendance,
    resetAttendance,
    allocatedEmployeeIds,
    presentEmployees,
    absentEmployees,
    attendancePercentage,
  } = useWorkforce();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'present', 'absent', 'unmarked'
  const [confirmModal, setConfirmModal] = useState(null);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);

  // Present breakdown stats (Male, Female, Stable)
  const { presentMaleCount, presentFemaleCount, presentStableCount } = useMemo(() => {
    let male = 0;
    let female = 0;
    let stable = 0;
    for (const emp of presentEmployees) {
      if (emp.gender === 'M') male += 1;
      else if (emp.gender === 'F') female += 1;
      if (emp.stable) stable += 1;
    }
    return {
      presentMaleCount: male,
      presentFemaleCount: female,
      presentStableCount: stable,
    };
  }, [presentEmployees]);

  // Company-wise Total Registered Staff counts (all active employees, regardless of attendance)
  const companyCounts = useMemo(() => {
    let mbe = 0;
    let lloyds = 0;
    let thriveni = 0;
    for (const emp of activeEmployees) {
      const comp = (emp.company || 'MBE').trim().toUpperCase();
      if (comp === 'MBE') mbe += 1;
      else if (comp === 'LLOYDS') lloyds += 1;
      else if (comp === 'THRIVENI') thriveni += 1;
    }
    return { mbe, lloyds, thriveni };
  }, [activeEmployees]);

  // Preserve exact attendance sequence serial numbers
  const sequenceNumberMap = useMemo(() => {
    const map = new Map();
    activeEmployees.forEach((emp, idx) => map.set(emp.id, idx + 1));
    return map;
  }, [activeEmployees]);

  // Filtered employees list
  const filteredEmployees = useMemo(() => {
    return activeEmployees.filter((emp) => {
      const matchesSearch =
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase());

      const status = attendance[emp.id];
      let matchesFilter = true;
      if (statusFilter === 'present') matchesFilter = status === 'present';
      else if (statusFilter === 'absent') matchesFilter = status === 'absent';
      else if (statusFilter === 'unmarked') matchesFilter = !status;

      return matchesSearch && matchesFilter;
    });
  }, [activeEmployees, searchTerm, statusFilter, attendance]);

  // Handle individual toggle with safety check for already allocated employees
  const handleToggleAttendance = (empId, nextStatus) => {
    if (isAttendanceSaved) return;

    const isAllocated = allocatedEmployeeIds.has(empId);
    if (isAllocated && (nextStatus === 'absent' || nextStatus === 'rest')) {
      const emp = activeEmployees.find((e) => e.id === empId);
      const label = nextStatus === 'rest' ? 'Rest' : 'Absent';
      setConfirmModal({
        title: 'Confirm Status Change',
        confirmLabel: `Confirm Mark ${label}`,
        empId,
        empName: emp?.name || empId,
        message: `Employee ${emp?.name} (${empId}) is currently allocated to a working location. Marking them ${label} will remove them from today's allocation. Are you sure?`,
        onConfirm: () => {
          markAttendance(empId, nextStatus);
          setConfirmModal(null);
        },
      });
      return;
    }

    markAttendance(empId, nextStatus);
  };

  const handleRequestReset = () => {
    setConfirmModal({
      title: 'Reset Attendance Markings',
      confirmLabel: 'Confirm Reset',
      message: `Reset all attendance markings for ${formatDisplayDate(selectedDate)}? Employees will be restored to their unmarked state for this date. Employee records, designations, gender details, default locations, and other dates' attendance will not be affected.`,
      onConfirm: async () => {
        await resetAttendance();
        setConfirmModal(null);
      },
    });
  };

  const handleSave = async () => {
    await saveAttendance();
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 3000);
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto pb-16">
      {/* Header bar */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#002671] uppercase tracking-wider mb-1">
            <span>Workforce Management</span>
            <span>•</span>
            <span>Step 1 of Daily Workflow</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
            Attendance Register
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-0.5">
            Record employee presence for{' '}
            <strong className="text-[#17233D]">{formatDisplayDate(selectedDate)}</strong> ({getWeekday(selectedDate)})
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {isAttendanceSaved ? (
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
                <Lock className="w-3.5 h-3.5" />
                <span>Attendance Locked</span>
              </span>
              <button
                onClick={unlockAttendance}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-white text-xs font-bold text-[#002671] hover:bg-[#EAF0FA] transition-colors shadow-xs"
              >
                <Unlock className="w-3.5 h-3.5 text-[#002671]" />
                <span>Edit / Reopen</span>
              </button>
              <button
                onClick={() => setActiveTab('allocation')}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs"
              >
                <span>Proceed to Allocation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>Save Attendance</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Success Notification */}
      {saveSuccessMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-800 text-xs font-bold flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Attendance saved successfully for {formatDisplayDate(selectedDate)}. You can now allocate present employees.</span>
          </div>
          <button
            onClick={() => setActiveTab('allocation')}
            className="underline font-black hover:text-emerald-950 ml-4"
          >
            Go to Allocation →
          </button>
        </div>
      )}

      {/* Live Attendance Statistics Bar (7 Compact Boxes) */}
      <div className="bg-[#FAFBFD] px-3 py-2 rounded-lg border border-[#D8E0EF] shadow-2xs flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#002671]">
          Daily Attendance
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1.5 bg-white border border-[#D8E0EF] rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Total Staff</span>
            <span className="text-xs font-black text-[#17233D]">{activeEmployees.length}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-emerald-200 rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Present</span>
            <span className="text-xs font-black text-emerald-600">{presentEmployees.length}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-red-200 rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-700">Absent</span>
            <span className="text-xs font-black text-red-600">{absentEmployees.length}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-[#D8E0EF] rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#002671]">Rate</span>
            <span className="text-xs font-black text-[#002671]">{attendancePercentage}%</span>
          </div>
          <div className="flex items-center gap-1.5 bg-blue-50/70 border border-blue-200 rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800">Present Male</span>
            <span className="text-xs font-black text-blue-900">{presentMaleCount}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-pink-50/70 border border-pink-200 rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-pink-800">Present Female</span>
            <span className="text-xs font-black text-pink-900">{presentFemaleCount}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50/70 border border-amber-200 rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Present Stable Staff</span>
            <span className="text-xs font-black text-amber-900">{presentStableCount}</span>
          </div>
        </div>
      </div>

      {/* Company-Wise Total Registered Staff Bar */}
      <div className="bg-[#FAFBFD] px-3 py-2 rounded-lg border border-[#D8E0EF] shadow-2xs flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#002671]">
          Registered Staff by Company
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1.5 bg-white border border-[#D8E0EF] rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">MBE</span>
            <span className="text-xs font-black text-[#002671]">{companyCounts.mbe}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-[#D8E0EF] rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">LLOYDS</span>
            <span className="text-xs font-black text-[#17233D]">{companyCounts.lloyds}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-[#D8E0EF] rounded-md px-2.5 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">THRIVENI</span>
            <span className="text-xs font-black text-[#17233D]">{companyCounts.thriveni}</span>
          </div>
        </div>
      </div>

      {/* Filter and Bulk Action Toolbar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#D8E0EF] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#667085]" />
          <input
            type="text"
            placeholder="Search by Employee ID (EMP...) or Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F4F7FC] border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671] focus:bg-white text-[#17233D]"
          />
        </div>

        {/* Status Filters & Bulk Marking */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Status Tabs */}
          <div className="flex items-center bg-[#F4F7FC] p-1 rounded-lg border border-[#D8E0EF]">
            {[
              { id: 'all', label: `All (${activeEmployees.length})` },
              { id: 'present', label: `Present (${presentEmployees.length})` },
              { id: 'absent', label: `Absent (${absentEmployees.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-2.5 py-1 rounded-md font-bold transition-all ${
                  statusFilter === tab.id
                    ? 'bg-white text-[#002671] shadow-xs'
                    : 'text-[#667085] hover:text-[#17233D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Bulk Buttons (Mark All Present | Mark All Absent | Reset) */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-[#D8E0EF]">
            {!isAttendanceSaved && (
              <>
                <button
                  onClick={() => markAllAttendance('present')}
                  className="px-2.5 py-1.5 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-800 font-bold hover:bg-emerald-100 transition-colors"
                  title="Mark all active employees present"
                >
                  Mark All Present
                </button>
                <button
                  onClick={() => markAllAttendance('absent')}
                  className="px-2.5 py-1.5 rounded-md bg-red-50 border border-red-300 text-red-800 font-bold hover:bg-red-100 transition-colors"
                  title="Mark all active employees absent"
                >
                  Mark All Absent
                </button>
              </>
            )}
            <button
              type="button"
              onClick={handleRequestReset}
              className="px-2.5 py-1.5 rounded-md bg-slate-50 border border-slate-300 text-slate-700 font-bold hover:bg-slate-200 transition-colors inline-flex items-center gap-1"
              title="Reset attendance markings for this date"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Employee List Table */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFBFD] border-b border-[#D8E0EF] text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                <th className="py-3 px-3 sm:px-4 w-14 sm:w-16 text-center border-r border-[#EAF0FA]">Sr. No.</th>
                <th className="py-3 px-3 sm:px-4">Employee Full Name</th>
                <th className="py-3 px-3 sm:px-4 w-44 sm:w-52 text-right">Attendance Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAF0FA] text-xs">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="3" className="py-8 text-center text-[#667085]">
                    No employees matching search criteria
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp, idx) => {
                  const status = attendance[emp.id];
                  const isAllocated = allocatedEmployeeIds.has(emp.id);
                  const srNo = sequenceNumberMap.get(emp.id) ?? idx + 1;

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
                        status === 'present'
                          ? 'bg-emerald-50/20'
                          : status === 'absent'
                          ? 'bg-red-50/20'
                          : ''
                      }`}
                    >
                      {/* Sr. No. (Gender background) */}
                      <td className={`py-2.5 px-3 sm:px-4 text-center font-mono font-bold border-r border-[#EAF0FA] ${srNoGenderClass}`}>
                        {srNo}
                      </td>

                      {/* Name & Flags (Manager / Supervisor background + Stable star, single line) */}
                      <td className={`py-2.5 px-3 sm:px-4 whitespace-nowrap ${nameRoleClass}`}>
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#17233D] whitespace-nowrap">
                            <span>{emp.name}</span>
                            {emp.stable && (
                              <sup className="text-[#002671] font-black text-[10px] leading-none" title="Stable Employee">★</sup>
                            )}
                          </span>
                          {emp.flagged && (
                            <span
                              className="px-2 py-0.5 rounded-sm bg-amber-100 text-amber-800 text-[10px] font-bold shrink-0"
                              title={emp.flagReason}
                            >
                              Verification Flag
                            </span>
                          )}
                          {isAllocated && (
                            <span className="px-2 py-0.5 rounded-sm bg-[#EAF0FA] text-[#002671] text-[10px] font-bold shrink-0">
                              Allocated
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Toggle Buttons */}
                      <td className="py-2.5 px-3 sm:px-4 text-right whitespace-nowrap">
                        {isAttendanceSaved ? (
                          <span className="text-[11px] text-slate-400 italic">Locked (Saved)</span>
                        ) : (
                          <div className="inline-flex items-center rounded-lg border border-[#D8E0EF] bg-white p-0.5 shadow-2xs">
                            <button
                              type="button"
                              onClick={() => handleToggleAttendance(emp.id, 'present')}
                              className={`px-3 py-1 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                                status === 'present'
                                  ? 'bg-emerald-600 text-white shadow-xs'
                                  : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Present</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleAttendance(emp.id, 'absent')}
                              className={`px-3 py-1 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                                status === 'absent'
                                  ? 'bg-red-600 text-white shadow-xs'
                                  : 'text-slate-600 hover:text-red-700 hover:bg-red-50'
                              }`}
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Absent</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleAttendance(emp.id, 'rest')}
                              className={`px-3 py-1 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                                status === 'rest'
                                  ? 'bg-amber-600 text-white shadow-xs'
                                  : 'text-slate-600 hover:text-amber-700 hover:bg-amber-50'
                              }`}
                            >
                              <Coffee className="w-3.5 h-3.5" />
                              <span>Rest</span>
                            </button>
                          </div>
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

      {/* Confirmation Modal */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl border border-[#D8E0EF]">
            <div className="flex items-center gap-3 text-[#F04424] mb-3">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold text-[#17233D]">
                {confirmModal.title || 'Confirm Status Change'}
              </h3>
            </div>
            <p className="text-xs text-[#667085] leading-relaxed mb-5">
              {confirmModal.message}
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-lg border border-[#D8E0EF] text-xs font-bold text-[#667085] hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className="px-4 py-2 rounded-lg bg-[#F04424] text-xs font-bold text-white hover:bg-red-700 shadow-xs"
              >
                {confirmModal.confirmLabel || 'Confirm Mark Absent'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

