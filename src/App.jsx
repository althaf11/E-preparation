import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Tests from './pages/Tests';
import AddTest from './pages/AddTest';
import Upload from './pages/Upload';
import Analytics from './pages/Analytics';
import clsx from 'clsx';

const pages = {
  dashboard: Dashboard,
  tests: Tests,
  addtest: AddTest,
  upload: Upload,
  analytics: Analytics,
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const PageComponent = pages[activePage] || Dashboard;

  const handleNavigate = (page) => {
    setActivePage(page);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-surface-0 flex">
      {/* Mobile Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar — desktop always visible, mobile slide-in */}
      <div className={clsx(
        'md:block transition-transform duration-300',
        mobileSidebarOpen ? 'block' : 'hidden md:block'
      )}>
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(c => !c)}
        />
      </div>

      {/* Main */}
      <div
        className={clsx(
          'flex-1 flex flex-col min-h-screen transition-all duration-300',
          sidebarCollapsed ? 'md:ml-16' : 'md:ml-60'
        )}
      >
        <Navbar
          activePage={activePage}
          onMenuToggle={() => setMobileSidebarOpen(o => !o)}
        />
        <main className="flex-1 p-5 md:p-6 overflow-auto">
          <PageComponent onNavigate={handleNavigate} />
        </main>
      </div>
    </div>
  );
}
