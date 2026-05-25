import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';

const pageTitles = {
  dashboard: { title: 'Dashboard', subtitle: 'Platform overview & key metrics' },
  tests: { title: 'Test Management', subtitle: 'Manage and organize all tests' },
  addtest: { title: 'Add Test', subtitle: 'Create a new test with questions' },
  upload: { title: 'Bulk Upload', subtitle: 'Upload tests via CSV or XLS' },
  analytics: { title: 'Analytics', subtitle: 'Deep insights & performance data' },
};

export default function Navbar({ activePage, onMenuToggle }) {
  const { title, subtitle } = pageTitles[activePage] || pageTitles.dashboard;

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-surface-1/80 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="font-display font-bold text-white text-lg leading-tight">{title}</h1>
          <p className="text-xs text-slate-500 hidden sm:block">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-3 py-2 text-sm text-slate-400 w-52 focus-within:border-brand-600/50 transition-colors">
          <Search size={14} className="flex-shrink-0" />
          <input
            type="text"
            placeholder="Quick search..."
            className="bg-transparent outline-none text-slate-300 placeholder-slate-600 text-sm w-full"
          />
        </div>

        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors border border-white/8">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-500" />
        </button>

        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
          A
        </div>
      </div>
    </header>
  );
}
