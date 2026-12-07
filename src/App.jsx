import React, { useState } from 'react';
import { WorkforceProvider, useWorkforce } from './context/WorkforceContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';

// Pages
import { Dashboard } from './pages/Dashboard';
import { Attendance } from './pages/Attendance';
import { Allocation } from './pages/Allocation';
import { DailyRegister } from './pages/DailyRegister';
import { EmploymentDetails } from './pages/EmploymentDetails';
import { Employees } from './pages/Employees';
import { Locations } from './pages/Locations';
import { DailyHistory } from './pages/DailyHistory';
import { Settings } from './pages/Settings';

const AppContent = () => {
  const { loading } = useWorkforce();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F7FC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl border border-[#D8E0EF] shadow-lg text-center space-y-4 max-w-sm w-full">
          <img
            src="./assets/mbe-symbol.jpeg"
            alt="MBE"
            className="w-16 h-16 mx-auto object-contain animate-pulse"
          />
          <div>
            <h2 className="font-extrabold text-base text-[#002671] tracking-wider uppercase">
              Maa Bamleshwari Enterprises
            </h2>
            <p className="text-xs text-[#667085] mt-1">
              Loading unified database & locations...
            </p>
          </div>
          <div className="w-full bg-[#EAF0FA] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#002671] h-full w-2/3 animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'attendance':
        return <Attendance setActiveTab={setActiveTab} />;
      case 'allocation':
        return <Allocation setActiveTab={setActiveTab} />;
      case 'register':
        return <DailyRegister setActiveTab={setActiveTab} />;
      case 'employment-details':
        return <EmploymentDetails />;
      case 'employees':
        return <Employees />;
      case 'locations':
        return <Locations />;
      case 'history':
        return <DailyHistory setActiveTab={setActiveTab} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC]">
      {/* Top Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Content Viewport */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-6 lg:p-8">
          {renderActivePage()}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export function App() {
  return (
    <WorkforceProvider>
      <AppContent />
    </WorkforceProvider>
  );
}

export default App;

