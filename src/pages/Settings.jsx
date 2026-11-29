import React, { useState, useEffect } from 'react';
import {
  Download,
  Upload,
  RefreshCw,
  Database,
  Smartphone,
  ShieldAlert,
  CheckCircle,
  AlertTriangle,
  Info,
  Check,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';
import { exportFullDatabaseJSON, restoreFullDatabaseJSON } from '../services/db';

export const Settings = () => {
  const { employees, locations, resetDatabase } = useWorkforce();

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [backupNotice, setBackupNotice] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    // Listen for PWA beforeinstallprompt event
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!deferredPrompt) {
      alert('PWA installation prompt not ready. You can install via your browser menu (Add to Home screen / Install App).');
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  const handleExportJSON = async () => {
    try {
      const data = await exportFullDatabaseJSON();
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `MBE_System_Backup_${Date.now()}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setBackupNotice({ type: 'success', text: 'Full system backup downloaded successfully.' });
      setTimeout(() => setBackupNotice(null), 4000);
    } catch (err) {
      setBackupNotice({ type: 'error', text: 'Backup export failed: ' + err.message });
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = JSON.parse(event.target.result);
        await restoreFullDatabaseJSON(json);
        setBackupNotice({ type: 'success', text: 'Database restored successfully! Reloading...' });
        setTimeout(() => window.location.reload(), 1500);
      } catch (err) {
        setBackupNotice({ type: 'error', text: 'Restore failed: Invalid backup format.' });
      }
    };
    reader.readAsText(file);
  };

  const handleReset = async () => {
    await resetDatabase();
    setConfirmReset(false);
    setBackupNotice({ type: 'success', text: 'Database restored to initial 169 employees and 22 default locations.' });
    setTimeout(() => setBackupNotice(null), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Top Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-[#002671] uppercase tracking-wider mb-1">
          <span>System Administration</span>
          <span>•</span>
          <span>Data Persistence & Configuration</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
          System Settings & Data Management
        </h1>
        <p className="text-xs sm:text-sm text-[#667085] mt-0.5">
          Manage local IndexedDB storage, create full JSON backups, and configure offline PWA installation.
        </p>
      </div>

      {backupNotice && (
        <div
          className={`p-3.5 rounded-lg text-xs font-bold ${
            backupNotice.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
              : 'bg-red-50 text-red-800 border border-red-300'
          }`}
        >
          {backupNotice.text}
        </div>
      )}

      {/* PWA & Offline Installation Card */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#EAF0FA] text-[#002671]">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#17233D]">
              Progressive Web App (PWA) Offline Installation
            </h2>
            <p className="text-xs text-[#667085]">
              Install MBE Employee Management System directly on Android, iOS, tablets, and desktop.
            </p>
          </div>
        </div>

        <div className="bg-[#FAFBFD] p-4 rounded-lg border border-[#D8E0EF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#17233D]">Installation Status:</span>
              <span
                className={`text-xs font-black px-2 py-0.5 rounded-full ${
                  isInstalled ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-[#002671]'
                }`}
              >
                {isInstalled ? 'Installed as App' : 'Web Browser Mode'}
              </span>
            </div>
            <p className="text-[11px] text-[#667085] mt-1">
              Supports full offline workforce allocation and local IndexedDB database persistence.
            </p>
          </div>

          <button
            onClick={handleInstallApp}
            className="px-4 py-2 bg-[#002671] text-white text-xs font-bold rounded-lg hover:bg-blue-900 shadow-xs shrink-0"
          >
            {isInstalled ? 'App Ready' : 'Install Standalone App'}
          </button>
        </div>
      </div>

      {/* Backup and Restore */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#EAF0FA] text-[#002671]">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#17233D]">
              JSON Backup & Restore
            </h2>
            <p className="text-xs text-[#667085]">
              Download a complete JSON snapshot of all employees, locations, attendance, and allocations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Export Button */}
          <div className="p-4 rounded-lg border border-[#D8E0EF] bg-[#FAFBFD] space-y-2">
            <h3 className="text-xs font-bold text-[#17233D]">Create Full Backup</h3>
            <p className="text-[11px] text-[#667085]">
              Exports all {employees.length} employees, 22 locations, and all saved historical dates.
            </p>
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-2 px-4 py-2 bg-[#002671] text-white text-xs font-bold rounded-lg hover:bg-blue-900 shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export System Backup (JSON)</span>
            </button>
          </div>

          {/* Import Button */}
          <div className="p-4 rounded-lg border border-[#D8E0EF] bg-[#FAFBFD] space-y-2">
            <h3 className="text-xs font-bold text-[#17233D]">Restore from Backup</h3>
            <p className="text-[11px] text-[#667085]">
              Upload a previously exported MBE JSON backup file to restore records.
            </p>
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D8E0EF] text-xs font-bold text-[#17233D] rounded-lg hover:bg-slate-100 cursor-pointer shadow-2xs">
              <Upload className="w-3.5 h-3.5 text-[#002671]" />
              <span>Upload Backup File</span>
              <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Factory Reset to Default 169 Employees & 22 Locations */}
      <div className="bg-white rounded-xl border border-red-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-red-100 text-[#F04424]">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-red-900">
              Reset Database to Initial 169 Employees
            </h2>
            <p className="text-xs text-[#667085]">
              Restores the factory employee list (169 entries) and default 22 working locations.
            </p>
          </div>
        </div>

        {confirmReset ? (
          <div className="p-4 bg-red-50 border border-red-300 rounded-lg space-y-3">
            <p className="text-xs text-red-900 font-bold">
              Are you sure you want to reset all data? All newly added employees and saved attendance records will be cleared.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="px-4 py-1.5 bg-[#F04424] text-white text-xs font-bold rounded-md hover:bg-red-700 shadow-xs"
              >
                Yes, Reset Everything
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-4 py-1.5 bg-white border border-slate-300 text-slate-700 text-xs font-bold rounded-md hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-2 px-4 py-2 border border-red-300 bg-red-50 text-red-700 text-xs font-bold rounded-lg hover:bg-red-100 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Factory Database</span>
          </button>
        )}
      </div>

      {/* Corporate Information */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs flex items-center gap-4">
        <img
          src="./assets/mbe-symbol.jpeg"
          alt="MBE Logo"
          className="w-14 h-14 object-contain rounded-lg border border-[#D8E0EF] p-1 bg-white"
        />
        <div>
          <h3 className="font-extrabold text-sm text-[#002671]">
            MAA BAMLESHWARI ENTERPRISES (MBE)
          </h3>
          <p className="text-xs text-[#667085] mt-0.5">
            Workforce Attendance, Location Allocation & Daily Register System
          </p>
          <div className="text-[10px] text-slate-400 mt-1 font-mono">
            Colors: Royal Blue (#002671) • Accent Red (#F04424) • Background (#F4F7FC)
          </div>
        </div>
      </div>
    </div>
  );
};

