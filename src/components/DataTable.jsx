import React from 'react';
import { Edit2, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

const difficultyStyles = {
  Easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Hard: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function DataTable({ data, onEdit, onDelete, onView, page, setPage, pageSize = 8 }) {
  const totalPages = Math.ceil(data.length / pageSize);
  const paginated = data.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider">#</th>
              <th className="text-left px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider">Test Name</th>
              <th className="text-left px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider hidden md:table-cell">Sector</th>
              <th className="text-left px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider hidden lg:table-cell">Subject</th>
              <th className="text-left px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider hidden lg:table-cell">Topic</th>
              <th className="text-left px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider">Difficulty</th>
              <th className="text-left px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider hidden sm:table-cell">Attempts</th>
              <th className="text-right px-5 py-3.5 text-xs font-mono text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((row, idx) => (
              <tr
                key={row.id}
                className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group"
              >
                <td className="px-5 py-3.5 text-slate-600 font-mono text-xs">
                  {(page - 1) * pageSize + idx + 1}
                </td>
                <td className="px-5 py-3.5">
                  <span className="font-medium text-slate-200 group-hover:text-white transition-colors">
                    {row.name}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-400 hidden md:table-cell">{row.sector}</td>
                <td className="px-5 py-3.5 text-slate-400 hidden lg:table-cell">{row.subject}</td>
                <td className="px-5 py-3.5 text-slate-400 hidden lg:table-cell">{row.topic}</td>
                <td className="px-5 py-3.5">
                  <span className={clsx(
                    'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border',
                    difficultyStyles[row.difficulty]
                  )}>
                    {row.difficulty}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-300 font-mono text-xs hidden sm:table-cell">
                  {row.attempts.toLocaleString()}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView?.(row)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-brand-400 hover:bg-brand-600/10 transition-all"
                    >
                      <Eye size={13} />
                    </button>
                    <button
                      onClick={() => onEdit?.(row)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-amber-400 hover:bg-amber-500/10 transition-all"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => onDelete?.(row)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3.5 border-t border-white/5">
        <p className="text-xs text-slate-500">
          Showing <span className="text-slate-300">{(page - 1) * pageSize + 1}</span>–<span className="text-slate-300">{Math.min(page * pageSize, data.length)}</span> of <span className="text-slate-300">{data.length}</span>
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={14} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={clsx(
                'w-7 h-7 rounded-lg text-xs font-medium transition-all',
                p === page
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
