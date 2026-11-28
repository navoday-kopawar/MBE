import React, { useRef, useState } from 'react';
import {
  Printer,
  Download,
  FileSpreadsheet,
  Edit3,
  Eye,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday, getWeekdayHindi } from '../utils/dateUtils';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// Mapping helper to ensure single-line working location names according to specification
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

export const DailyRegister = ({ setActiveTab }) => {
  const {
    selectedDate,
    locations,
    allocations,
    employeeMap,
    isAttendanceSaved,
    unassignedEmployees,
  } = useWorkforce();

  const registerPrintRef = useRef(null);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [showPhotoRefModal, setShowPhotoRefModal] = useState(false);

  // Print Register Handler
  const handlePrint = () => {
    window.print();
  };

  // PDF Export Handler scaled strictly to fit 1 single A4 page
  const handleExportPDF = async () => {
    if (!registerPrintRef.current) return;
    setIsExportingPDF(true);

    try {
      const element = registerPrintRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const marginX = 5;
      const marginY = 5;
      const printableWidth = pageWidth - marginX * 2; // 200mm
      const printableHeight = pageHeight - marginY * 2; // 287mm

      let imgWidth = printableWidth;
      let imgHeight = (canvas.height * imgWidth) / canvas.width;

      // Fit strictly within 1 page if height exceeds printable height
      if (imgHeight > printableHeight) {
        const ratio = printableHeight / imgHeight;
        imgHeight = printableHeight;
        imgWidth = imgWidth * ratio;
      }

      const imgData = canvas.toDataURL('image/png');
      const posX = marginX + (printableWidth - imgWidth) / 2;
      const posY = marginY;

      pdf.addImage(imgData, 'PNG', posX, posY, imgWidth, imgHeight);
      pdf.save(`MBE_Register_${selectedDate}.pdf`);
    } catch (err) {
      console.error('Failed to export PDF:', err);
      alert('Could not generate PDF. Please use Print -> Save as PDF.');
    } finally {
      setIsExportingPDF(false);
    }
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = ['Sr No', 'Working Location', 'Employee Group 1', 'Employee Group 2', 'Total Staff'];
    const rows = locations.map((loc, idx) => {
      const assignment = allocations[loc.id] || { col1: [], col2: [] };
      const col1Names = (assignment.col1 || [])
        .map((id) => employeeMap.get(id)?.name)
        .filter(Boolean)
        .join(', ');
      const col2Names = (assignment.col2 || [])
        .map((id) => employeeMap.get(id)?.name)
        .filter(Boolean)
        .join(', ');
      const total = (assignment.col1 || []).length + (assignment.col2 || []).length;

      return [
        idx + 1,
        `"${getRegisterLocationLabel(loc)}"`,
        `"${col1Names.replace(/"/g, '""')}"`,
        `"${col2Names.replace(/"/g, '""')}"`,
        total,
      ];
    });

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      `"MAA BAMLESHWARI ENTERPRISES - DAILY WORKFORCE ALLOCATION REGISTER"\n` +
      `"Date: ${formatDisplayDate(selectedDate)} (${getWeekday(selectedDate)})"\n\n` +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MBE_Allocation_Register_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-20">
      {/* Action Toolbar (Hidden during print) */}
      <div className="no-print bg-white rounded-xl border border-[#D8E0EF] p-3.5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#002671] block">
            Digital Register
          </span>
          <h2 className="text-base font-black text-[#17233D]">
            Daily Workforce Allocation Register
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Compare with Handwritten Photo */}
          <button
            onClick={() => setShowPhotoRefModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-[#F4F7FC] text-xs font-bold text-[#002671] hover:bg-[#EAF0FA] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Notebook Reference</span>
          </button>

          {/* Edit Allocations button */}
          <button
            onClick={() => setActiveTab('allocation')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-white text-xs font-bold text-[#002671] hover:bg-[#EAF0FA] transition-colors shadow-2xs"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Allocation</span>
          </button>

          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0EF] bg-white text-xs font-bold text-[#17233D] hover:bg-slate-100 transition-colors shadow-2xs"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>CSV</span>
          </button>

          {/* Export PDF */}
          <button
            onClick={handleExportPDF}
            disabled={isExportingPDF}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExportingPDF ? 'Generating...' : 'Export PDF'}</span>
          </button>

          {/* Print Register */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#F04424] text-white text-xs font-bold hover:bg-red-700 transition-colors shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Register</span>
          </button>
        </div>
      </div>

      {/* Warning banner if unassigned employees remain */}
      {unassignedEmployees.length > 0 && isAttendanceSaved && (
        <div className="no-print bg-amber-50 border border-amber-300 rounded-lg p-2.5 text-xs text-amber-900 flex items-center justify-between">
          <span>
            ⚠️ <strong>{unassignedEmployees.length} present employees</strong> are not yet allocated to any location.
          </span>
          <button
            onClick={() => setActiveTab('allocation')}
            className="underline font-bold text-[#002671] hover:text-blue-900 ml-2"
          >
            Assign Now →
          </button>
        </div>
      )}

      {/* =========================================================================
          THE PHYSICAL REGISTER SHEET (Optimized to fit on a single A4 page)
          ========================================================================= */}
      <div
        ref={registerPrintRef}
        className="notebook-sheet rounded-md p-4 sm:p-6 border border-[#374151] text-[#111827] font-sans print:p-0 print:border-none print:shadow-none bg-white"
        style={{ width: '100%', boxSizing: 'border-box' }}
      >
        {/* SIMPLE, MINIMAL DATE & DAY HEADER (Clean and aligned, no page box) */}
        <div className="border-b-2 border-slate-800 pb-2 mb-2 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2.5">
            <span className="text-lg sm:text-xl font-bold font-mono tracking-wider text-slate-900">
              {formatDisplayDate(selectedDate)}
            </span>
            <span className="text-sm sm:text-base font-semibold text-[#002671]">
              {getWeekday(selectedDate)}
            </span>
            <span className="text-xs font-medium text-slate-600">
              {getWeekdayHindi(selectedDate)}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#002671]">
              MAA BAMLESHWARI ENTERPRISES
            </span>
          </div>
        </div>

        {/* =========================================================================
            REGISTER TABLE:
            Column 1: Working Location (Keep as is)
            Column 2: [Blank heading]
            Column 3: [Blank heading]
            ========================================================================= */}
        <table className="register-table w-full">
          <thead>
            <tr>
              <th
                className="register-header-cell text-left whitespace-nowrap"
                style={{ width: '22%' }}
              >
                Working Location
              </th>
              <th
                className="register-header-cell text-left"
                style={{ width: '48%' }}
              >
                {/* Empty column heading as specified */}
              </th>
              <th
                className="register-header-cell text-left"
                style={{ width: '30%' }}
              >
                {/* Empty column heading as specified */}
              </th>
            </tr>
          </thead>
          <tbody>
            {locations.map((loc) => {
              const assignment = allocations[loc.id] || { col1: [], col2: [] };
              const col1Names = (assignment.col1 || [])
                .map((id) => employeeMap.get(id)?.name)
                .filter(Boolean);
              const col2Names = (assignment.col2 || [])
                .map((id) => employeeMap.get(id)?.name)
                .filter(Boolean);

              const locationLabel = getRegisterLocationLabel(loc);

              return (
                <tr key={loc.id} className="register-row">
                  {/* COLUMN 1: WORKING LOCATION (Single line label, no Jr Block prefix for B,C,D; 5,6,7; 8,9,10) */}
                  <td className="font-semibold text-slate-900 border border-slate-700 bg-slate-50/50 align-top text-[11px] sm:text-xs whitespace-nowrap py-1 px-2">
                    {locationLabel}
                  </td>

                  {/* COLUMN 2: BLANK HEADING COLUMN (Group 1 Employees) */}
                  <td className="text-slate-900 border border-slate-700 align-top text-[11px] sm:text-xs leading-tight py-1 px-2">
                    {col1Names.length === 0 ? (
                      <span className="text-slate-300 select-none">—</span>
                    ) : (
                      <span>{col1Names.join(', ')}</span>
                    )}
                  </td>

                  {/* COLUMN 3: BLANK HEADING COLUMN (Group 2 Employees) */}
                  <td className="text-slate-800 border border-slate-700 align-top text-[11px] sm:text-xs leading-tight py-1 px-2 bg-slate-50/30">
                    {col2Names.length === 0 ? (
                      <span className="text-slate-300 select-none">—</span>
                    ) : (
                      <span>{col2Names.join(', ')}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Register Footer */}
        <div className="mt-3 pt-2 border-t border-slate-400 flex items-center justify-between text-[10px] sm:text-xs text-slate-600">
          <div>
            <span>Verified By: </span>
            <span className="font-semibold text-slate-900">Maa Bamleshwari Enterprises</span>
          </div>
          <div>
            <span>Supervisor / Officer Signature: _________________________</span>
          </div>
        </div>
      </div>

      {/* Reference Photograph Modal */}
      {showPhotoRefModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3"
          onClick={() => setShowPhotoRefModal(false)}
        >
          <div
            className="bg-white rounded-xl overflow-hidden max-w-4xl max-h-[90vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3.5 bg-[#002671] text-white flex items-center justify-between">
              <span className="font-bold text-xs uppercase tracking-wider">
                Original Physical Handwritten Register
              </span>
              <button
                onClick={() => setShowPhotoRefModal(false)}
                className="px-2.5 py-1 bg-white/20 hover:bg-white/30 rounded-sm text-xs font-bold"
              >
                Close
              </button>
            </div>
            <div className="overflow-auto p-2 bg-slate-950 flex items-center justify-center">
              <img
                src="./assets/register-reference.jpg"
                alt="Physical Register"
                className="max-h-[80vh] w-auto object-contain rounded-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
