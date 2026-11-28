import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Search,
  BookOpen,
  ArrowRight,
  Copy,
  Clock,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  Building2,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { getAll, getById } from '../services/db';
import { formatDisplayDate, getWeekday, getWeekdayHindi, getTodayDateString } from '../utils/dateUtils';

export const DailyHistory = ({ setActiveTab }) => {
  const {
    selectedDate,
    setSelectedDate,
    locations,
    employeeMap,
    copyPreviousDayAllocation,
  } = useWorkforce();

  const [historicalDates, setHistoricalDates] = useState([]);
  const [viewDate, setViewDate] = useState(selectedDate);
  const [historicalAttendance, setHistoricalAttendance] = useState(null);
  const [historicalAllocations, setHistoricalAllocations] = useState(null);
  const [copyNotice, setCopyNotice] = useState(null);

  // Load all dates recorded in DB
  useEffect(() => {
    const fetchDates = async () => {
      const [attendList, allocList] = await Promise.all([
        getAll('attendance'),
        getAll('allocations'),
      ]);

      const dateSet = new Set();
      attendList.forEach((a) => dateSet.add(a.date));
      allocList.forEach((al) => dateSet.add(al.date));

      const sorted = Array.from(dateSet).sort().reverse();
      setHistoricalDates(sorted);
    };
    fetchDates();
  }, [selectedDate]);

  // Load selected historical date data
  useEffect(() => {
    const loadDate = async () => {
      const [att, alloc] = await Promise.all([
        getById('attendance', viewDate),
        getById('allocations', viewDate),
      ]);
      setHistoricalAttendance(att?.records || null);
      setHistoricalAllocations(alloc?.assignments || null);
    };
    loadDate();
  }, [viewDate]);

  // Calculate historical stats
  const presentCount = historicalAttendance
    ? Object.values(historicalAttendance).filter((s) => s === 'present').length
    : 0;
  const absentCount = historicalAttendance
    ? Object.values(historicalAttendance).filter((s) => s === 'absent').length
    : 0;

  const handleCopyThisDayToToday = async () => {
    try {
      await copyPreviousDayAllocation(viewDate);
      setCopyNotice({ type: 'success', text: `Copied allocations from ${formatDisplayDate(viewDate)} into today (${formatDisplayDate(selectedDate)}) for all present employees!` });
    } catch (err) {
      setCopyNotice({ type: 'error', text: err.message || 'Failed to copy allocations' });
    }
    setTimeout(() => setCopyNotice(null), 5000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#002671] uppercase tracking-wider mb-1">
            <span>Historical Records & Archives</span>
            <span>•</span>
            <span>Immutable Daily Logs</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
            Daily Registers Archive
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-0.5">
            Audit and inspect past workforce attendance and 2-column location allocations date by date.
          </p>
        </div>

        {/* Date Selector */}
        <div className="flex items-center gap-2 bg-[#F4F7FC] p-2 rounded-lg border border-[#D8E0EF]">
          <Calendar className="w-4 h-4 text-[#002671]" />
          <input
            type="date"
            value={viewDate}
            onChange={(e) => setViewDate(e.target.value)}
            className="bg-transparent text-xs font-bold text-[#17233D] focus:outline-hidden"
          />
        </div>
      </div>

      {copyNotice && (
        <div
          className={`p-3.5 rounded-lg text-xs font-bold ${
            copyNotice.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
              : 'bg-red-50 text-red-800 border border-red-300'
          }`}
        >
          {copyNotice.text}
        </div>
      )}

      {/* Date Navigation Pills */}
      {historicalDates.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-[11px] font-bold text-[#667085] whitespace-nowrap">
            Recent Dates:
          </span>
          {historicalDates.slice(0, 8).map((d) => (
            <button
              key={d}
              onClick={() => setViewDate(d)}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                viewDate === d
                  ? 'bg-[#002671] text-white shadow-xs'
                  : 'bg-white border border-[#D8E0EF] text-[#667085] hover:text-[#17233D]'
              }`}
            >
              {formatDisplayDate(d)}
            </button>
          ))}
        </div>
      )}

      {/* Selected Historical Day Overview */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8E0EF]">
          <div>
            <div className="text-[10px] uppercase font-bold text-[#667085]">Archived Record</div>
            <h2 className="text-lg font-black text-[#17233D]">
              {formatDisplayDate(viewDate)} ({getWeekday(viewDate)} / {getWeekdayHindi(viewDate)})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyThisDayToToday}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors shadow-2xs"
              title="Copy this allocation into current operating date"
            >
              <Copy className="w-3.5 h-3.5 text-emerald-700" />
              <span>Copy Into Today's Register</span>
            </button>
            <button
              onClick={() => {
                setSelectedDate(viewDate);
                setActiveTab('register');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#002671] text-xs font-bold text-white hover:bg-blue-900 transition-colors shadow-2xs"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Open in Physical View</span>
            </button>
          </div>
        </div>

        {/* Historical Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
          <div className="bg-[#FAFBFD] p-3 rounded-lg border border-[#D8E0EF]">
            <span className="text-[10px] font-bold uppercase text-[#667085] block">
              Attendance Record
            </span>
            <span className="text-base font-bold text-[#17233D]">
              {historicalAttendance ? 'Saved' : 'Not Recorded'}
            </span>
          </div>
          <div className="bg-[#FAFBFD] p-3 rounded-lg border border-[#D8E0EF]">
            <span className="text-[10px] font-bold uppercase text-emerald-700 block">
              Present Staff
            </span>
            <span className="text-base font-bold text-emerald-600">{presentCount}</span>
          </div>
          <div className="bg-[#FAFBFD] p-3 rounded-lg border border-[#D8E0EF]">
            <span className="text-[10px] font-bold uppercase text-red-700 block">
              Absent Staff
            </span>
            <span className="text-base font-bold text-red-600">{absentCount}</span>
          </div>
          <div className="bg-[#FAFBFD] p-3 rounded-lg border border-[#D8E0EF]">
            <span className="text-[10px] font-bold uppercase text-[#002671] block">
              Locations Deployed
            </span>
            <span className="text-base font-bold text-[#002671]">
              {historicalAllocations
                ? Object.values(historicalAllocations).filter(
                    (l) => (l.col1 && l.col1.length > 0) || (l.col2 && l.col2.length > 0)
                  ).length
                : 0}
            </span>
          </div>
        </div>

        {/* Historical 2-Column Allocation Details */}
        <div className="mt-6 space-y-3">
          <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#002671]">
            Saved 2-Column Allocation Breakdown
          </h3>

          {!historicalAllocations ? (
            <div className="p-6 text-center text-xs text-[#667085] bg-[#F8FAFC] rounded-lg border border-dashed border-[#D8E0EF]">
              No allocation record saved for this date.
            </div>
          ) : (
            <div className="border border-[#D8E0EF] rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F4F7FC] border-b border-[#D8E0EF] text-[11px] font-bold uppercase text-[#667085]">
                    <th className="py-2.5 px-3 w-1/4">Location</th>
                    <th className="py-2.5 px-3 w-1/2">Employee Group 1</th>
                    <th className="py-2.5 px-3 w-1/4">Employee Group 2</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAF0FA]">
                  {locations.map((loc) => {
                    const assign = historicalAllocations[loc.id] || { col1: [], col2: [] };
                    const col1 = (assign.col1 || [])
                      .map((id) => employeeMap.get(id)?.name)
                      .filter(Boolean);
                    const col2 = (assign.col2 || [])
                      .map((id) => employeeMap.get(id)?.name)
                      .filter(Boolean);

                    return (
                      <tr key={loc.id} className="hover:bg-[#FAFBFD]">
                        <td className="py-2.5 px-3 font-semibold text-[#17233D] bg-slate-50/50">
                          {loc.name}
                        </td>
                        <td className="py-2.5 px-3 text-[#17233D]">
                          {col1.length > 0 ? col1.join(', ') : <span className="text-slate-300">—</span>}
                        </td>
                        <td className="py-2.5 px-3 text-[#17233D] bg-slate-50/20">
                          {col2.length > 0 ? col2.join(', ') : <span className="text-slate-300">—</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

