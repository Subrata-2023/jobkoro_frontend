import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  Sun,
  Moon,
  Search,
  Bell,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  ChevronRight,
  LogOut,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    theme,
    toggleTheme,
    toggleSidebar,
    navigation,
    searchQuery,
    setSearchQuery,
    adminUser,
    setAdminUser,
    setPortalMode,
    showToast,
  } = useApp();

  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'New Company Verification Request',
      desc: 'Greenfield Agri Solutions uploaded GST docs.',
      time: '10 mins ago',
      icon: <Clock className="w-4 h-4 text-amber-400" />,
      unread: true,
    },
    {
      id: 2,
      title: 'Job Flagged by Users',
      desc: 'Tele-Sales Executive job received 5 violation flags.',
      time: '1 hour ago',
      icon: <AlertTriangle className="w-4 h-4 text-rose-400" />,
      unread: true,
    },
    {
      id: 3,
      title: 'Subscription Payment Completed',
      desc: 'TechCorp Bengal renewed Enterprise Plan (₹24,999).',
      time: '3 hours ago',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
      unread: false,
    },
  ];

  const getBreadcrumbLabel = (key: string) => {
    const map: Record<string, string> = {
      dashboard: 'Dashboard Overview',
      users: 'Users Management',
      users_all: 'All Platform Users',
      users_seekers: 'Job Seekers Directory',
      users_employers: 'Registered Employers',
      users_recruiters: 'Agency Recruiters',
      users_blocked: 'Blocked & Suspended Users',
      employers: 'Employers Directory',
      emp_companies: 'All Companies',
      emp_pending: 'Pending Document Verifications',
      emp_verified: 'Verified Enterprise Companies',
      emp_reviews: 'Employer Reviews & Ratings',
      jobs: 'Job Postings',
      jobs_all: 'All Job Postings',
      jobs_pending: 'Jobs Pending Approval',
      jobs_active: 'Active Live Listings',
      jobs_featured: 'Featured & Boosted Jobs',
      jobs_expired: 'Expired Job Ads',
      jobs_rejected: 'Rejected Job Listings',
      jobs_reported: 'Reported & Flagged Jobs',
      applications: 'Candidate Applications',
      app_all: 'All Submitted Applications',
      app_new: 'Unread Applications',
      app_shortlisted: 'Shortlisted Candidates',
      app_interviews: 'Scheduled Interviews',
      app_selected: 'Hired & Selected',
      app_rejected: 'Declined Applications',
      master: 'Master Data Setup',
      master_categories: 'Job Categories',
      master_subcategories: 'Subcategories',
      master_skills: 'Skills Database',
      master_types: 'Job Employment Types',
      master_industries: 'Industry Sectors',
      master_locations: 'Locations & Regions',
      master_education: 'Education Levels',
      master_experience: 'Experience Range',
      content: 'CMS & Content',
      content_pages: 'System Pages',
      content_blog: 'Blog & Articles',
      content_banners: 'Promotional Banners',
      content_faqs: 'Frequently Asked Questions',
      content_testimonials: 'User Testimonials',
      content_announcements: 'Broadcast Announcements',
      payments: 'Finance & Payments',
      pay_transactions: 'Payment Transactions',
      pay_subscriptions: 'Employer Subscriptions',
      pay_plans: 'Pricing Plans Matrix',
      pay_invoices: 'Billing Invoices',
      pay_refunds: 'Refund Requests',
      pay_reports: 'Financial Revenue Reports',
      reports: 'Analytics & Reports',
      rpt_users: 'User Analytics',
      rpt_jobs: 'Job Performance Reports',
      rpt_companies: 'Company Hiring Trends',
      rpt_applications: 'Application Funnels',
      rpt_revenue: 'Revenue Breakdown',
      communication: 'Communication Hub',
      comm_notifications: 'Push Notifications',
      comm_email: 'Email Layout Templates',
      comm_sms: 'SMS Alert Templates',
      comm_contact: 'Support Contact Tickets',
      administration: 'System Administration',
      adm_users: 'System Admin Users',
      adm_roles: 'Roles & Granular Permissions',
      adm_logs: 'Audit Activity Logs',
      adm_settings: 'Platform Settings',
    };

    return map[key] || key;
  };

  return (
    <header
      className={`sticky top-0 z-20 h-16 px-6 flex items-center justify-between transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80 text-slate-100'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-200 text-slate-800'
      }`}
    >
      {/* Left section: Collapse Toggle & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl text-slate-400 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
          <span className="text-slate-400 capitalize">{navigation.activeModule}</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-indigo-400 font-bold">
            {getBreadcrumbLabel(navigation.activeSubModule)}
          </span>
        </div>
      </div>

      {/* Center: Global Search Bar */}
      <div className="relative w-64 md:w-96">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search candidates, jobs, companies, transactions..."
          className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-950/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 outline-none text-slate-200 placeholder:text-slate-400 transition-all"
        />
      </div>

      {/* Right section: Theme Toggle, Notifications, Admin Badge */}
      <div className="flex items-center gap-3">
        {/* Dark/Light Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-800/50 transition-colors"
          title="Toggle Dark/Light Mode"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
        </button>

        {/* Live Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen((prev) => !prev)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
          </button>

          {/* Notifications Dropdown */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <h3 className="font-bold text-sm text-slate-100">Live Activity Alerts</h3>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-400">
                  2 New
                </span>
              </div>

              <div className="py-2 space-y-2 max-h-80 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-2.5 rounded-xl border flex items-start gap-3 transition-colors ${
                      n.unread
                        ? 'bg-slate-800/40 border-indigo-500/30'
                        : 'bg-slate-900/40 border-slate-800/60'
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-slate-950">{n.icon}</div>
                    <div className="flex-1 text-left">
                      <h4 className="text-xs font-bold text-slate-200">{n.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{n.desc}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block font-medium">
                        {n.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-800 text-center">
                <button
                  onClick={() => setNotificationsOpen(false)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
                >
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live Status indicator */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>System Online</span>
        </div>

        {/* Super Admin User Profile & Logout */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-800">
          <div className="hidden lg:flex items-center gap-2">
            <img
              src={adminUser?.avatar || "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100"}
              alt={adminUser?.name || "Super Admin"}
              className="w-8 h-8 rounded-xl object-cover ring-2 ring-indigo-500/40"
            />
            <div className="text-left text-[11px] leading-tight">
              <span className="font-extrabold text-slate-200 block truncate max-w-[120px]">
                {adminUser?.name || 'Sourav Ganguly'}
              </span>
              <span className="text-[10px] text-amber-400 font-bold">
                {adminUser?.role || 'Super Admin'}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setAdminUser(null);
              localStorage.removeItem('jobkoro_admin_user');
              setPortalMode('public');
              showToast('Super Admin session logged out successfully.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-extrabold transition-all cursor-pointer shadow-sm"
            title="Log out of Super Admin"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
