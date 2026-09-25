import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { AdminUserItem, ActivityLogItem } from '../../types';
import { Shield, Settings, Save } from 'lucide-react';

export const AdministrationModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { adminUsers, activityLogs } = useData();
  const sub = navigation.activeSubModule;

  // Settings Tab
  if (sub === 'adm_settings') {
    return (
      <div className="space-y-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-100">Kormosathi System Setup & Settings</h2>
            </div>
            <button
              onClick={() => alert('Platform Settings successfully saved!')}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Portal Platform Name</label>
              <input
                type="text"
                defaultValue="Kormosathi Workforce Portal"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-indigo-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Support Email Address</label>
              <input
                type="email"
                defaultValue="support@kormosathi.wb.gov.in"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-indigo-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Razorpay API Key ID</label>
              <input
                type="password"
                defaultValue="rzp_live_998877665544"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-indigo-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Default Currency</label>
              <input
                type="text"
                defaultValue="INR (₹)"
                disabled
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">System Toggles</h4>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <h5 className="text-xs font-bold text-slate-200">Require Employer Document Verification</h5>
                <p className="text-[11px] text-slate-400">Employers must upload GST/Trade license before posting jobs</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-indigo-600 rounded" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <h5 className="text-xs font-bold text-slate-200">Auto-Approve Verified Employer Jobs</h5>
                <p className="text-[11px] text-slate-400">Skip admin review queue for companies with verified trust badge</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-indigo-600 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Roles & Permissions Matrix
  if (sub === 'adm_roles') {
    const modulesList = ['Dashboard', 'Users', 'Employers', 'Jobs', 'Applications', 'Master Data', 'Content', 'Payments', 'Reports', 'Communication', 'Administration'];

    return (
      <div className="space-y-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-100">Granular Role Permission Matrix</h2>
              <p className="text-xs text-slate-400">Define module-level access controls for Super Admin, Moderator, and Content Manager</p>
            </div>
            <button
              onClick={() => alert('Permissions Matrix updated!')}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30"
            >
              <Save className="w-4 h-4" /> Save Permission Matrix
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-bold uppercase text-[11px] border-b border-slate-800">
                <tr>
                  <th className="p-3">Module Name</th>
                  <th className="p-3 text-center">Super Admin</th>
                  <th className="p-3 text-center">Moderator</th>
                  <th className="p-3 text-center">Content Manager</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {modulesList.map((m, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-slate-100 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-indigo-400" /> {m}
                    </td>
                    <td className="p-3 text-center">
                      <input type="checkbox" defaultChecked disabled className="w-4 h-4 accent-indigo-600" />
                    </td>
                    <td className="p-3 text-center">
                      <input type="checkbox" defaultChecked={['Users', 'Employers', 'Jobs', 'Applications'].includes(m)} className="w-4 h-4 accent-indigo-600" />
                    </td>
                    <td className="p-3 text-center">
                      <input type="checkbox" defaultChecked={['Content', 'Dashboard'].includes(m)} className="w-4 h-4 accent-indigo-600" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Activity Logs
  if (sub === 'adm_logs') {
    const logColumns: Column<ActivityLogItem>[] = [
      {
        header: 'Admin Staff',
        cell: (row) => (
          <div>
            <h4 className="font-bold text-slate-100">{row.user}</h4>
            <p className="text-[11px] text-slate-400">IP: {row.ipAddress}</p>
          </div>
        ),
      },
      {
        header: 'Module',
        cell: (row) => <Badge variant="indigo">{row.module}</Badge>,
      },
      {
        header: 'Action Performed',
        cell: (row) => <span className="font-medium text-slate-200">{row.action}</span>,
      },
      {
        header: 'Timestamp',
        accessorKey: 'timestamp',
      },
    ];

    return (
      <DataTable
        title="Admin Audit Activity Logs"
        subtitle="Complete immutable security audit trail of all staff administrative actions"
        columns={logColumns}
        data={activityLogs}
        searchPlaceholder="Filter staff user, IP, action..."
      />
    );
  }

  // Admin Users Tab
  const adminColumns: Column<AdminUserItem>[] = [
    {
      header: 'Admin Staff Member',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.avatar} alt={row.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/30" />
          <div>
            <h4 className="font-bold text-slate-100">{row.name}</h4>
            <p className="text-[11px] text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Assigned Role',
      cell: (row) => <Badge variant="purple">{row.role}</Badge>,
    },
    {
      header: 'Permissions',
      cell: (row) => <span className="font-bold text-indigo-400">{row.permissionsCount} Rules</span>,
    },
    {
      header: 'Last Active',
      accessorKey: 'lastActive',
    },
    {
      header: 'Status',
      cell: (row) => <Badge variant="emerald">{row.status}</Badge>,
    },
    {
      header: 'Actions',
      cell: (row) => (
        <button
          onClick={() => {
            setSelectedModalItem(row);
            setModalType('edit_admin');
          }}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
        >
          Edit Access
        </button>
      ),
    },
  ];

  return (
    <DataTable
      title="System Admin Staff Accounts"
      subtitle="Manage administrator users, role assignments, and security levels"
      columns={adminColumns}
      data={adminUsers}
      onAddClick={() => setModalType('add_admin')}
      addLabel="Add Admin Staff"
      searchPlaceholder="Filter name, email, role..."
    />
  );
};
