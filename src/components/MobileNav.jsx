import React, { useState } from 'react';
import {
  LayoutDashboard,
  UserCheck,
  MapPin,
  BookOpen,
  Menu,
  X,
  Users,
  Building2,
  History,
  Settings,
  AlertTriangle,
  FileSpreadsheet,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';

export const MobileNav = ({ activeTab, setActiveTab }) => {
  const { unassignedEmployees, isAttendanceSaved } = useWorkforce();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const mainTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'attendance', label: 'Attendance', icon: UserCheck },
    {
      id: 'allocation',
      label: 'Allocation',
      icon: MapPin,
      badge: isAttendanceSaved && unassignedEmployees.length > 0 ? unassignedEmployees.length : null,
    },
    { id: 'register', label: 'Register', icon: BookOpen },
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Bottom Sticky Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#D8E0EF] shadow-lg flex items-center justify-around py-1.5 px-2 safe-bottom">
        {mainTabs.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-md relative transition-colors ${
                isActive ? 'text-[#002671] font-bold' : 'text-[#667085] hover:text-[#17233D]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#002671]' : 'text-[#667085]'}`} />
                {item.badge && (
                  <span className="absolute -top-1.5 -right-2.5 bg-[#F04424] text-white text-[9px] font-bold px-1 rounded-full min-w-4 text-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 leading-tight">{item.label}</span>
            </button>
          );
        })}

        {/* More Menu Toggle */}
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-md transition-colors ${
            drawerOpen || ['employees', 'locations', 'history', 'settings'].includes(activeTab)
              ? 'text-[#002671] font-bold'
              : 'text-[#667085] hover:text-[#17233D]'
          }`}
        >
          {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          <span className="text-[10px] mt-0.5 leading-tight">More</span>
        </button>
      </nav>

      {/* Drawer Overlay */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-72 bg-[#002671] text-white h-full p-4 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-blue-900">
                <div className="flex items-center gap-2">
                  <img src="./assets/mbe-symbol.jpeg" alt="MBE" className="w-7 h-7 object-contain" />
                  <span className="font-extrabold text-xs tracking-wider">MBE NAVIGATION</span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1 rounded-md hover:bg-white/10 text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                  { id: 'attendance', label: 'Attendance', icon: UserCheck },
                  { id: 'allocation', label: 'Location Allocation', icon: MapPin },
                  { id: 'register', label: 'Daily Register (Physical Sheet)', icon: BookOpen },
                  { id: 'employment-details', label: 'Employment Details', icon: FileSpreadsheet },
                  { id: 'employees', label: 'Employees Database', icon: Users },
                  { id: 'locations', label: 'Working Locations (22)', icon: Building2 },
                  { id: 'history', label: 'Daily History & Archives', icon: History },
                  { id: 'settings', label: 'Settings & Data Backup', icon: Settings },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-colors ${
                        isActive
                          ? 'bg-white text-[#002671] font-bold shadow-xs'
                          : 'text-blue-100 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-blue-900/60 text-[11px] text-blue-200">
              <p className="font-bold text-white">MAA BAMLESHWARI ENTERPRISES</p>
              <p className="text-[10px] text-blue-300">Standalone PWA System</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

