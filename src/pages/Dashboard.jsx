import React from 'react';
import { BookOpen, Users, TrendingUp, Trophy } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { AttemptsBarChart, BranchPieChart, AttemptsLineChart } from '../components/Charts';
import { statsData, attemptsByCollege, attemptsByBranch, attemptsOverTime } from '../data/dummy';

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Tests"
          value={statsData.totalTests}
          icon={BookOpen}
          iconBg="bg-brand-600"
          trend="up"
          trendValue="+12%"
          delay={0}
        />
        <StatsCard
          title="Total Attempts"
          value={statsData.totalAttempts}
          icon={TrendingUp}
          iconBg="bg-purple-600"
          trend="up"
          trendValue="+23%"
          delay={80}
        />
        <StatsCard
          title="Active Users"
          value={statsData.activeUsers}
          icon={Users}
          iconBg="bg-emerald-600"
          trend="up"
          trendValue="+8%"
          delay={160}
        />
        <StatsCard
          title="Most Attempted"
          value={statsData.mostAttemptedTest}
          icon={Trophy}
          iconBg="bg-amber-600"
          subtitle="4,200 attempts"
          delay={240}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar Chart */}
        <div className="lg:col-span-2 glass rounded-xl p-5 animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-slate-200">Attempts by College</h2>
            <p className="text-xs text-slate-500 mt-0.5">Total test attempts across top institutions</p>
          </div>
          <AttemptsBarChart data={attemptsByCollege} />
        </div>

        {/* Pie Chart */}
        <div className="glass rounded-xl p-5 animate-slide-up" style={{ animationDelay: '150ms', animationFillMode: 'both' }}>
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-slate-200">Attempts by Branch</h2>
            <p className="text-xs text-slate-500 mt-0.5">Distribution across engineering branches</p>
          </div>
          <BranchPieChart data={attemptsByBranch} />
        </div>
      </div>

      {/* Line Chart */}
      <div className="glass rounded-xl p-5 animate-slide-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-200">Attempts Over Time</h2>
            <p className="text-xs text-slate-500 mt-0.5">Monthly attempt trends across the platform</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            +308% YoY
          </div>
        </div>
        <AttemptsLineChart data={attemptsOverTime} />
      </div>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Avg. Completion Rate', value: '84.6%', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Avg. Score', value: '68.3%', color: 'text-brand-400', bg: 'bg-brand-600/10' },
          { label: 'Tests Added This Month', value: '24', color: 'text-purple-400', bg: 'bg-purple-500/10' },
        ].map((item, i) => (
          <div key={i} className="glass rounded-xl p-4 flex items-center gap-4 animate-slide-up" style={{ animationDelay: `${250 + i * 50}ms`, animationFillMode: 'both' }}>
            <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center`}>
              <span className={`text-lg font-display font-bold ${item.color}`}>{item.value.charAt(0)}</span>
            </div>
            <div>
              <p className={`text-lg font-display font-bold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-slate-500">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
