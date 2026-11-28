import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Plus,
  Edit2,
  Trash2,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Check,
  X,
  FileSpreadsheet,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';

export const Employees = () => {
  const { employees, addEmployee, updateEmployee, toggleEmployeeActive } = useWorkforce();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all', 'flagged', 'active', 'inactive'
  const [editingEmp, setEditingEmp] = useState(null); // { id, name }
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmpName, setNewEmpName] = useState('');
  const [csvNotice, setCsvNotice] = useState(null);

  // Filtered employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesSearch =
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase());

      let matchesMode = true;
      if (filterMode === 'flagged') matchesMode = Boolean(emp.flagged);
      else if (filterMode === 'active') matchesMode = emp.active !== false;
      else if (filterMode === 'inactive') matchesMode = emp.active === false;

      return matchesSearch && matchesMode;
    });
  }, [employees, searchTerm, filterMode]);

  const flaggedCount = employees.filter((e) => e.flagged).length;

  const handleSaveEdit = async () => {
    if (!editingEmp || !editingEmp.name.trim()) return;
    await updateEmployee(editingEmp.id, {
      name: editingEmp.name.trim(),
      flagged: false, // Clear flag after manual edit/verification
      flagReason: null,
    });
    setEditingEmp(null);
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newEmpName.trim()) return;
    await addEmployee(newEmpName.trim());
    setNewEmpName('');
    setShowAddModal(false);
  };

  // CSV Export
  const handleExportCSV = () => {
    const headers = ['Employee ID', 'Full Name', 'Active Status', 'Flagged', 'Verification Notes'];
    const rows = employees.map((e) => [
      e.id,
      `"${e.name.replace(/"/g, '""')}"`,
      e.active ? 'Active' : 'Inactive',
      e.flagged ? 'Yes' : 'No',
      `"${(e.flagReason || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['MAA BAMLESHWARI ENTERPRISES - EMPLOYEES MASTER LIST\n', headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MBE_Employees_Master_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV Import (Basic text parser for adding new employees)
  const handleCSVUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target.result;
        const lines = text.split(/\r?\n/).filter(Boolean);
        let imported = 0;

        for (const line of lines) {
          const parts = line.split(',');
          // If first column is ID or Name
          const candidateName = parts[1] || parts[0];
          const cleanName = candidateName ? candidateName.replace(/"/g, '').trim() : '';
          if (cleanName && !cleanName.toLowerCase().includes('name') && !cleanName.toLowerCase().includes('employee')) {
            await addEmployee(cleanName);
            imported++;
          }
        }

        setCsvNotice(`Successfully imported ${imported} new employees from CSV.`);
        setTimeout(() => setCsvNotice(null), 4000);
      } catch (err) {
        alert('Failed to parse CSV file: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#002671] uppercase tracking-wider mb-1">
            <span>Unified Master Database</span>
            <span>•</span>
            <span>List 1 (75) + List 2 (94)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
            Employee Directory ({employees.length} Entries)
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-0.5">
            Preserves all 169 actual submitted records under unique EMP001+ IDs with verification flags.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8E0EF] bg-white text-xs font-bold text-[#17233D] hover:bg-slate-100 cursor-pointer transition-colors shadow-2xs">
            <Upload className="w-3.5 h-3.5 text-[#002671]" />
            <span>Import CSV</span>
            <input type="file" accept=".csv,.txt" onChange={handleCSVUpload} className="hidden" />
          </label>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8E0EF] bg-white text-xs font-bold text-[#17233D] hover:bg-slate-100 transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      {csvNotice && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold rounded-lg">
          {csvNotice}
        </div>
      )}

      {/* Flagged Verification Banner */}
      {flaggedCount > 0 && (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl shadow-xs">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-amber-900">
                {flaggedCount} Entries Flagged For Verification (Preserved as Submitted)
              </h3>
              <p className="text-xs text-amber-800 leading-relaxed">
                As per specification, the original spellings and duplicate records are preserved. You can edit them below whenever verified:
              </p>
              <ul className="text-xs text-amber-900/90 list-disc list-inside space-y-0.5 pt-1 font-medium">
                <li><strong>EMP100 & EMP122 (Sumit Darode)</strong>: Appears twice in the submitted source list.</li>
                <li><strong>EMP026 (Pushpa your Chandrangirwar)</strong>: Contains raw note text 'your'.</li>
                <li><strong>EMP166 (Pooja Baro...)</strong>: Incomplete trailing name.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Toolbar / Search / Filter */}
      <div className="bg-white p-4 rounded-xl border border-[#D8E0EF] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#667085]" />
          <input
            type="text"
            placeholder="Search by ID or employee name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F4F7FC] border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:bg-white text-[#17233D]"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-[#F4F7FC] p-1 rounded-lg border border-[#D8E0EF] text-xs">
          {[
            { id: 'all', label: `All (${employees.length})` },
            { id: 'flagged', label: `Flagged (${flaggedCount})` },
            { id: 'active', label: `Active (${employees.filter((e) => e.active).length})` },
            { id: 'inactive', label: `Inactive (${employees.filter((e) => !e.active).length})` },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setFilterMode(mode.id)}
              className={`px-3 py-1 rounded-md font-bold transition-all ${
                filterMode === mode.id
                  ? 'bg-white text-[#002671] shadow-xs'
                  : 'text-[#667085] hover:text-[#17233D]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFBFD] border-b border-[#D8E0EF] text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                <th className="py-3 px-4 w-28">Emp ID</th>
                <th className="py-3 px-4">Employee Name</th>
                <th className="py-3 px-4 w-32">Source List</th>
                <th className="py-3 px-4 w-32 text-center">Active Status</th>
                <th className="py-3 px-4 w-36 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAF0FA] text-xs">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-[#667085]">
                    No employees found
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#F4F7FC] transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#002671]">
                      {emp.id}
                    </td>

                    <td className="py-3 px-4">
                      {editingEmp?.id === emp.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editingEmp.name}
                            onChange={(e) => setEditingEmp({ ...editingEmp, name: e.target.value })}
                            className="px-2 py-1 text-xs border border-[#002671] rounded-sm focus:outline-hidden text-[#17233D]"
                            autoFocus
                          />
                          <button
                            onClick={handleSaveEdit}
                            className="p-1 bg-emerald-600 text-white rounded-sm hover:bg-emerald-700"
                            title="Save Name"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingEmp(null)}
                            className="p-1 bg-slate-200 text-slate-700 rounded-sm hover:bg-slate-300"
                            title="Cancel"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#17233D]">{emp.name}</span>
                            {emp.flagged && (
                              <span className="px-2 py-0.5 rounded-sm bg-amber-100 text-amber-800 text-[10px] font-bold">
                                {emp.flagReason || 'Verification Needed'}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-4 text-[#667085]">
                      {emp.sourceList === 1 ? 'List 1 (75)' : emp.sourceList === 2 ? 'List 2 (94)' : 'Custom'}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => toggleEmployeeActive(emp.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          emp.active
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }`}
                        title="Click to toggle active status"
                      >
                        {emp.active ? 'Active' : 'Inactive'}
                      </button>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setEditingEmp({ id: emp.id, name: emp.name })}
                          className="p-1.5 rounded-md hover:bg-slate-100 text-[#002671]"
                          title="Edit Name"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleAddSubmit}
            className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl border border-[#D8E0EF] space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#D8E0EF] pb-3">
              <h3 className="text-base font-bold text-[#17233D]">Add New Employee</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="text-xs font-bold text-[#17233D] block mb-1">
                Full Employee Name
              </label>
              <input
                type="text"
                value={newEmpName}
                onChange={(e) => setNewEmpName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
                className="w-full px-3 py-2 text-xs border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                autoFocus
                required
              />
              <span className="text-[10px] text-[#667085] mt-1 block">
                Next ID will be automatically generated.
              </span>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-lg border border-[#D8E0EF] text-xs font-bold text-[#667085] hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#002671] text-xs font-bold text-white hover:bg-blue-900 shadow-xs"
              >
                Save Employee
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

