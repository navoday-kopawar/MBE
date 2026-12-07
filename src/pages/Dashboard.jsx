import React, { useMemo } from 'react';
import {
  Users,
  UserCheck,
  UserX,
  Coffee,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday, getWeekdayHindi } from '../utils/dateUtils';

export const Dashboard = () => {
  const {
    selectedDate,
    activeEmployees,
    presentEmployees,
    absentEmployees,
    attendance,
    isAttendanceSaved,
    attendancePercentage,
  } = useWorkforce();

  const totalActive = activeEmployees.length;

  const { maleCount, femaleCount, stableCount, companyCounts } = useMemo(() => {
    let male = 0;
    let female = 0;
    let stable = 0;
    let mbe = 0;
    let lloyds = 0;
    let thriveni = 0;
    for (const emp of activeEmployees) {
      if (emp.gender === 'M') male += 1;
      else if (emp.gender === 'F') female += 1;
      if (emp.stable) stable += 1;
      const comp = (emp.company || 'MBE').trim().toUpperCase();
      if (comp === 'MBE') mbe += 1;
      else if (comp === 'LLOYDS') lloyds += 1;
      else if (comp === 'THRIVENI') thriveni += 1;
    }
    return {
      maleCount: male,
      femaleCount: female,
      stableCount: stable,
      companyCounts: { mbe, lloyds, thriveni },
    };
  }, [activeEmployees]);

  // Calculate Rest count:
  // 1. Explicitly marked 'rest' in attendance, or
  // 2. Remaining staff when attendance has been recorded (Total - Present - Absent)
  const restCount = useMemo(() => {
    const explicitRest = activeEmployees.filter((e) => attendance[e.id] === 'rest').length;
    if (explicitRest > 0) return explicitRest;
    if (isAttendanceSaved || presentEmployees.length > 0 || absentEmployees.length > 0) {
      return Math.max(0, totalActive - presentEmployees.length - absentEmployees.length);
    }
    return 0;
  }, [activeEmployees, attendance, isAttendanceSaved, totalActive, presentEmployees.length, absentEmployees.length]);

  // Per-employee rest flag: not present, not absent → on rest
  const getEmployeeRest = (empId) => {
    const status = attendance[empId];
    if (status === 'present' || status === 'absent') return '—';
    // If attendance saved and not marked, they are on rest
    if (isAttendanceSaved || presentEmployees.length > 0 || absentEmployees.length > 0) return 'Rest';
    return '—';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Banner / Corporate Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-[#002671] uppercase tracking-wider mb-0.5">
            <span>Workforce Management Dashboard</span>
            <span>•</span>
            <span>MAA BAMLESHWARI ENTERPRISES</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
            Daily Workforce Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-0.5">
            Operating date:{' '}
            <strong className="text-[#17233D]">{formatDisplayDate(selectedDate)}</strong> ({getWeekday(selectedDate)},{' '}
            {getWeekdayHindi(selectedDate)})
          </p>
        </div>

        {/* Compact Staff Summary & Company-Wise Capsules */}
        <div className="flex flex-col sm:items-end gap-2">
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 bg-[#F4F7FC] border border-[#D8E0EF] rounded-lg px-3 py-1.5 text-xs font-bold text-[#17233D]">
            <span className="text-[#002671] font-extrabold">{totalActive} Staff</span>
            <span className="text-slate-300">|</span>
            <span className="text-blue-700">Male: {maleCount}</span>
            <span className="text-slate-300">|</span>
            <span className="text-pink-700">Female: {femaleCount}</span>
            <span className="text-slate-300">|</span>
            <span className="text-amber-800">Stable: {stableCount}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-[#002671] bg-[#EAF0FA] border border-[#D8E0EF] px-2.5 py-0.5 rounded-full">
              MBE: {companyCounts.mbe}
            </span>
            <span className="text-[11px] font-bold text-[#17233D] bg-[#FAFBFD] border border-[#D8E0EF] px-2.5 py-0.5 rounded-full">
              LLOYDS: {companyCounts.lloyds}
            </span>
            <span className="text-[11px] font-bold text-[#17233D] bg-[#FAFBFD] border border-[#D8E0EF] px-2.5 py-0.5 rounded-full">
              THRIVENI: {companyCounts.thriveni}
            </span>
          </div>
        </div>
      </div>

      {/* The 4 Key Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* 1. Total Staff */}
        <div className="bg-white p-5 rounded-xl border border-[#D8E0EF] shadow-xs hover:border-[#002671]/40 transition-colors">
          <div className="flex items-center justify-between text-[#667085] mb-3">
            <span className="text-xs font-bold uppercase tracking-wider">Total Staff</span>
            <div className="p-2 rounded-lg bg-[#EAF0FA] text-[#002671]">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#17233D]">{totalActive}</div>
          <div className="text-xs text-[#667085] mt-1.5">Registered workforce</div>
        </div>

        {/* 2. Present */}
        <div className="bg-white p-5 rounded-xl border border-[#D8E0EF] shadow-xs hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between text-[#667085] mb-3">
            <span className="text-xs font-bold uppercase tracking-wider">Present</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-emerald-600">{presentEmployees.length}</div>
          <div className="text-xs text-emerald-700 font-medium mt-1.5">
            {attendancePercentage}% attendance
          </div>
        </div>

        {/* 3. Absent */}
        <div className="bg-white p-5 rounded-xl border border-[#D8E0EF] shadow-xs hover:border-red-500/40 transition-colors">
          <div className="flex items-center justify-between text-[#667085] mb-3">
            <span className="text-xs font-bold uppercase tracking-wider">Absent</span>
            <div className="p-2 rounded-lg bg-red-50 text-red-600">
              <UserX className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-red-600">{absentEmployees.length}</div>
          <div className="text-xs text-[#667085] mt-1.5">Excluded from duty</div>
        </div>

        {/* 4. Rest */}
        <div className="bg-white p-5 rounded-xl border border-[#D8E0EF] shadow-xs hover:border-amber-500/40 transition-colors">
          <div className="flex items-center justify-between text-[#667085] mb-3">
            <span className="text-xs font-bold uppercase tracking-wider">Rest</span>
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Coffee className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-amber-600">{restCount}</div>
          <div className="text-xs text-[#667085] mt-1.5">Weekly off / leave</div>
        </div>
      </div>

      {/* =========================================================================
          EMPLOYEE DETAILS — Monthly Muster Book Style Table
          Columns: Sr. No. | Name | Company | Designation | Rest
          ========================================================================= */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden">
        {/* Section Header */}
        <div className="px-5 py-4 border-b border-[#D8E0EF] bg-[#FAFBFD] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-black text-[#17233D] uppercase tracking-wide">
              Employee Details
            </h2>
            <p className="text-xs text-[#667085] mt-0.5">
              Monthly Muster Book — {totalActive} registered employees
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
            <span className="text-[11px] font-bold text-[#002671] bg-[#EAF0FA] px-3 py-1 rounded-full">
              {totalActive} Staff
            </span>
            <span className="text-[11px] font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
              Male: {maleCount}
            </span>
            <span className="text-[11px] font-bold text-pink-700 bg-pink-100 px-3 py-1 rounded-full">
              Female: {femaleCount}
            </span>
            <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Stable: {stableCount}
            </span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#002671] text-white text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-4 w-16 text-center border-r border-[#1a3a8a]">
                  Sr. No.
                </th>
                <th className="py-3 px-4 border-r border-[#1a3a8a]">
                  Name
                </th>
                <th className="py-3 px-4 border-r border-[#1a3a8a]">
                  Company
                </th>
                <th className="py-3 px-4 border-r border-[#1a3a8a]">
                  Designation
                </th>
                <th className="py-3 px-4 border-r border-[#1a3a8a]">
                  Default Location
                </th>
                <th className="py-3 px-4 text-center">
                  Rest
                </th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-[#EAF0FA]">
              {activeEmployees.map((emp, index) => {
                const isPresent = attendance[emp.id] === 'present';
                const isAbsent = attendance[emp.id] === 'absent';
                const isRest = !isPresent && !isAbsent && (
                  isAttendanceSaved || presentEmployees.length > 0 || absentEmployees.length > 0
                );

                // Gender colour on Sr. No. cell
                const srNoGenderClass =
                  emp.gender === 'M'
                    ? 'bg-blue-100/70 text-[#002671]'
                    : emp.gender === 'F'
                    ? 'bg-pink-100/70 text-pink-900'
                    : 'text-[#002671]';

                // Manager / Supervisor highlight on Name cell
                const nameRoleClass =
                  emp.category === 'Manager'
                    ? 'bg-amber-50'
                    : emp.category === 'Supervisor'
                    ? 'bg-emerald-50'
                    : '';

                const formattedDesignation = emp.designation
                  ? emp.designation.replace(/Housekeeping/g, 'HK')
                  : '—';

                return (
                  <tr
                    key={emp.id}
                    className={`transition-colors hover:bg-[#F4F7FC] ${
                      index % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFD]'
                    }`}
                  >
                    {/* Sr. No. (Gender background) */}
                    <td className={`py-2.5 px-4 text-center font-mono font-bold border-r border-[#EAF0FA] ${srNoGenderClass}`}>
                      {index + 1}
                    </td>

                    {/* Name (Manager / Supervisor background + Stable star) */}
                    <td className={`py-2.5 px-4 border-r border-[#EAF0FA] ${nameRoleClass}`}>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-[#17233D]">{emp.name}</span>
                        {emp.stable && (
                          <sup className="text-[#002671] font-black text-[10px] leading-none" title="Stable Employee">★</sup>
                        )}
                        {emp.flagged && (
                          <span
                            className="px-1.5 py-0.5 rounded-sm bg-amber-100 text-amber-800 text-[9px] font-bold leading-none ml-1"
                            title={emp.flagReason}
                          >
                            ⚑
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Company */}
                    <td className="py-2.5 px-4 font-semibold text-[#17233D] border-r border-[#EAF0FA] whitespace-nowrap">
                      {emp.company || 'MBE'}
                    </td>

                    {/* Designation (HK shortcut) */}
                    <td className="py-2.5 px-4 text-[#667085] border-r border-[#EAF0FA] whitespace-nowrap">
                      {formattedDesignation}
                    </td>

                    {/* Default Location */}
                    <td className="py-2.5 px-4 text-[#667085] border-r border-[#EAF0FA] whitespace-nowrap">
                      {emp.defaultLocation || '—'}
                    </td>

                    {/* Rest (Weekly Rest Day + Daily Rest indicator) */}
                    <td className="py-2.5 px-4 text-center whitespace-nowrap">
                      {isRest ? (
                        <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                          {emp.restDay || 'Rest'}
                        </span>
                      ) : emp.restDay ? (
                        <span className="text-[#17233D] font-medium text-[11px]">
                          {emp.restDay}
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-5 py-3 border-t border-[#D8E0EF] bg-[#FAFBFD] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#667085]">
          <span>
            Showing <strong className="text-[#17233D]">{totalActive}</strong> employees
          </span>
          <span className="font-semibold text-[#002671]">
            MAA BAMLESHWARI ENTERPRISES — Employee Muster
          </span>
        </div>
      </div>
    </div>
  );
};
