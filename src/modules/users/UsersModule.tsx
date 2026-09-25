import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { UserItem } from '../../types';
import { CheckCircle, Eye, UserX, FileText } from 'lucide-react';

export const UsersModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { users } = useData();
  const sub = navigation.activeSubModule;

  // Dynamic filter from reactive DataContext
  const filteredUsers = users.filter((u) => {
    if (sub === 'users_seekers') return u.role === 'Job Seeker';
    if (sub === 'users_employers') return u.role === 'Employer';
    if (sub === 'users_recruiters') return u.role === 'Recruiter';
    if (sub === 'users_blocked') return u.status === 'Blocked' || u.type === 'blocked';
    return true;
  });

  const getSubTitle = () => {
    switch (sub) {
      case 'users_seekers':
        return { title: 'Job Seekers Directory', desc: 'Candidates registered on Kormosathi with resumes and skills profile' };
      case 'users_employers':
        return { title: 'Employer Accounts', desc: 'Companies and business owners posting job opportunities' };
      case 'users_recruiters':
        return { title: 'Recruitment Agencies', desc: 'Third-party HR agencies and recruitment consultants' };
      case 'users_blocked':
        return { title: 'Blocked & Suspended Users', desc: 'Accounts flagged or banned for violating portal guidelines' };
      default:
        return { title: 'All Registered Platform Users', desc: 'Complete database of job seekers, employers, and recruiters' };
    }
  };

  const columns: Column<UserItem>[] = [
    {
      header: 'User / Profile',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.avatar} alt={row.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-700" />
          <div>
            <h4 className="font-bold text-slate-100 flex items-center gap-1.5">
              {row.name}
              {row.verified && <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />}
            </h4>
            <p className="text-[11px] text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Role',
      cell: (row) => <span className="font-semibold text-slate-300 text-xs">{row.role}</span>,
    },
    {
      header: 'Location / Contact',
      cell: (row) => (
        <div>
          <p className="text-slate-200 text-xs">{row.location}</p>
          <p className="text-[11px] text-slate-400">{row.phone}</p>
        </div>
      ),
    },
    {
      header: 'Joined Date',
      accessorKey: 'joinedDate',
    },
    {
      header: 'Status',
      cell: (row) => {
        if (row.status === 'Active') return <Badge variant="emerald">Active</Badge>;
        if (row.status === 'Blocked') return <Badge variant="rose">Blocked</Badge>;
        if (row.status === 'Pending') return <Badge variant="amber">Pending</Badge>;
        return <Badge variant="slate">{row.status}</Badge>;
      },
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('view_user');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>

          {row.resumeUrl && (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('view_resume');
              }}
              className="p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 transition-colors"
              title="View Resume"
            >
              <FileText className="w-4 h-4" />
            </button>
          )}

          {row.status !== 'Blocked' ? (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('block_user');
              }}
              className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
              title="Block User"
            >
              <UserX className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('unblock_user');
              }}
              className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors"
              title="Unblock User"
            >
              <CheckCircle className="w-4 h-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  const info = getSubTitle();

  return (
    <div className="space-y-6">
      <DataTable
        title={info.title}
        subtitle={info.desc}
        columns={columns}
        data={filteredUsers}
        onAddClick={() => setModalType('add_user')}
        addLabel="Add New User"
        searchPlaceholder="Search user name, email, role, location..."
      />
    </div>
  );
};
