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

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Banner / Corporate Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
    </div>
  );
};
