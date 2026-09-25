import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/ui/StatCard';
import {
  Users,
  Briefcase,
  Building2,
  FileSpreadsheet,
  IndianRupee,
  Download,
  Calendar,
  BarChart2,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts';
import { mockChartData } from '../../data/mockData';

import { useData } from '../../context/DataContext';

export const ReportsModule: React.FC = () => {
  const { navigation } = useApp();
  const { jobs, companies, applications, users, payments } = useData();
  const sub = navigation.activeSubModule;
  const [timeRange, setTimeRange] = useState('Last 6 Months');

  const getReportMeta = () => {
    switch (sub) {
      case 'rpt_jobs':
        return {
          title: 'Job Postings Performance Analytics',
          subtitle: 'Posting rates, category distributions, and job fill velocity',
          kpis: [
            { title: 'Total Jobs Posted', val: jobs.length.toString(), change: '+14%', icon: <Briefcase className="w-5 h-5 text-indigo-400" /> },
            { title: 'Active Live Jobs', val: jobs.filter(j => j.status === 'Active' || j.status === 'Featured').length.toString(), change: '+5.2%', icon: <TrendingUp className="w-5 h-5 text-emerald-400" /> },
            { title: 'Pending Approval', val: jobs.filter(j => j.status === 'Pending').length.toString(), change: 'Queue', icon: <Calendar className="w-5 h-5 text-cyan-400" /> },
          ],
        };
      case 'rpt_companies':
        return {
          title: 'Company Hiring Trends Report',
          subtitle: 'Top hiring corporate employers and recruiter activity metrics',
          kpis: [
            { title: 'Active Hiring Companies', val: companies.length.toString(), change: '+12%', icon: <Building2 className="w-5 h-5 text-indigo-400" /> },
            { title: 'Verified Companies', val: companies.filter(c => c.status === 'Verified').length.toString(), change: 'Verified', icon: <TrendingUp className="w-5 h-5 text-emerald-400" /> },
            { title: 'Pending Verification', val: companies.filter(c => c.status === 'Pending').length.toString(), change: 'Queue', icon: <BarChart2 className="w-5 h-5 text-amber-400" /> },
          ],
        };
      case 'rpt_applications':
        return {
          title: 'Application Conversion Funnel Report',
          subtitle: 'Candidate drop-offs, application velocity, and interview success rates',
          kpis: [
            { title: 'Total Applications', val: applications.length.toString(), change: '+24%', icon: <FileSpreadsheet className="w-5 h-5 text-emerald-400" /> },
            { title: 'New Applications', val: applications.filter(a => a.status === 'New').length.toString(), change: 'New', icon: <TrendingUp className="w-5 h-5 text-indigo-400" /> },
            { title: 'Shortlisted Candidates', val: applications.filter(a => a.status === 'Shortlisted' || a.status === 'Selected').length.toString(), change: 'Selected', icon: <BarChart2 className="w-5 h-5 text-cyan-400" /> },
          ],
        };
      case 'rpt_revenue':
        return {
          title: 'Financial & Revenue Growth Report',
          subtitle: 'Subscription packages breakdown, recurring revenue, and transaction logs',
          kpis: [
            { title: 'Processed Payments', val: payments.length.toString(), change: '+34.5%', icon: <IndianRupee className="w-5 h-5 text-amber-400" /> },
            { title: 'Monthly Recurring (MRR)', val: '₹9,45,000', change: '+18.2%', icon: <TrendingUp className="w-5 h-5 text-emerald-400" /> },
            { title: 'Successful Transactions', val: payments.filter(p => p.status === 'Completed').length.toString(), change: 'Completed', icon: <BarChart2 className="w-5 h-5 text-indigo-400" /> },
          ],
        };
      default:
        return {
          title: 'User Demographics & Growth Report',
          subtitle: 'Registration growth trends, seeker vs employer ratio, active user retention',
          kpis: [
            { title: 'Total Users Registered', val: users.length.toString(), change: '+22.4%', icon: <Users className="w-5 h-5 text-indigo-400" /> },
            { title: 'Job Seekers', val: users.filter(u => u.role === 'Job Seeker' || u.type === 'job_seeker').length.toString(), change: 'Seekers', icon: <Users className="w-5 h-5 text-cyan-400" /> },
            { title: 'Employer Accounts', val: users.filter(u => u.role === 'Employer' || u.type === 'employer').length.toString(), change: 'Employers', icon: <Building2 className="w-5 h-5 text-emerald-400" /> },
          ],
        };
    }
  };

  const meta = getReportMeta();

  return (
    <div className="space-y-6">
      {/* Top Header & Range Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-slate-100">{meta.title}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{meta.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500"
          >
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 6 Months</option>
            <option>Year 2026</option>
          </select>

          <button
            onClick={() => alert(`Downloading ${meta.title} PDF report...`)}
            className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
          >
            <Download className="w-4 h-4" /> Download PDF Report
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {meta.kpis.map((kpi, idx) => (
          <StatCard
            key={idx}
            title={kpi.title}
            value={kpi.val}
            change={kpi.change}
            icon={kpi.icon}
            subtitle={`Filter: ${timeRange}`}
          />
        ))}
      </div>

      {/* Main Analytical Chart */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-100">Growth Trajectory ({timeRange})</h3>
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 font-bold text-[11px]">
            Verified Analytics Data
          </span>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockChartData.userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#f8fafc',
                }}
              />
              <Line type="monotone" dataKey="jobSeekers" stroke="#6366f1" strokeWidth={3} name="Job Seekers" />
              <Line type="monotone" dataKey="employers" stroke="#06b6d4" strokeWidth={3} name="Employers" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
