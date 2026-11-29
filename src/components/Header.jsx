import React, { useState, useEffect } from 'react';
import { Calendar, Wifi, WifiOff, AlertTriangle, ShieldCheck, Clock } from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday, getWeekdayHindi } from '../utils/dateUtils';

export const Header = ({ activeTab, setActiveTab }) => {
  const { selectedDate, setSelectedDate, attendancePercentage, unassignedEmployees, isAttendanceSaved } = useWorkforce();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <header className="bg-white border-b border-[#D8E0EF] sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Branding & Date Indicator */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img
              src="./assets/mbe-logo.jpeg"
              alt="Maa Bamleshwari Enterprises"
              className="h-9 sm:h-11 object-contain rounded-xs border border-[#D8E0EF]"
            />
            <div className="hidden xl:block border-l border-[#D8E0EF] pl-3">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#002671] block">
                Workforce Management
              </span>
              <span className="text-[10px] text-[#667085] block">
                Official Digital Register System
              </span>
            </div>
          </div>
        </div>

        {/* Center: Date Selector & Weekday */}
        <div className="flex items-center gap-2 bg-[#F4F7FC] border border-[#D8E0EF] px-3 py-1.5 rounded-lg shadow-xs">
          <Calendar className="w-4 h-4 text-[#002671]" />
          <div className="text-left">
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent text-sm font-bold text-[#17233D] cursor-pointer focus:outline-hidden"
              />
            </div>
            <div className="text-[11px] font-medium text-[#667085] flex items-center gap-1.5">
              <span>{getWeekday(selectedDate)}</span>
              <span className="text-[#002671] font-semibold">({getWeekdayHindi(selectedDate)})</span>
            </div>
          </div>
        </div>

        {/* Right: Quick Stats & System Status */}
        <div className="flex items-center gap-2 sm:gap-3 text-xs">
          {/* Attendance Indicator */}
          <button
            onClick={() => setActiveTab('attendance')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#EAF0FA] text-[#002671] font-semibold hover:bg-[#d8e4f8] transition-colors"
            title="Today's Attendance Percentage"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#002671]" />
            <span>Attendance: {attendancePercentage}%</span>
          </button>

          {/* Unassigned Warning Pill */}
          {unassignedEmployees.length > 0 && isAttendanceSaved && (
            <button
              onClick={() => setActiveTab('allocation')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#F04424] text-white font-semibold hover:bg-[#d83415] transition-colors animate-pulse"
              title="Click to view unassigned employees"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{unassignedEmployees.length} Unassigned</span>
            </button>
          )}

          {/* Quick Register Button */}
          <button
            onClick={() => setActiveTab('register')}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-all ${
              activeTab === 'register'
                ? 'bg-[#002671] text-white shadow-xs'
                : 'bg-white border border-[#002671] text-[#002671] hover:bg-[#EAF0FA]'
            }`}
          >
            <span>Daily Register</span>
          </button>

          {/* Offline/Online Badge */}
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold ${
              isOnline ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-100 text-amber-900'
            }`}
            title={isOnline ? 'Network Connected - Data persisting locally' : 'Offline Mode - Fully functional offline'}
          >
            {isOnline ? <Wifi className="w-3 h-3 text-emerald-600" /> : <WifiOff className="w-3 h-3 text-amber-700" />}
            <span className="hidden sm:inline">{isOnline ? 'Online' : 'Offline Mode'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

