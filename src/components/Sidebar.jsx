import React from 'react';
import {
  LayoutDashboard,
  UserCheck,
  MapPin,
  BookOpen,
  Users,
  Building2,
  History,
  Settings,
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const { unassignedEmployees, isAttendanceSaved, employees } = useWorkforce();

  const flaggedEmployeesCount = employees.filter((e) => e.flagged).length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'attendance',
      label: 'Attendance',
      icon: UserCheck,
      badge: isAttendanceSaved ? { text: 'Saved', color: 'bg-emerald-100 text-emerald-800' } : { text: 'Pending', color: 'bg-amber-100 text-amber-800' },
    },
    {
      id: 'allocation',
      label: 'Location Allocation',
      icon: MapPin,
      badge: isAttendanceSaved && unassignedEmployees.length > 0
        ? { text: `${unassignedEmployees.length}`, color: 'bg-[#F04424] text-white' }
        : null,
    },
    {
      id: 'register',
      label: 'Daily Register',
      icon: BookOpen,
      badge: { text: 'Physical UI', color: 'bg-[#002671] text-white' },
      highlight: true,
    },
    {
      id: 'employment-details',
      label: 'Employment Details',
      icon: FileSpreadsheet,
      badge: null,
    },
    {
      id: 'employees',
      label: 'Employees',
      icon: Users,
      badge: flaggedEmployeesCount > 0 ? { text: `${flaggedEmployeesCount} flags`, color: 'bg-amber-100 text-amber-900' } : null,
    },
    {
      id: 'locations',
      label: 'Working Locations',
      icon: Building2,
      badge: null,
    },
    {
      id: 'history',
      label: 'Daily History',
      icon: History,
      badge: null,
    },
    {
      id: 'settings',
      label: 'Settings & Backup',
      icon: Settings,
      badge: null,
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-[#002671] text-white shrink-0 border-r border-[#001b52] select-none min-h-[calc(100vh-61px)]">
      {/* Brand Header */}
      <div className="p-4 border-b border-blue-900/60 bg-[#001f5c] flex items-center gap-3">
        <img
          src="./assets/mbe-symbol.jpeg"
          alt="MBE Symbol"
          className="w-9 h-9 object-contain rounded-xs bg-white/10 p-0.5 border border-white/20"
        />
        <div>
          <h2 className="font-extrabold text-sm tracking-wider uppercase leading-tight text-white">
            Maa Bamleshwari
          </h2>
          <p className="text-[11px] font-semibold text-blue-200 tracking-wider">
            ENTERPRISES
          </p>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] uppercase font-bold tracking-wider text-blue-300/80 px-3 pb-2">
          Workforce Operations
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-white text-[#002671] shadow-md font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              } ${item.highlight && !isActive ? 'border border-blue-400/30' : ''}`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#002671]' : 'text-blue-200'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${item.badge.color}`}>
                  {item.badge.text}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer System Info */}
      <div className="p-3.5 border-t border-blue-900/60 bg-[#001c54] text-[11px] text-blue-200/80 space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-medium">MBE EMS Standalone</span>
          <span className="font-bold text-white">v1.0.0</span>
        </div>
        <p className="text-[10px] text-blue-300/70">
          Offline-first local IndexedDB storage
        </p>
      </div>
    </aside>
  );
};

