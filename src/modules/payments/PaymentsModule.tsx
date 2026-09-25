import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { PaymentItem } from '../../types';
import { Download, RefreshCcw, CreditCard, Plus, Edit2 } from 'lucide-react';

export const PaymentsModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { payments, plans } = useData();
  const sub = navigation.activeSubModule;

  // Render Subscriptions & Plans grid view if active
  if (sub === 'pay_plans') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-100">Employer Subscription Pricing Plans</h2>
            <p className="text-xs text-slate-400">Configure feature limits, job posting quota, and pricing tiers</p>
          </div>
          <button
            onClick={() => setModalType('add_plan')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Create Pricing Tier
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-6 rounded-3xl bg-slate-900 border ${
                plan.isPopular ? 'border-indigo-500 shadow-2xl shadow-indigo-500/10' : 'border-slate-800'
              } space-y-4 flex flex-col justify-between`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-lg font-black text-white">{plan.name}</h3>
                <p className="text-2xl font-black text-indigo-400">{plan.price}</p>
                <span className="text-[11px] text-slate-400 block font-semibold">{plan.activeSubscribers} Active Employers</span>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span>Job Postings Quota:</span>
                  <strong className="text-white">{plan.jobLimit} Jobs</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Featured Boosts:</span>
                  <strong className="text-white">{plan.featuredJobsLimit} Boosts</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Resume Unlocks:</span>
                  <strong className="text-white">{plan.resumeDownloads} Resumes</strong>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedModalItem(plan);
                  setModalType('edit_plan');
                }}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit Package Limits
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Transactions, Subscriptions, Invoices, Refunds, Reports
  const filteredPayments = payments.filter((p) => {
    if (sub === 'pay_refunds') return p.status === 'Refunded';
    return true; // pay_transactions
  });

  const columns: Column<PaymentItem>[] = [
    {
      header: 'Transaction ID / Reference',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-slate-100 font-mono text-xs">{row.transactionId}</h4>
            <p className="text-[11px] text-slate-400">{row.employerName}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Plan Purchased',
      accessorKey: 'planName',
    },
    {
      header: 'Amount Paid',
      cell: (row) => <span className="font-black text-indigo-400 text-sm">{row.amount}</span>,
    },
    {
      header: 'Payment Gateway',
      accessorKey: 'paymentMethod',
    },
    {
      header: 'Date & Time',
      accessorKey: 'date',
    },
    {
      header: 'Status',
      cell: (row) => {
        if (row.status === 'Completed') return <Badge variant="emerald">Completed</Badge>;
        if (row.status === 'Refunded') return <Badge variant="cyan">Refunded</Badge>;
        return <Badge variant="rose">Failed</Badge>;
      },
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('view_invoice');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center gap-1 text-xs font-semibold"
            title="Download Invoice"
          >
            <Download className="w-4 h-4" />
          </button>
          {row.status === 'Completed' && (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('process_refund');
              }}
              className="px-2 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 text-[11px] font-bold border border-cyan-500/30 flex items-center gap-1"
            >
              <RefreshCcw className="w-3 h-3" /> Refund
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <DataTable
      title={
        sub === 'pay_refunds'
          ? 'Payment Refund Logs'
          : sub === 'pay_invoices'
          ? 'Generated Tax Invoices'
          : 'Payment Gateway Transactions'
      }
      subtitle="Track employer subscription revenue, payment receipts, and refund requests"
      columns={columns}
      data={filteredPayments}
      searchPlaceholder="Filter transaction ID, employer, plan..."
    />
  );
};
