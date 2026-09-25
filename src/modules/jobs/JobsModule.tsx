import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { JobItem } from '../../types';
import { CheckCircle2, Sparkles, RefreshCw, Zap, Edit2, Trash2 } from 'lucide-react';

export const JobsModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { jobs, deleteJob, boostJob, renewJob } = useData();
  const sub = navigation.activeSubModule;

  const filteredJobs = jobs.filter((j) => {
    if (sub === 'jobs_pending') return j.status === 'Pending';
    if (sub === 'jobs_active') return j.status === 'Active';
    if (sub === 'jobs_featured') return j.status === 'Featured';
    if (sub === 'jobs_expired') return j.status === 'Expired';
    if (sub === 'jobs_rejected') return j.status === 'Rejected';
    if (sub === 'jobs_reported') return j.status === 'Reported';
    return true;
  });

  const getSubTitle = () => {
    switch (sub) {
      case 'jobs_pending':
        return { title: 'Jobs Pending Admin Approval', desc: 'New job postings submitted by employers awaiting verification' };
      case 'jobs_active':
        return { title: 'Active Live Job Listings', desc: 'Currently published jobs accepting candidate applications' };
      case 'jobs_featured':
        return { title: 'Featured & Boosted Job Ads', desc: 'Premium promoted job postings with top homepage placement' };
      case 'jobs_expired':
        return { title: 'Expired Job Postings', desc: 'Past application deadline date listings ready for renewal' };
      case 'jobs_rejected':
        return { title: 'Rejected Job Listings', desc: 'Job postings rejected due to guideline or salary policy violations' };
      case 'jobs_reported':
        return { title: 'Reported & Flagged Jobs', desc: 'Jobs reported by users for scam, phishing, or policy abuse' };
      default:
        return { title: 'All Portal Job Postings', desc: 'Complete master listing of all job posts across West Bengal' };
    }
  };

  const columns: Column<JobItem>[] = [
    {
      header: 'Job Title & Company',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.companyLogo} alt={row.company} className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-800" />
          <div>
            <h4 className="font-bold text-slate-100 flex items-center gap-1.5">
              {row.title}
              {row.status === 'Featured' && <Sparkles className="w-3.5 h-3.5 text-indigo-400" />}
            </h4>
            <p className="text-[11px] text-slate-400">{row.company} • {row.category}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Type & Location',
      cell: (row) => (
        <div>
          <span className="font-semibold text-slate-200">{row.type}</span>
          <p className="text-[11px] text-slate-400">{row.location}</p>
        </div>
      ),
    },
    {
      header: 'Salary Package',
      accessorKey: 'salary',
    },
    {
      header: 'Applications / Views',
      cell: (row) => (
        <div className="text-xs">
          <span className="font-bold text-indigo-400">{row.applicationsCount} Applied</span>
          <p className="text-[11px] text-slate-400">{row.viewsCount} Views</p>
        </div>
      ),
    },
    {
      header: 'Status',
      cell: (row) => {
        if (row.status === 'Active') return <Badge variant="emerald">Active</Badge>;
        if (row.status === 'Featured') return <Badge variant="indigo">Featured</Badge>;
        if (row.status === 'Pending') return <Badge variant="amber">Pending Approval</Badge>;
        if (row.status === 'Expired') return <Badge variant="slate">Expired</Badge>;
        if (row.status === 'Reported') return <Badge variant="rose">Reported ({row.reportCount})</Badge>;
        return <Badge variant="rose">Rejected</Badge>;
      },
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('edit_job');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            title="Edit Job"
          >
            <Edit2 className="w-4 h-4" />
          </button>

          {row.status === 'Pending' && (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('approve_job');
              }}
              className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
              title="Approve Job"
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}

          {row.status === 'Active' && (
            <button
              onClick={() => boostJob(row.id)}
              className="px-2 py-1 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 text-[11px] font-bold flex items-center gap-1"
              title="Feature / Boost Job"
            >
              <Zap className="w-3 h-3" /> Boost
            </button>
          )}

          {row.status === 'Expired' && (
            <button
              onClick={() => renewJob(row.id)}
              className="px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 text-[11px] font-bold flex items-center gap-1"
              title="Renew Job"
            >
              <RefreshCw className="w-3 h-3" /> Renew
            </button>
          )}

          <button
            onClick={() => deleteJob(row.id)}
            className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
            title="Delete Job"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const info = getSubTitle();

  return (
    <DataTable
      title={info.title}
      subtitle={info.desc}
      columns={columns}
      data={filteredJobs}
      onAddClick={() => setModalType('add_job')}
      addLabel="Post Job Listing"
      searchPlaceholder="Filter title, company, salary, location..."
    />
  );
};
