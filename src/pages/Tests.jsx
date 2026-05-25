import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, Plus, X } from 'lucide-react';
import DataTable from '../components/DataTable';
import { testsData, sectors, difficulties } from '../data/dummy';
import clsx from 'clsx';

export default function Tests({ onNavigate }) {
  const [search, setSearch] = useState('');
  const [filterSector, setFilterSector] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return testsData.filter(t => {
      const matchSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.subject.toLowerCase().includes(search.toLowerCase()) ||
        t.topic.toLowerCase().includes(search.toLowerCase());
      const matchSector = !filterSector || t.sector === filterSector;
      const matchDiff = !filterDifficulty || t.difficulty === filterDifficulty;
      return matchSearch && matchSector && matchDiff;
    });
  }, [search, filterSector, filterDifficulty]);

  const handleClear = () => {
    setSearch('');
    setFilterSector('');
    setFilterDifficulty('');
    setPage(1);
  };

  const hasFilters = search || filterSector || filterDifficulty;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm">{filtered.length} tests found</p>
        </div>
        <button
          onClick={() => onNavigate('addtest')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all shadow-lg shadow-brand-600/20"
        >
          <Plus size={15} />
          Add Test
        </button>
      </div>

      {/* Search & Filters */}
      <div className="glass rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-3 py-2 focus-within:border-brand-600/50 transition-colors">
            <Search size={14} className="text-slate-500 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by name, subject, or topic..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="bg-transparent outline-none text-slate-200 placeholder-slate-600 text-sm w-full"
            />
            {search && (
              <button onClick={() => setSearch('')} className="text-slate-500 hover:text-slate-300">
                <X size={13} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(s => !s)}
            className={clsx(
              'flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all',
              showFilters
                ? 'bg-brand-600/20 border-brand-600/40 text-brand-400'
                : 'bg-white/5 border-white/8 text-slate-400 hover:text-white'
            )}
          >
            <SlidersHorizontal size={14} />
            Filters
            {hasFilters && <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />}
          </button>
          {hasFilters && (
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400 transition-colors"
            >
              <X size={12} />
              Clear
            </button>
          )}
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-3 pt-1 animate-fade-in">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500 font-mono">Sector</label>
              <select
                value={filterSector}
                onChange={e => { setFilterSector(e.target.value); setPage(1); }}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-slate-300 outline-none focus:border-brand-600/50 transition-colors appearance-none pr-7"
              >
                <option value="" className="bg-[#14161e]">All Sectors</option>
                {sectors.map(s => <option key={s} value={s} className="bg-[#14161e]">{s}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500 font-mono">Difficulty</label>
              <select
                value={filterDifficulty}
                onChange={e => { setFilterDifficulty(e.target.value); setPage(1); }}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-slate-300 outline-none focus:border-brand-600/50 transition-colors appearance-none pr-7"
              >
                <option value="" className="bg-[#14161e]">All Difficulties</option>
                {difficulties.map(d => <option key={d} value={d} className="bg-[#14161e]">{d}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <DataTable
        data={filtered}
        page={page}
        setPage={setPage}
        onEdit={(row) => alert(`Edit: ${row.name}`)}
        onDelete={(row) => alert(`Delete: ${row.name}`)}
        onView={(row) => alert(`View: ${row.name}`)}
      />
    </div>
  );
}
