import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { ApplicationItem } from '../../types';
import { Eye, Calendar, CheckCircle2 } from 'lucide-react';

export const ApplicationsModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { applications } = useData();
  const sub = navigation.activeSubModule;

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
        return { title: 'New Unread Candidate Submissions', desc: 'Fresh job applications submitted within the last 48 hours' };
      case 'app_shortlisted':
        return { title: 'Shortlisted Candidates', desc: 'Candidates passed through initial screening by recruiters' };
      case 'app_interviews':
        return { title: 'Scheduled Interview Stage', desc: 'Candidates with active interview appointments scheduled' };
      case 'app_selected':
        return { title: 'Hired & Selected Candidates', desc: 'Candidates successfully selected and offered position' };
      case 'app_rejected':
        return { title: 'Declined Applications', desc: 'Archived job applications that did not meet criteria' };
      default:
        return { title: 'All Submitted Job Applications', desc: 'Master candidate application pipeline database' };
    }
  };

  const columns: Column<ApplicationItem>[] = [
    {
      header: 'Candidate / Applicant',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.candidateAvatar} alt={row.candidateName} className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-700" />
          <div>
            <h4 className="font-bold text-slate-100">{row.candidateName}</h4>
            <p className="text-[11px] text-slate-400">{row.candidateEmail}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Applied Position',
      cell: (row) => (
        <div>
          <span className="font-bold text-indigo-400">{row.jobTitle}</span>
          <p className="text-[11px] text-slate-400">{row.company}</p>
        </div>
      ),
    },
    {
      header: 'Experience / Expected',
      cell: (row) => (
        <div>
          <span className="font-medium text-slate-200">{row.experience} Exp</span>
          <p className="text-[11px] text-slate-400">{row.expectedSalary}</p>
        </div>
      ),
    },
    {
      header: 'Applied Date',
      accessorKey: 'appliedDate',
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
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('view_application');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            title="View Application"
          >
            <Eye className="w-4 h-4" />
          </button>

          {row.status === 'Shortlisted' && (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('schedule_interview');
              }}
              className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 font-bold text-[11px] border border-cyan-500/30 flex items-center gap-1 hover:bg-cyan-500/30"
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
              className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold text-[11px] flex items-center gap-1 hover:bg-indigo-500 shadow-md shadow-indigo-600/30"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Hire</span>
            </button>
          )}
        </div>
      ),
    },
  ];

  const info = getSubTitle();

  return (
    <div className="space-y-6">
      {/* Pipeline Quick Stages */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-[10px] uppercase font-bold text-slate-400">New</span>
          <p className="text-xl font-black text-emerald-400">42</p>
        </div>
        <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-[10px] uppercase font-bold text-slate-400">Shortlisted</span>
          <p className="text-xl font-black text-amber-400">180</p>
        </div>
        <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-[10px] uppercase font-bold text-slate-400">Interviews</span>
          <p className="text-xl font-black text-cyan-400">35</p>
        </div>
        <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-[10px] uppercase font-bold text-slate-400">Selected</span>
          <p className="text-xl font-black text-indigo-400">94</p>
        </div>
        <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-[10px] uppercase font-bold text-slate-400">Rejected</span>
          <p className="text-xl font-black text-rose-400">420</p>
        </div>
      </div>

      <DataTable
        title={info.title}
        subtitle={info.desc}
        columns={columns}
        data={filteredApps}
        searchPlaceholder="Filter candidate name, job title, email..."
      />
    </div>
  );
};
