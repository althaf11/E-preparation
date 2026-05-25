import React from 'react';
import {
  LayoutDashboard, FileText, PlusCircle, Upload, BarChart3,
  GraduationCap, ChevronRight, Zap
} from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tests', label: 'Test Management', icon: FileText },
  { id: 'addtest', label: 'Add Test', icon: PlusCircle },
  { id: 'upload', label: 'Bulk Upload', icon: Upload },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export default function Sidebar({ activePage, onNavigate, collapsed, onToggle }) {
  return (
    <aside
      className={clsx(
        'fixed top-0 left-0 h-screen z-40 flex flex-col transition-all duration-300 ease-in-out',
        'bg-surface-1 border-r border-white/5',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className={clsx(
        'flex items-center h-16 px-4 border-b border-white/5 flex-shrink-0',
        collapsed ? 'justify-center' : 'justify-between'
      )}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center flex-shrink-0 glow-brand">
            <Zap size={16} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <p className="font-display font-bold text-sm text-white leading-none">E-Prep</p>
              <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Admin Portal</p>
            </div>
          )}
        </div>
        {!collapsed && (
          <button
            onClick={onToggle}
            className="w-6 h-6 rounded flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ChevronRight size={14} className="rotate-180" />
          </button>
        )}
      </div>

      {collapsed && (
        <button
          onClick={onToggle}
          className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center shadow-lg"
        >
          <ChevronRight size={12} className="text-white" />
        </button>
      )}

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest px-2 mb-3">Navigation</p>
        )}
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={clsx(
                'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
                collapsed ? 'justify-center' : '',
                isActive
                  ? 'bg-brand-600/20 text-brand-400 border border-brand-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              )}
              title={collapsed ? label : undefined}
            >
              <Icon size={17} className={isActive ? 'text-brand-400' : ''} />
              {!collapsed && <span>{label}</span>}
              {!collapsed && isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              A
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Admin User</p>
              <p className="text-xs text-slate-500 truncate">admin@eprep.io</p>
            </div>
          </div>
        </div>
      )}
      {collapsed && (
        <div className="p-3 border-t border-white/5 flex justify-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
            A
          </div>
        </div>
      )}
    </aside>
  );
}
