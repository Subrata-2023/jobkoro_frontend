import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { ApplicationItem } from '../../types';
import {
  Eye,
  Calendar,
  CheckCircle2,
  Plus,
  RefreshCw,
  Download,
  FileText,
  Edit3,
  Trash2,
  ExternalLink,
  UserCheck,
} from 'lucide-react';

export const ApplicationsModule: React.FC = () => {
  const { navigation, setNavigation, setSelectedModalItem, setModalType } = useApp();
  const {
    applications,
    applicationCounts,
    applicationsLoading,
    fetchApplications,
    updateApplicationStatus,
  } = useData();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const sub = navigation.activeSubModule;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchApplications();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const handleExportCSV = () => {
    if (!filteredApps.length) return;
    const headers = [
      'Application ID',
      'Candidate Name',
      'Candidate Email',
      'Candidate Phone',
      'Applied Job',
      'Company',
      'Experience',
      'Expected Salary',
      'Pipeline Stage',
      'Applied Date',
      'Resume URL',
    ];

    const rows = filteredApps.map((a) => [
      `"${a.id}"`,
      `"${a.candidateName.replace(/"/g, '""')}"`,
      `"${a.candidateEmail}"`,
      `"${a.candidatePhone || ''}"`,
      `"${a.jobTitle.replace(/"/g, '""')}"`,
      `"${a.company.replace(/"/g, '""')}"`,
      `"${a.experience}"`,
      `"${a.expectedSalary}"`,
      `"${a.status}"`,
      `"${a.appliedDate}"`,
      `"${a.resumeUrl || ''}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `jobkoro_applications_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredApps = applications.filter((a) => {
    if (sub === 'app_new') return a.status === 'New';
    if (sub === 'app_shortlisted') return a.status === 'Shortlisted';
    if (sub === 'app_interviews') return a.status === 'Interview';
    if (sub === 'app_selected') return a.status === 'Selected';
    if (sub === 'app_rejected') return a.status === 'Rejected';
    return true; // app_all
  });

  const getSubTitle = () => {
    switch (sub) {
      case 'app_new':
        return { title: 'New Unread Candidate Submissions', desc: 'Fresh job applications submitted and awaiting initial review' };
      case 'app_shortlisted':
        return { title: 'Shortlisted Candidates', desc: 'Candidates approved through initial screening ready for interviews' };
      case 'app_interviews':
        return { title: 'Scheduled Interview Stage', desc: 'Candidates with active interview rounds in progress' };
      case 'app_selected':
        return { title: 'Hired & Selected Candidates', desc: 'Candidates offered positions or successfully hired' };
      case 'app_rejected':
        return { title: 'Declined Applications', desc: 'Archived job applications that did not meet criteria' };
      default:
        return { title: 'All Submitted Job Applications', desc: 'Live candidate application pipeline synced with MySQL database' };
    }
  };

  // Dynamic counts straight from database counts API or state
  const counts = {
    all: applicationCounts.all || applications.length,
    new: applicationCounts.new || applications.filter((a) => a.status === 'New').length,
    shortlisted: applicationCounts.shortlisted || applications.filter((a) => a.status === 'Shortlisted').length,
    interview: applicationCounts.interview || applications.filter((a) => a.status === 'Interview').length,
    selected: applicationCounts.selected || applications.filter((a) => a.status === 'Selected').length,
    rejected: applicationCounts.rejected || applications.filter((a) => a.status === 'Rejected').length,
  };

  const setStageFilter = (subModule: string) => {
    setNavigation({
      ...navigation,
      activeSubModule: subModule,
    });
  };

  const columns: Column<ApplicationItem>[] = [
    {
      header: 'Candidate / Applicant',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.candidateAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
            alt={row.candidateName}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-800 shadow"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150';
            }}
          />
          <div>
            <h4 className="font-bold text-slate-100 hover:text-indigo-400 transition-colors cursor-pointer"
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('view_application');
              }}
            >
              {row.candidateName}
            </h4>
            <p className="text-[11px] text-slate-400">{row.candidateEmail}</p>
            {row.candidatePhone && <p className="text-[10px] text-slate-500">{row.candidatePhone}</p>}
          </div>
        </div>
      ),
    },
    {
      header: 'Applied Position',
      cell: (row) => (
        <div>
          <span className="font-bold text-indigo-400">{row.jobTitle}</span>
          <p className="text-[11px] text-slate-400 font-medium">{row.company}</p>
        </div>
      ),
    },
    {
      header: 'Experience / Expected',
      cell: (row) => (
        <div>
          <span className="font-semibold text-slate-200">{row.experience}</span>
          <p className="text-[11px] text-emerald-400 font-bold">{row.expectedSalary}</p>
        </div>
      ),
    },
    {
      header: 'Resume',
      cell: (row) => (
        <div>
          {row.resumeUrl ? (
            <a
              href={row.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-xs font-semibold border border-indigo-500/20 transition-all hover:scale-105"
              title="Open Resume Document"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              <span>Resume</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          ) : (
            <span className="text-xs text-slate-500 italic">No File</span>
          )}
        </div>
      ),
    },
    {
      header: 'Applied Date',
      accessorKey: 'appliedDate',
      cell: (row) => <span className="text-xs text-slate-300 font-mono">{row.appliedDate}</span>,
    },
    {
      header: 'Pipeline Stage',
      cell: (row) => {
        if (row.status === 'New') return <Badge variant="emerald">New</Badge>;
        if (row.status === 'Shortlisted') return <Badge variant="amber">Shortlisted</Badge>;
        if (row.status === 'Interview') return <Badge variant="cyan">Interview</Badge>;
        if (row.status === 'Selected') return <Badge variant="indigo">Selected / Hired</Badge>;
        return <Badge variant="rose">Rejected</Badge>;
      },
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-1.5">
          {/* View Details */}
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('view_application');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="View Application Details"
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Edit Application */}
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('edit_application');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600/30 text-slate-300 hover:text-indigo-300 transition-colors"
            title="Edit Candidate & Application"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          {/* Quick Stage Progression */}
          {row.status === 'New' && (
            <button
              onClick={() => updateApplicationStatus(row.id, 'Shortlisted')}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-[11px] border border-amber-500/30 flex items-center gap-1 hover:bg-amber-500/30 transition-all"
              title="Advance to Shortlisted"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Shortlist</span>
            </button>
          )}

          {row.status === 'Shortlisted' && (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('schedule_interview');
              }}
              className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 font-bold text-[11px] border border-cyan-500/30 flex items-center gap-1 hover:bg-cyan-500/30 transition-all"
              title="Schedule Candidate Interview"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Interview</span>
            </button>
          )}

          {row.status === 'Interview' && (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('select_candidate');
              }}
              className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold text-[11px] flex items-center gap-1 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all"
              title="Offer Position & Hire"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Hire</span>
            </button>
          )}

          {/* Delete Action */}
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('delete_application');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
            title="Delete Application"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  const info = getSubTitle();

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <span>Candidate Application Pipeline</span>
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Database
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage submissions, review uploaded resumes, schedule interviews, and track candidate hiring stages.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Refresh live DB button */}
          <button
            onClick={handleRefresh}
            disabled={isRefreshing || applicationsLoading}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all border border-slate-700 disabled:opacity-50"
            title="Sync latest applications from database"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing || applicationsLoading ? 'animate-spin text-indigo-400' : ''}`} />
            <span>Sync DB</span>
          </button>

          {/* Export CSV button */}
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all border border-slate-700"
            title="Download CSV export of applications"
          >
            <Download className="w-3.5 h-3.5 text-slate-300" />
            <span>Export CSV</span>
          </button>

          {/* Add Application primary button */}
          <button
            onClick={() => {
              setSelectedModalItem(null);
              setModalType('add_application');
            }}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Application</span>
          </button>
        </div>
      </div>

      {/* Dynamic Pipeline Stage Count Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* All */}
        <div
          onClick={() => setStageFilter('app_all')}
          className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-center hover:scale-[1.02] ${
            sub === 'app_all' || !sub
              ? 'bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/20 shadow-lg shadow-indigo-950/50'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">All Pipeline</span>
          <p className="text-2xl font-black text-indigo-400 mt-0.5">{counts.all}</p>
        </div>

        {/* New */}
        <div
          onClick={() => setStageFilter('app_new')}
          className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-center hover:scale-[1.02] ${
            sub === 'app_new'
              ? 'bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg shadow-emerald-950/50'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">New</span>
          <p className="text-2xl font-black text-emerald-400 mt-0.5">{counts.new}</p>
        </div>

        {/* Shortlisted */}
        <div
          onClick={() => setStageFilter('app_shortlisted')}
          className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-center hover:scale-[1.02] ${
            sub === 'app_shortlisted'
              ? 'bg-amber-950/40 border-amber-500 ring-2 ring-amber-500/20 shadow-lg shadow-amber-950/50'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Shortlisted</span>
          <p className="text-2xl font-black text-amber-400 mt-0.5">{counts.shortlisted}</p>
        </div>

        {/* Interviews */}
        <div
          onClick={() => setStageFilter('app_interviews')}
          className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-center hover:scale-[1.02] ${
            sub === 'app_interviews'
              ? 'bg-cyan-950/40 border-cyan-500 ring-2 ring-cyan-500/20 shadow-lg shadow-cyan-950/50'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Interviews</span>
          <p className="text-2xl font-black text-cyan-400 mt-0.5">{counts.interview}</p>
        </div>

        {/* Selected */}
        <div
          onClick={() => setStageFilter('app_selected')}
          className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-center hover:scale-[1.02] ${
            sub === 'app_selected'
              ? 'bg-purple-950/40 border-purple-500 ring-2 ring-purple-500/20 shadow-lg shadow-purple-950/50'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Selected</span>
          <p className="text-2xl font-black text-purple-400 mt-0.5">{counts.selected}</p>
        </div>

        {/* Rejected */}
        <div
          onClick={() => setStageFilter('app_rejected')}
          className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-center hover:scale-[1.02] ${
            sub === 'app_rejected'
              ? 'bg-rose-950/40 border-rose-500 ring-2 ring-rose-500/20 shadow-lg shadow-rose-950/50'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Rejected</span>
          <p className="text-2xl font-black text-rose-400 mt-0.5">{counts.rejected}</p>
        </div>
      </div>

      {/* Main DataTable */}
      <DataTable
        title={info.title}
        subtitle={info.desc}
        columns={columns}
        data={filteredApps}
        searchPlaceholder="Filter candidate name, job title, email, phone..."
      />
    </div>
  );
};

