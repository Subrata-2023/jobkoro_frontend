import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { MessageItem } from '../../types';
import { Bell, Mail, Send, Reply, Code } from 'lucide-react';

export const CommunicationModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { messages } = useData();
  const sub = navigation.activeSubModule;

  // Push Notifications tab
  if (sub === 'comm_notifications') {
    return (
      <div className="space-y-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-100">Broadcast Push Notification Trigger</h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-bold text-xs">
              Segment Target: 41.6k Users
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Target User Audience</label>
              <select className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-indigo-500 outline-none">
                <option>All Registered Users (Seekers & Employers)</option>
                <option>Job Seekers Only (38.5k)</option>
                <option>Verified Employers Only (180)</option>
                <option>Candidates with Pending Applications</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Notification Title</label>
              <input
                type="text"
                placeholder="e.g. 50+ New IT Jobs Added in Salt Lake Today!"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-indigo-500 outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Push Alert Message Body</label>
            <textarea
              rows={3}
              placeholder="Type notification message content to send live to mobile apps and desktop browsers..."
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-indigo-500 outline-none"
            />
          </div>

          <button
            onClick={() => alert('Push Notification Broadcast successfully sent to 41,650 devices!')}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2"
          >
            <Send className="w-4 h-4" /> Send Instant Broadcast Notification
          </button>
        </div>
      </div>
    );
  }

  // Email / SMS Templates
  if (sub === 'comm_email' || sub === 'comm_sms') {
    const templates = [
      { id: 'TPL-1', name: 'Welcome Registration Email', type: 'Email', tags: '{user_name}, {activation_link}', status: 'Active' },
      { id: 'TPL-2', name: 'Job Application Received Alert', type: 'Email', tags: '{candidate_name}, {job_title}, {company}', status: 'Active' },
      { id: 'TPL-3', name: 'Interview Invitation Notice', type: 'Email', tags: '{candidate_name}, {interview_time}, {location}', status: 'Active' },
      { id: 'TPL-4', name: 'OTP Authentication SMS', type: 'SMS', tags: '{otp_code}, {expiry_mins}', status: 'Active' },
      { id: 'TPL-5', name: 'Employer Verification Approval SMS', type: 'SMS', tags: '{company_name}, {dashboard_link}', status: 'Active' },
    ].filter((t) => (sub === 'comm_email' ? t.type === 'Email' : t.type === 'SMS'));

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              {sub === 'comm_email' ? 'System Email Layout Templates' : 'SMS Alert Templates'}
            </h2>
            <p className="text-xs text-slate-400">Manage transactional messaging layouts and dynamic merge tags</p>
          </div>
          <button
            onClick={() => setModalType('add_template')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30"
          >
            <Mail className="w-4 h-4" /> Create Template
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((tpl) => (
            <div key={tpl.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-100 text-sm">{tpl.name}</h4>
                <Badge variant="emerald">{tpl.status}</Badge>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center gap-2 text-xs font-mono text-indigo-300">
                <Code className="w-4 h-4 text-slate-500" />
                <span>Tags: {tpl.tags}</span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setModalType('edit_template')}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
                >
                  Edit Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Contact Messages sub-module
  const messageColumns: Column<MessageItem>[] = [
    {
      header: 'Sender / Email',
      cell: (row) => (
        <div>
          <h4 className="font-bold text-slate-100">{row.senderName}</h4>
          <p className="text-[11px] text-slate-400">{row.senderEmail}</p>
        </div>
      ),
    },
    {
      header: 'Subject Title',
      cell: (row) => <span className="font-semibold text-indigo-400">{row.subject}</span>,
    },
    {
      header: 'Message Content Preview',
      cell: (row) => <p className="text-slate-300 max-w-sm line-clamp-2">{row.message}</p>,
    },
    {
      header: 'Received Date',
      accessorKey: 'date',
    },
    {
      header: 'Status',
      cell: (row) => {
        if (row.status === 'Unread') return <Badge variant="rose">Unread</Badge>;
        if (row.status === 'Replied') return <Badge variant="emerald">Replied</Badge>;
        return <Badge variant="slate">Read</Badge>;
      },
    },
    {
      header: 'Actions',
      cell: (row) => (
        <button
          onClick={() => {
            setSelectedModalItem(row);
            setModalType('reply_message');
          }}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/30"
        >
          <Reply className="w-3.5 h-3.5" /> Reply Ticket
        </button>
      ),
    },
  ];

  return (
    <DataTable
      title="User & Employer Support Messages"
      subtitle="Helpdesk contact tickets submitted via the portal Contact Us form"
      columns={messageColumns}
      data={messages}
      searchPlaceholder="Filter sender, email, subject..."
    />
  );
};
