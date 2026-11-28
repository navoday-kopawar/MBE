import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  UserX,
  MapPin,
  AlertTriangle,
  Building2,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Eye,
  FileText,
  Clock,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday, getWeekdayHindi } from '../utils/dateUtils';

export const Dashboard = ({ setActiveTab }) => {
  const {
    selectedDate,
    activeEmployees,
    presentEmployees,
    absentEmployees,
    attendancePercentage,
    allocatedEmployeeIds,
    unassignedEmployees,
    locations,
    allocations,
    isAttendanceSaved,
    employeeMap,
  } = useWorkforce();

  const [previewImage, setPreviewImage] = useState(null);

  const totalActive = activeEmployees.length;
  const allocatedCount = allocatedEmployeeIds.size;
  const unassignedCount = unassignedEmployees.length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Banner / Corporate Greeting */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#002671] uppercase tracking-wider mb-1">
            <span>Workforce Management Dashboard</span>
            <span>•</span>
            <span>MAA BAMLESHWARI ENTERPRISES</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#17233D] tracking-tight">
            Daily Allocation Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-1">
            Operating date:{' '}
            <strong className="text-[#17233D]">{formatDisplayDate(selectedDate)}</strong> ({getWeekday(selectedDate)},{' '}
            {getWeekdayHindi(selectedDate)})
          </p>
        </div>

        {/* Reference Image Quick Links */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setPreviewImage('./assets/register-reference.jpg')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-[#F4F7FC] text-xs font-semibold text-[#002671] hover:bg-[#EAF0FA] transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#002671]" />
            <span>View Physical Register Photo</span>
          </button>
          <button
            onClick={() => setPreviewImage('./assets/mbe-logo.jpg')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-[#F4F7FC] text-xs font-semibold text-[#002671] hover:bg-[#EAF0FA] transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#002671]" />
            <span>View Official Logo</span>
          </button>
        </div>
      </div>

      {/* Process Workflow Alert Banner */}
      {!isAttendanceSaved ? (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-amber-100 text-amber-700 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-900">
                Step 1 Required: Attendance Not Saved For {formatDisplayDate(selectedDate)}
              </h3>
              <p className="text-xs text-amber-750 text-amber-800 mt-0.5">
                Attendance must be marked and saved before employees can be assigned to locations.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('attendance')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg text-xs font-bold hover:bg-amber-700 transition-colors shadow-xs shrink-0"
          >
            <span>Mark Attendance</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : unassignedCount > 0 ? (
        <div className="bg-[#FFF4F2] border-l-4 border-[#F04424] p-4 rounded-r-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-red-100 text-[#F04424] shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-red-900">
                Step 2 Pending: {unassignedCount} Present Employee{unassignedCount > 1 ? 's' : ''} Still Unassigned
              </h3>
              <p className="text-xs text-red-700 mt-0.5">
                Assign them to their respective locations to finalize the physical register.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('allocation')}
            className="flex items-center gap-2 px-4 py-2 bg-[#F04424] text-white rounded-lg text-xs font-bold hover:bg-[#d83415] transition-colors shadow-xs shrink-0"
          >
            <span>Complete Allocation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-r-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-emerald-100 text-emerald-700 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-emerald-900">
                Daily Workforce Allocation Complete
              </h3>
              <p className="text-xs text-emerald-800 mt-0.5">
                All {presentEmployees.length} present employees have been allocated across locations.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('register')}
            className="flex items-center gap-2 px-4 py-2 bg-[#002671] text-white rounded-lg text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs shrink-0"
          >
            <span>View & Print Register</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Total Employees */}
        <div className="bg-white p-4 rounded-xl border border-[#D8E0EF] shadow-xs">
          <div className="flex items-center justify-between text-[#667085] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Staff</span>
            <Users className="w-4 h-4 text-[#002671]" />
          </div>
          <div className="text-2xl font-black text-[#17233D]">{totalActive}</div>
          <div className="text-[11px] text-[#667085] mt-1">Unified Database</div>
        </div>

        {/* Present Today */}
        <div className="bg-white p-4 rounded-xl border border-[#D8E0EF] shadow-xs">
          <div className="flex items-center justify-between text-[#667085] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Present</span>
            <UserCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600">{presentEmployees.length}</div>
          <div className="text-[11px] text-emerald-700 font-medium mt-1">
            {attendancePercentage}% attendance
          </div>
        </div>

        {/* Absent Today */}
        <div className="bg-white p-4 rounded-xl border border-[#D8E0EF] shadow-xs">
          <div className="flex items-center justify-between text-[#667085] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Absent</span>
            <UserX className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-black text-red-600">{absentEmployees.length}</div>
          <div className="text-[11px] text-[#667085] mt-1">Excluded from work</div>
        </div>

        {/* Allocated Employees */}
        <div className="bg-white p-4 rounded-xl border border-[#D8E0EF] shadow-xs">
          <div className="flex items-center justify-between text-[#667085] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Allocated</span>
            <MapPin className="w-4 h-4 text-[#002671]" />
          </div>
          <div className="text-2xl font-black text-[#002671]">{allocatedCount}</div>
          <div className="text-[11px] text-[#667085] mt-1">Assigned to spots</div>
        </div>

        {/* Unassigned Employees */}
        <div
          className={`p-4 rounded-xl border shadow-xs ${
            unassignedCount > 0
              ? 'bg-[#FFF4F2] border-[#F04424]'
              : 'bg-white border-[#D8E0EF]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
              Unassigned
            </span>
            <AlertTriangle
              className={`w-4 h-4 ${unassignedCount > 0 ? 'text-[#F04424]' : 'text-slate-400'}`}
            />
          </div>
          <div
            className={`text-2xl font-black ${
              unassignedCount > 0 ? 'text-[#F04424]' : 'text-[#17233D]'
            }`}
          >
            {unassignedCount}
          </div>
          <div
            className={`text-[11px] font-medium mt-1 ${
              unassignedCount > 0 ? 'text-red-700' : 'text-[#667085]'
            }`}
          >
            {unassignedCount > 0 ? 'Action needed' : 'All assigned'}
          </div>
        </div>

        {/* Total Working Locations */}
        <div className="bg-white p-4 rounded-xl border border-[#D8E0EF] shadow-xs">
          <div className="flex items-center justify-between text-[#667085] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Locations</span>
            <Building2 className="w-4 h-4 text-[#002671]" />
          </div>
          <div className="text-2xl font-black text-[#17233D]">{locations.length}</div>
          <div className="text-[11px] text-[#667085] mt-1">22 standard units</div>
        </div>
      </div>

      {/* Location-wise Deployment Breakdown */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#D8E0EF]">
          <div>
            <h2 className="text-base font-bold text-[#17233D]">
              Location-wise Deployment Overview
            </h2>
            <p className="text-xs text-[#667085]">
              Live 2-column headcount distribution across all 22 working locations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('allocation')}
              className="text-xs font-bold text-[#002671] hover:underline flex items-center gap-1"
            >
              <span>Manage Allocations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-4">
          {locations.map((loc) => {
            const assignment = allocations[loc.id] || { col1: [], col2: [] };
            const col1Count = (assignment.col1 || []).length;
            const col2Count = (assignment.col2 || []).length;
            const totalLocCount = col1Count + col2Count;

            const col1Names = (assignment.col1 || [])
              .map((id) => employeeMap.get(id)?.name)
              .filter(Boolean)
              .join(', ');
            const col2Names = (assignment.col2 || [])
              .map((id) => employeeMap.get(id)?.name)
              .filter(Boolean)
              .join(', ');

            return (
              <div
                key={loc.id}
                className="p-3.5 rounded-lg border border-[#D8E0EF] bg-[#FAFBFD] hover:border-[#002671]/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                      {loc.groupName}
                    </span>
                    <h3 className="font-bold text-sm text-[#17233D]">{loc.name}</h3>
                  </div>
                  <span
                    className={`text-xs font-black px-2 py-0.5 rounded-full ${
                      totalLocCount > 0
                        ? 'bg-[#EAF0FA] text-[#002671]'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {totalLocCount} staff
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="bg-white p-2 rounded-sm border border-[#E2E8F0]">
                    <span className="text-[10px] font-bold text-[#002671] block mb-0.5">
                      Column 1 ({col1Count}):
                    </span>
                    <p className="text-[#17233D] text-[11px] leading-relaxed line-clamp-2">
                      {col1Names || <span className="text-slate-400 italic">Empty</span>}
                    </p>
                  </div>

                  <div className="bg-white p-2 rounded-sm border border-[#E2E8F0]">
                    <span className="text-[10px] font-bold text-[#F04424] block mb-0.5">
                      Column 2 ({col2Count}):
                    </span>
                    <p className="text-[#17233D] text-[11px] leading-relaxed line-clamp-2">
                      {col2Names || <span className="text-slate-400 italic">Empty</span>}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Image Reference Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="bg-white rounded-xl overflow-hidden max-w-4xl max-h-[90vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 bg-[#002671] text-white flex items-center justify-between">
              <span className="font-bold text-xs uppercase tracking-wider">
                Official Reference Visual
              </span>
              <button
                onClick={() => setPreviewImage(null)}
                className="px-2 py-0.5 rounded-sm bg-white/20 hover:bg-white/30 text-xs font-bold"
              >
                Close (ESC)
              </button>
            </div>
            <div className="overflow-auto p-2 bg-slate-900 flex items-center justify-center">
              <img
                src={previewImage}
                alt="Reference"
                className="max-h-[80vh] w-auto object-contain rounded-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

