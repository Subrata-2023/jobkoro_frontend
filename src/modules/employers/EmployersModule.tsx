import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { CompanyItem, CompanyReviewItem } from '../../types';
import { ShieldCheck, Star, FileCheck, ThumbsUp, ThumbsDown, Edit2, Trash2 } from 'lucide-react';

export const EmployersModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { companies, companyReviews, deleteCompany } = useData();
  const sub = navigation.activeSubModule;

  if (sub === 'emp_reviews') {
    const reviewColumns: Column<CompanyReviewItem>[] = [
      {
        header: 'Company Name',
        accessorKey: 'companyName',
      },
      {
        header: 'Reviewer Candidate',
        cell: (row) => (
          <div className="flex items-center gap-2.5">
            <img src={row.userAvatar} alt={row.userName} className="w-7 h-7 rounded-full object-cover" />
            <span className="font-semibold text-slate-200">{row.userName}</span>
          </div>
        ),
      },
      {
        header: 'Rating',
        cell: (row) => (
          <div className="flex items-center gap-1 text-amber-400 font-bold">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>{row.rating}.0</span>
          </div>
        ),
      },
      {
        header: 'Feedback Comment',
        cell: (row) => <p className="text-slate-300 max-w-sm line-clamp-2">{row.comment}</p>,
      },
      {
        header: 'Date',
        accessorKey: 'date',
      },
      {
        header: 'Status',
        cell: (row) => {
          if (row.status === 'Approved') return <Badge variant="emerald">Approved</Badge>;
          if (row.status === 'Flagged') return <Badge variant="rose">Flagged</Badge>;
          return <Badge variant="amber">Pending</Badge>;
        },
      },
      {
        header: 'Actions',
        cell: (row) => (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('approve_review');
              }}
              className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
              title="Approve Review"
            >
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('reject_review');
              }}
              className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
              title="Flag Review"
            >
              <ThumbsDown className="w-4 h-4" />
            </button>
          </div>
        ),
      },
    ];

    return (
      <DataTable
        title="Employer Reviews & Candidate Ratings"
        subtitle="Moderate feedback submitted by job seekers regarding company workplace culture"
        columns={reviewColumns}
        data={companyReviews}
        searchPlaceholder="Filter company or reviewer name..."
      />
    );
  }

  const filteredCompanies = companies.filter((c) => {
    if (sub === 'emp_pending') return c.status === 'Pending';
    if (sub === 'emp_verified') return c.status === 'Verified';
    return true;
  });

  const columns: Column<CompanyItem>[] = [
    {
      header: 'Company / Organization',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.logo} alt={row.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-800" />
          <div>
            <h4 className="font-bold text-slate-100 flex items-center gap-1.5">
              {row.name}
              {row.status === 'Verified' && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
            </h4>
            <p className="text-[11px] text-slate-400">{row.industry} • Tax ID: {row.taxId}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Location / Address',
      accessorKey: 'location',
    },
    {
      header: 'Employees',
      accessorKey: 'employeeCount',
    },
    {
      header: 'Rating & Reviews',
      cell: (row) => (
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{row.rating}</span>
          <span className="text-[11px] font-medium text-slate-400">({row.reviewsCount})</span>
        </div>
      ),
    },
    {
      header: 'Active Jobs',
      cell: (row) => <span className="font-bold text-indigo-400">{row.activeJobsCount} Jobs</span>,
    },
    {
      header: 'Verification Status',
      cell: (row) => {
        if (row.status === 'Verified') return <Badge variant="emerald">Verified</Badge>;
        if (row.status === 'Pending') return <Badge variant="amber">Pending Review</Badge>;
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
              setModalType('edit_company');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            title="Edit Company"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          {row.status === 'Pending' && (
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('verify_company');
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-[11px] border border-amber-500/30 hover:bg-amber-500/30 flex items-center gap-1"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>Verify Docs</span>
            </button>
          )}
          <button
            onClick={() => deleteCompany(row.id)}
            className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
            title="Delete Company"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      title={
        sub === 'emp_pending'
          ? 'Companies Pending Verification'
          : sub === 'emp_verified'
          ? 'Verified Employer Directory'
          : 'All Registered Companies'
      }
      subtitle="Verify GST/Trade licenses and manage employer profile compliance"
      columns={columns}
      data={filteredCompanies}
      onAddClick={() => setModalType('add_company')}
      addLabel="Register Company"
      searchPlaceholder="Filter company name, GST, industry..."
    />
  );
};
