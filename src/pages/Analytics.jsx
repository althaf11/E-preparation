import React, { useState } from 'react';
import { Trophy, Target, TrendingUp, School } from 'lucide-react';
import { CompletionRateChart, AvgScoreChart, AttemptsBarChart } from '../components/Charts';
import { analyticsData, attemptsByBranch } from '../data/dummy';
import clsx from 'clsx';

const BRANCH_COLORS = {
  CSE: 'bg-brand-600',
  ECE: 'bg-purple-600',
  ME: 'bg-emerald-600',
  EEE: 'bg-amber-600',
  Civil: 'bg-pink-600',
  Other: 'bg-blue-600',
};

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('overview');
  const maxAttempts = Math.max(...analyticsData.mostAttempted.map(t => t.attempts));
  const maxCollegeAttempts = Math.max(...analyticsData.collegeWise.map(c => c.attempts));
  const maxBranchValue = Math.max(...attemptsByBranch.map(b => b.value));
  const totalBranchAttempts = attemptsByBranch.reduce((s, b) => s + b.value, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Tabs */}
      <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1 w-fit">
        {['overview', 'tests', 'institutions'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              'px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all',
              activeTab === tab ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-5 animate-fade-in">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Attempts', value: '18,430', icon: TrendingUp, color: 'text-brand-400', bg: 'bg-brand-600/20' },
              { label: 'Avg Completion', value: '84.6%', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
              { label: 'Avg Score', value: '68.3%', icon: Trophy, color: 'text-amber-400', bg: 'bg-amber-500/20' },
              { label: 'Institutions', value: '47', icon: School, color: 'text-purple-400', bg: 'bg-purple-500/20' },
            ].map((item, i) => (
              <div key={i} className="glass rounded-xl p-4 flex items-center gap-3 animate-slide-up" style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}>
                <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={18} className={item.color} />
                </div>
                <div>
                  <p className={`text-xl font-display font-bold ${item.color}`}>{item.value}</p>
                  <p className="text-xs text-slate-500">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Completion Rate + Avg Score Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="glass rounded-xl p-5 animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-slate-200">Completion Rate Trend</h3>
                <p className="text-xs text-slate-500 mt-0.5">Monthly completion % across all tests</p>
              </div>
              <CompletionRateChart data={analyticsData.completionRates} />
            </div>
            <div className="glass rounded-xl p-5 animate-slide-up" style={{ animationDelay: '150ms', animationFillMode: 'both' }}>
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-slate-200">Average Score Trend</h3>
                <p className="text-xs text-slate-500 mt-0.5">Monthly average score across all tests</p>
              </div>
              <AvgScoreChart data={analyticsData.avgScores} />
            </div>
          </div>
        </div>
      )}

      {/* Tests Tab */}
      {activeTab === 'tests' && (
        <div className="space-y-5 animate-fade-in">
          <div className="glass rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/5 flex items-center gap-2">
              <Trophy size={15} className="text-amber-400" />
              <h3 className="text-sm font-semibold text-slate-200">Most Attempted Tests</h3>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {analyticsData.mostAttempted.map((test, i) => (
                <div key={i} className="px-5 py-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-start justify-between mb-2.5">
                    <div className="flex items-center gap-3">
                      <span className={clsx(
                        'w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold font-mono',
                        i === 0 ? 'bg-amber-500/20 text-amber-400' :
                        i === 1 ? 'bg-slate-400/20 text-slate-300' :
                        i === 2 ? 'bg-orange-800/20 text-orange-500' :
                        'bg-white/5 text-slate-500'
                      )}>
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{test.name}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs text-slate-500">{test.attempts.toLocaleString()} attempts</span>
                          <span className="text-xs text-emerald-400">{test.completionRate}% completion</span>
                          <span className="text-xs text-brand-400">{test.avgScore}% avg score</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-600 to-purple-500 transition-all duration-500"
                      style={{ width: `${(test.attempts / maxAttempts) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Branch-wise */}
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-5">
              <h3 className="text-sm font-semibold text-slate-200">Branch-wise Attempts</h3>
              <span className="text-xs font-mono text-slate-500">{totalBranchAttempts.toLocaleString()} total</span>
            </div>
            <div className="space-y-3">
              {attemptsByBranch.map((branch, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400 w-10 flex-shrink-0">{branch.name}</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(branch.value / maxBranchValue) * 100}%`,
                        background: branch.color,
                      }}
                    />
                  </div>
                  <span className="text-xs font-mono text-slate-400 w-16 text-right flex-shrink-0">
                    {branch.value.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-600 w-10 text-right flex-shrink-0">
                    {((branch.value / totalBranchAttempts) * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Institutions Tab */}
      {activeTab === 'institutions' && (
        <div className="space-y-5 animate-fade-in">
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-5">
              <School size={15} className="text-brand-400" />
              <h3 className="text-sm font-semibold text-slate-200">College-wise Performance</h3>
            </div>
            <div className="space-y-4">
              {analyticsData.collegeWise.map((college, i) => (
                <div key={i} className="p-4 bg-white/[0.02] border border-white/[0.05] rounded-xl hover:border-brand-600/20 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-600/20 flex items-center justify-center text-xs font-bold text-brand-400 font-mono">
                        #{i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-200">{college.college}</p>
                        <p className="text-xs text-slate-500">{college.attempts.toLocaleString()} total attempts</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-display font-bold text-emerald-400">{college.avgScore}%</p>
                      <p className="text-xs text-slate-500">avg score</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Attempts</p>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-brand-500"
                          style={{ width: `${(college.attempts / maxCollegeAttempts) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Avg Score</p>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${college.avgScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* College attempts bar chart */}
          <div className="glass rounded-xl p-5 animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-slate-200">Attempts Distribution</h3>
              <p className="text-xs text-slate-500 mt-0.5">Visual breakdown of attempt counts per institution</p>
            </div>
            <AttemptsBarChart data={analyticsData.collegeWise.map(c => ({ college: c.college.split(' ')[0], attempts: c.attempts }))} />
          </div>
        </div>
      )}
    </div>
  );
}
