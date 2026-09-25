import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  FileSpreadsheet,
  Database,
  FileText,
  CreditCard,
  BarChart3,
  MessageSquare,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  LogOut,
} from 'lucide-react';

interface MenuSubItem {
  id: string;
  label: string;
  badge?: number | string;
  badgeColor?: string;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  subItems?: MenuSubItem[];
}

import { useData } from '../../context/DataContext';

export const Sidebar: React.FC = () => {
  const { navigation, setNavigation, sidebarCollapsed, theme, adminUser, setAdminUser, setPortalMode, showToast } = useApp();
  const {
    jobs,
    users,
    companies,
    companyReviews,
    applications,
    messages,
  } = useData();
  const [openSection, setOpenSection] = useState<string>(navigation.activeModule);

  // Dynamic badge metrics from real database context
  const totalJobs = jobs.length;
  const pendingJobs = jobs.filter((j) => j.status === 'Pending').length;
  const activeJobs = jobs.filter((j) => j.status === 'Active').length;
  const featuredJobs = jobs.filter((j) => j.status === 'Featured').length;
  const expiredJobs = jobs.filter((j) => j.status === 'Expired').length;
  const rejectedJobs = jobs.filter((j) => j.status === 'Rejected').length;
  const reportedJobs = jobs.filter((j) => j.status === 'Reported').length;

  const totalUsers = users.length;
  const jobSeekers = users.filter((u) => u.role === 'Job Seeker' || u.type === 'job_seeker').length;
  const employers = users.filter((u) => u.role === 'Employer' || u.type === 'employer').length;
  const recruiters = users.filter((u) => u.role === 'Recruiter' || u.type === 'recruiter').length;
  const blockedUsers = users.filter((u) => u.status === 'Blocked' || u.type === 'blocked').length;

  const totalCompanies = companies.length;
  const pendingCompanies = companies.filter((c) => c.status === 'Pending').length;
  const verifiedCompanies = companies.filter((c) => c.status === 'Verified').length;
  const totalReviews = companyReviews.length;

  const totalApps = applications.length;
  const newApps = applications.filter((a) => a.status === 'New').length;
  const shortlistedApps = applications.filter((a) => a.status === 'Shortlisted').length;
  const interviewApps = applications.filter((a) => a.status === 'Interview').length;
  const selectedApps = applications.filter((a) => a.status === 'Selected').length;
  const rejectedApps = applications.filter((a) => a.status === 'Rejected').length;

  const unreadMessages = messages.filter((m) => m.status === 'Unread').length;

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      id: 'users',
      label: 'USERS',
      icon: <Users className="w-5 h-5" />,
      subItems: [
        { id: 'users_all', label: 'All Users', badge: totalUsers },
        { id: 'users_seekers', label: 'Job Seekers', badge: jobSeekers },
        { id: 'users_employers', label: 'Employers', badge: employers },
        { id: 'users_recruiters', label: 'Recruiters', badge: recruiters },
        { id: 'users_blocked', label: 'Blocked Users', badge: blockedUsers, badgeColor: 'bg-rose-500/20 text-rose-400' },
      ],
    },
    {
      id: 'employers',
      label: 'EMPLOYERS',
      icon: <Building2 className="w-5 h-5" />,
      subItems: [
        { id: 'emp_companies', label: 'Companies', badge: totalCompanies },
        { id: 'emp_pending', label: 'Pending Verification', badge: pendingCompanies, badgeColor: 'bg-amber-500/20 text-amber-400' },
        { id: 'emp_verified', label: 'Verified Companies', badge: verifiedCompanies },
        { id: 'emp_reviews', label: 'Company Reviews', badge: totalReviews },
      ],
    },
    {
      id: 'jobs',
      label: 'JOBS',
      icon: <Briefcase className="w-5 h-5" />,
      subItems: [
        { id: 'jobs_all', label: 'All Jobs', badge: totalJobs },
        { id: 'jobs_pending', label: 'Pending Approval', badge: pendingJobs, badgeColor: 'bg-amber-500/20 text-amber-400' },
        { id: 'jobs_active', label: 'Active Jobs', badge: activeJobs },
        { id: 'jobs_featured', label: 'Featured Jobs', badge: featuredJobs, badgeColor: 'bg-indigo-500/20 text-indigo-400' },
        { id: 'jobs_expired', label: 'Expired Jobs', badge: expiredJobs },
        { id: 'jobs_rejected', label: 'Rejected Jobs', badge: rejectedJobs },
        { id: 'jobs_reported', label: 'Reported Jobs', badge: reportedJobs, badgeColor: 'bg-rose-500/20 text-rose-400' },
      ],
    },
    {
      id: 'applications',
      label: 'APPLICATIONS',
      icon: <FileSpreadsheet className="w-5 h-5" />,
      subItems: [
        { id: 'app_all', label: 'All Applications', badge: totalApps },
        { id: 'app_new', label: 'New Applications', badge: newApps, badgeColor: 'bg-emerald-500/20 text-emerald-400' },
        { id: 'app_shortlisted', label: 'Shortlisted', badge: shortlistedApps },
        { id: 'app_interviews', label: 'Interviews', badge: interviewApps, badgeColor: 'bg-cyan-500/20 text-cyan-400' },
        { id: 'app_selected', label: 'Selected', badge: selectedApps },
        { id: 'app_rejected', label: 'Rejected', badge: rejectedApps },
      ],
    },
    {
      id: 'master',
      label: 'MASTER DATA',
      icon: <Database className="w-5 h-5" />,
      subItems: [
        { id: 'master_categories', label: 'Categories' },
        { id: 'master_subcategories', label: 'Subcategories' },
        { id: 'master_skills', label: 'Skills' },
        { id: 'master_types', label: 'Job Types' },
        { id: 'master_industries', label: 'Industries' },
        { id: 'master_locations', label: 'Locations' },
        { id: 'master_education', label: 'Education' },
        { id: 'master_experience', label: 'Experience Levels' },
      ],
    },
    {
      id: 'content',
      label: 'CONTENT',
      icon: <FileText className="w-5 h-5" />,
      subItems: [
        { id: 'content_pages', label: 'Pages' },
        { id: 'content_blog', label: 'Blog' },
        { id: 'content_banners', label: 'Banners' },
        { id: 'content_faqs', label: 'FAQs' },
        { id: 'content_testimonials', label: 'Testimonials' },
        { id: 'content_announcements', label: 'Announcements' },
      ],
    },
    {
      id: 'payments',
      label: 'PAYMENTS',
      icon: <CreditCard className="w-5 h-5" />,
      subItems: [
        { id: 'pay_transactions', label: 'Transactions' },
        { id: 'pay_subscriptions', label: 'Subscriptions' },
        { id: 'pay_plans', label: 'Plans' },
        { id: 'pay_invoices', label: 'Invoices' },
        { id: 'pay_refunds', label: 'Refunds' },
        { id: 'pay_reports', label: 'Payment Reports' },
      ],
    },
    {
      id: 'reports',
      label: 'REPORTS',
      icon: <BarChart3 className="w-5 h-5" />,
      subItems: [
        { id: 'rpt_users', label: 'User Reports' },
        { id: 'rpt_jobs', label: 'Job Reports' },
        { id: 'rpt_companies', label: 'Company Reports' },
        { id: 'rpt_applications', label: 'Application Reports' },
        { id: 'rpt_revenue', label: 'Revenue Reports' },
      ],
    },
    {
      id: 'communication',
      label: 'COMMUNICATION',
      icon: <MessageSquare className="w-5 h-5" />,
      subItems: [
        { id: 'comm_notifications', label: 'Notifications' },
        { id: 'comm_email', label: 'Email Templates' },
        { id: 'comm_sms', label: 'SMS Templates' },
        { id: 'comm_contact', label: 'Contact Messages', badge: unreadMessages, badgeColor: 'bg-rose-500/20 text-rose-400' },
      ],
    },
    {
      id: 'administration',
      label: 'ADMINISTRATION',
      icon: <ShieldCheck className="w-5 h-5" />,
      subItems: [
        { id: 'adm_users', label: 'Admin Users' },
        { id: 'adm_roles', label: 'Roles & Permissions' },
        { id: 'adm_logs', label: 'Activity Logs' },
        { id: 'adm_settings', label: 'Settings' },
      ],
    },
  ];

  const handleMenuClick = (item: MenuItem) => {
    if (!item.subItems) {
      setNavigation({ activeModule: item.id, activeSubModule: item.id });
      setOpenSection(item.id);
    } else {
      setOpenSection((prev) => (prev === item.id ? '' : item.id));
    }
  };

  const handleSubItemClick = (moduleId: string, subId: string) => {
    setNavigation({ activeModule: moduleId, activeSubModule: subId });
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-30 transition-all duration-300 flex flex-col ${
        sidebarCollapsed ? 'w-20' : 'w-72'
      } ${
        theme === 'dark'
          ? 'bg-slate-900/95 border-r border-slate-800 text-slate-200'
          : 'bg-white border-r border-slate-200 text-slate-800'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/60">
        <div className="flex items-center gap-3 overflow-hidden">
          {sidebarCollapsed ? (
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-md shrink-0">
              <img src="/logo.png" alt="JOBKORO" className="w-full h-full object-contain" />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="bg-white px-2.5 py-1 rounded-xl shadow-md flex items-center justify-center">
                <img src="/logo.png" alt="JOBKORO.com" className="h-9 w-auto object-contain" />
              </div>
              <span className="text-[10px] bg-orange-500/20 text-orange-400 font-extrabold px-2 py-0.5 rounded-full border border-orange-500/30 shrink-0">
                ADMIN HUB
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item) => {
          const isModuleActive = navigation.activeModule === item.id;
          const isOpen = openSection === item.id;

          return (
            <div key={item.id} className="space-y-0.5">
              <button
                onClick={() => handleMenuClick(item)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                  isModuleActive
                    ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                }`}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`transition-colors ${
                      isModuleActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-indigo-400'
                    }`}
                  >
                    {item.icon}
                  </span>
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </div>

                {!sidebarCollapsed && item.subItems && (
                  <span className="text-slate-400">
                    {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </span>
                )}
              </button>

              {/* Sub-menu accordion */}
              {!sidebarCollapsed && item.subItems && isOpen && (
                <div className="ml-4 pl-4 border-l border-slate-800 space-y-1 py-1">
                  {item.subItems.map((sub) => {
                    const isSubActive = navigation.activeSubModule === sub.id;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => handleSubItemClick(item.id, sub.id)}
                        className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          isSubActive
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                        }`}
                      >
                        <span>{sub.label}</span>
                        {sub.badge && (
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                              isSubActive
                                ? 'bg-white/20 text-white'
                                : sub.badgeColor || 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {sub.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* User Profile Footer */}
      {!sidebarCollapsed && (
        <div className="p-3 border-t border-slate-800/60 m-2 rounded-xl bg-slate-950/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={adminUser?.avatar || "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100"}
                alt={adminUser?.name || "Admin"}
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-500/30"
              />
              <div className="text-left leading-tight">
                <p className="text-xs font-bold text-slate-200 truncate">{adminUser?.name || 'Super Admin'}</p>
                <p className="text-[10px] text-slate-400">{adminUser?.role || 'Admin Account'}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setAdminUser(null);
                localStorage.removeItem('jobkoro_admin_user');
                setPortalMode('public');
                showToast('Super Admin session logged out successfully.');
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
              title="Logout Super Admin"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};
