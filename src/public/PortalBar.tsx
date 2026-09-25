import React from 'react';
import { useApp } from '../context/AppContext';
import { Globe, ShieldCheck, UserCheck } from 'lucide-react';

export const PortalBar: React.FC = () => {
  const { portalMode, setPortalMode, currentUser, adminUser, setAuthModalOpen, setAuthModalRole, showToast } = useApp();

  const handleAdminPanelClick = () => {
    if (adminUser && adminUser.role === 'Super Admin') {
      setPortalMode('admin');
    } else {
      setAuthModalRole('admin');
      setAuthModalOpen(true);
      showToast('Super Admin login required to access Admin Control Panel.');
    }
  };

  return (
    <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-3 z-40 relative">
      {/* Brand notice & tagline */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
          <img src="/logo.png" alt="JOBKORO.com" className="h-6 w-auto object-contain inline-block" />
          <span className="text-slate-500 font-medium hidden sm:inline text-[11px]">| “Job Khojo, Career Banao”</span>
        </div>
        <span className="hidden md:inline-block text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold">
          🇮🇳 India's #1 Recruitment & Career Portal
        </span>
      </div>

      {/* Navigation Switchers: Public Portal vs Admin Panel */}
      <div className="flex items-center gap-2">
        <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex items-center gap-1">
          <button
            onClick={() => setPortalMode('public')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition-all ${
              portalMode === 'public'
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Public Portal</span>
          </button>

          <button
            onClick={handleAdminPanelClick}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition-all ${
              portalMode === 'admin'
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
            <span>Admin Control Panel</span>
          </button>
        </div>

        {/* User quick role switcher badge */}
        <button
          onClick={() => {
            setAuthModalRole('job_seeker');
            setAuthModalOpen(true);
          }}
          className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-orange-500/40 hover:text-orange-600 transition-all font-medium shadow-sm"
        >
          <UserCheck className="w-3.5 h-3.5 text-orange-500" />
          <span>{currentUser ? `Role: ${currentUser.role}` : 'Switch Demo Account'}</span>
        </button>
      </div>
    </div>
  );
};
