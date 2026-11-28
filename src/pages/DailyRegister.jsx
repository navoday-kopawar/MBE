import React, { useRef, useState } from 'react';
import {
  Printer,
  Download,
  FileSpreadsheet,
  Edit3,
  Calendar,
  Layers,
  CheckCircle,
  Eye,
  FileText,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { formatDisplayDate, getWeekday, getWeekdayHindi } from '../utils/dateUtils';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const DailyRegister = ({ setActiveTab }) => {
  const {
    selectedDate,
    locations,
    allocations,
    employeeMap,
    isAttendanceSaved,
    unassignedEmployees,
    presentEmployees,
  } = useWorkforce();

  const registerPrintRef = useRef(null);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [showPhotoRefModal, setShowPhotoRefModal] = useState(false);

  // Print Register Handler
  const handlePrint = () => {
    window.print();
  };

  // PDF Export Handler using html2canvas and jsPDF (A4 Portrait/Landscape)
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

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; // A4 portrait width in mm
      const pageHeight = 297; // A4 portrait height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`MBE_Workforce_Register_${selectedDate}.pdf`);
    } catch (err) {
      console.error('Failed to export PDF:', err);
      alert('Could not generate PDF. Please use Print -> Save as PDF.');
    } finally {
      setIsExportingPDF(false);
    }
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = ['Sr No', 'Working Location', 'Category', 'Employee Group 1 (Col 1)', 'Employee Group 2 (Col 2)', 'Total Staff'];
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
        `"${loc.name}"`,
        `"${loc.groupName}"`,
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
    <div className="space-y-6 max-w-5xl mx-auto pb-24">
      {/* Action Toolbar (Hidden during print) */}
      <div className="no-print bg-white rounded-xl border border-[#D8E0EF] p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#002671] block">
            Digital Physical Register
          </span>
          <h2 className="text-lg font-black text-[#17233D]">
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
            <span>Compare with Notebook Photo</span>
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
        <div className="no-print bg-amber-50 border border-amber-300 rounded-lg p-3 text-xs text-amber-900 flex items-center justify-between">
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
          THE PHYSICAL REGISTER SHEET (Closely reproduces the handwritten notebook)
          ========================================================================= */}
      <div
        ref={registerPrintRef}
        className="notebook-sheet rounded-md p-6 sm:p-10 border border-[#4a5568] text-[#1a202c] font-sans print:p-0 print:border-none print:shadow-none"
        style={{ minHeight: '1000px', backgroundColor: '#ffffff' }}
      >
        {/* PHYSICAL NOTEBOOK HEADER (Matching the handwritten register reference photo) */}
        <div className="border-b-2 border-[#2d3748] pb-3 mb-4">
          <div className="flex items-start justify-between">
            {/* Left: Date */}
            <div className="text-left font-mono">
              <span className="text-xs uppercase tracking-widest text-slate-500 block font-sans">
                DATE
              </span>
              <span className="text-lg sm:text-2xl font-bold tracking-wider text-[#1a202c]">
                {formatDisplayDate(selectedDate)}
              </span>
            </div>

            {/* Center: Weekday & Hindi translation + Corporate Title */}
            <div className="text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-[#002671]">
                MAA BAMLESHWARI ENTERPRISES
              </div>
              <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-[#1a202c] mt-0.5">
                {getWeekday(selectedDate)}
              </h1>
              <div className="text-sm font-bold text-slate-700 mt-0.5">
                {getWeekdayHindi(selectedDate)}
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mt-1">
                DAILY WORKFORCE ALLOCATION REGISTER
              </span>
            </div>

            {/* Right: Page No. Box matching physical register */}
            <div className="border border-[#4a5568] p-1.5 text-right w-24 sm:w-28 text-[11px] font-mono">
              <div className="flex justify-between border-b border-slate-300 pb-0.5 mb-0.5">
                <span className="text-slate-500">Page No.</span>
                <span className="font-bold">01</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date</span>
                <span className="font-bold text-[10px]">{formatDisplayDate(selectedDate).replace(/ \/ /g, '.')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            THE THREE-COLUMN REGISTER TABLE
            Exact Proportions:
            Column 1: Working Location (24%)
            Column 2: Employee Group 1 (49%)
            Column 3: Employee Group 2 (27%)
            ========================================================================= */}
        <table className="register-table">
          <thead>
            <tr>
              <th className="register-header-cell text-left" style={{ width: '24%' }}>
                Working Location
              </th>
              <th className="register-header-cell text-left" style={{ width: '49%' }}>
                Employee Group 1
              </th>
              <th className="register-header-cell text-left" style={{ width: '27%' }}>
                Employee Group 2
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

              // Display label reproduction matching grouped blocks
              const displayName = loc.displayName || loc.name;

              return (
                <tr key={loc.id} className="register-row">
                  {/* COLUMN 1: WORKING LOCATION (24%) */}
                  <td className="font-semibold text-slate-900 border border-slate-700 bg-[#fdfdfd] align-top text-xs sm:text-sm">
                    <div>
                      <span>{loc.name}</span>
                    </div>
                  </td>

                  {/* COLUMN 2: EMPLOYEE GROUP 1 (49%) */}
                  <td className="text-slate-900 border border-slate-700 align-top leading-relaxed text-xs sm:text-sm">
                    {col1Names.length === 0 ? (
                      <span className="text-slate-300 select-none">—</span>
                    ) : (
                      <span>{col1Names.join(', ')}</span>
                    )}
                  </td>

                  {/* COLUMN 3: EMPLOYEE GROUP 2 (27%) */}
                  <td className="text-slate-800 border border-slate-700 align-top leading-relaxed text-xs sm:text-sm bg-slate-50/30">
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
        <div className="mt-8 pt-4 border-t border-slate-300 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-4">
          <div>
            <span>Verified & Prepared By: </span>
            <span className="font-bold text-slate-900">Maa Bamleshwari Enterprises</span>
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

