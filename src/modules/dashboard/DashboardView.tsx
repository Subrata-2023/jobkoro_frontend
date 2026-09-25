import React from 'react';
import { StatCard } from '../../components/ui/StatCard';
import {
  Users,
  Briefcase,
  FileSpreadsheet,
  IndianRupee,
  Sparkles,
  ArrowUpRight,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { mockChartData } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';

export const DashboardView: React.FC = () => {
  const { setNavigation, setSelectedModalItem, setModalType, adminUser } = useApp();
  const { users, jobs, applications, companies, activityLogs, payments } = useData();

  const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b'];

  const pendingJobsCount = jobs.filter((j) => j.status === 'Pending').length;
  const pendingCompanies = companies.filter((c) => c.status === 'Pending');
  const liveJobsCount = jobs.filter((j) => j.status === 'Active' || j.status === 'Featured').length;
  const seekersCount = users.filter((u) => u.role === 'Job Seeker' || u.type === 'job_seeker').length;
  const employersCount = users.filter((u) => u.role === 'Employer' || u.type === 'employer').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative p-6 rounded-3xl bg-gradient-to-r from-indigo-900/60 via-slate-900 to-slate-950 border border-indigo-500/20 overflow-hidden shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> KORMOSATHI EXECUTIVE DASHBOARD
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Welcome back, {adminUser?.name || 'Admin'} 👋
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Here is your live workforce database status. {pendingJobsCount} pending job approvals and {pendingCompanies.length} employer verification records require your attention.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setNavigation({ activeModule: 'jobs', activeSubModule: 'jobs_pending' })}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all"
            >
              <Briefcase className="w-4 h-4" />
              <span>Review Jobs ({pendingJobsCount})</span>
            </button>
            <button
              onClick={() => setNavigation({ activeModule: 'employers', activeSubModule: 'emp_pending' })}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-2 transition-all"
            >
              <UserCheck className="w-4 h-4 text-cyan-400" />
              <span>Verify Employers ({pendingCompanies.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Registered Users"
          value={users.length.toLocaleString()}
          change="+18.4% this month"
          isPositive={true}
          icon={<Users className="w-6 h-6 text-indigo-400" />}
          subtitle={`${seekersCount} Seekers • ${employersCount} Employers`}
          accentColor="from-indigo-500 to-purple-500"
        />
        <StatCard
          title="Active Live Jobs"
          value={liveJobsCount.toString()}
          change={`${pendingJobsCount} Pending Approval`}
          isPositive={true}
          icon={<Briefcase className="w-6 h-6 text-cyan-400" />}
          subtitle={`${jobs.filter(j => j.status === 'Featured').length} Featured Listings`}
          accentColor="from-cyan-500 to-blue-500"
        />
        <StatCard
          title="Total Applications"
          value={applications.length.toLocaleString()}
          change="+24.8% growth"
          isPositive={true}
          icon={<FileSpreadsheet className="w-6 h-6 text-emerald-400" />}
          subtitle={`${applications.filter(a => a.status === 'New').length} New Applications`}
          accentColor="from-emerald-500 to-teal-500"
        />
        <StatCard
          title="Monthly Platform Revenue"
          value="₹9,45,000"
          change="+32.1% YoY"
          isPositive={true}
          icon={<IndianRupee className="w-6 h-6 text-amber-400" />}
          subtitle={`${payments.length} Payments Processed`}
          accentColor="from-amber-500 to-orange-500"
        />
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: Applications & Jobs Trend */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                Applications & Job Velocity Trend
              </h2>
              <p className="text-xs text-slate-400">Weekly applicant volume vs live job postings</p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-[11px] font-semibold text-slate-300">
              Last 7 Days
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData.applicationsTrend}>
                <defs>
                  <linearGradient id="colorApp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorJobs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                  }}
                />
                <Area type="monotone" dataKey="applications" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorApp)" name="Applications" />
                <Area type="monotone" dataKey="jobs" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorJobs)" name="Job Posts" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 col: Revenue Breakdown Pie Chart */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-100">Revenue Breakdown</h2>
            <p className="text-xs text-slate-400">By plan package tiers</p>
          </div>

          <div className="h-52 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockChartData.revenueDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockChartData.revenueDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                  }}
                  formatter={(val: any) => `₹${val.toLocaleString()}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            {mockChartData.revenueDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                  <span className="text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-100">₹{(item.value / 1000).toFixed(0)}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Pending Actions & System Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Approval List */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-400" />
              <h2 className="text-base font-bold text-slate-100">Pending Employer Verifications</h2>
            </div>
            <button
              onClick={() => setNavigation({ activeModule: 'employers', activeSubModule: 'emp_pending' })}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1"
            >
              View All ({pendingCompanies.length}) <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {pendingCompanies.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No employer verification documents pending review.</p>
            ) : (
              pendingCompanies.slice(0, 3).map((comp) => (
                <div key={comp.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={comp.logo || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=100'}
                      alt={comp.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-100">{comp.name}</h4>
                      <p className="text-[11px] text-slate-400">GST/Tax: {comp.taxId || 'Submitted'} • {comp.location}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedModalItem(comp);
                      setModalType('verify_company');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 text-xs font-bold border border-amber-500/30 transition-all"
                  >
                    Review Docs
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Live System Activity Trail */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              Recent Admin Activity
            </h2>
            <button
              onClick={() => setNavigation({ activeModule: 'administration', activeSubModule: 'adm_logs' })}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1"
            >
              Full Log <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {activityLogs.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No activity logs recorded yet.</p>
            ) : (
              activityLogs.slice(0, 4).map((log) => (
                <div key={log.id} className="flex items-start gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5" />
                  <div>
                    <p className="text-slate-200 font-medium">
                      <strong className="text-white">{log.user}</strong>: {' '}
                      <span className="text-indigo-400 font-semibold">{log.action}</span>
                    </p>
                    <span className="text-[10px] text-slate-400">{log.timestamp} • IP: {log.ipAddress}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
