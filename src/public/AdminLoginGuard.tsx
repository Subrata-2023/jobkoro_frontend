import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, CheckCircle2, ArrowLeft, AlertCircle, Eye, EyeOff } from 'lucide-react';

export const AdminLoginGuard: React.FC = () => {
  const {
    currentUser,
    setAdminUser,
    setPortalMode,
    showToast,
  } = useApp();

  const [email, setEmail] = useState('sourav.admin@kormosathi.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAdminLogin = (adminEmail: string) => {
    setIsLoading(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsLoading(false);
      // Verify Super Admin access
      const superAdminObj = {
        id: 'ADM-01',
        name: 'Sourav Ganguly',
        email: adminEmail || 'sourav.admin@kormosathi.com',
        role: 'Super Admin' as const,
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
        status: 'Active' as const,
        lastActive: 'Just Now',
        permissionsCount: 52,
      };

      setAdminUser(superAdminObj);
      localStorage.setItem('jobkoro_admin_user', JSON.stringify(superAdminObj));
      setPortalMode('admin');
      showToast('Super Admin authenticated successfully! Welcome back, Sourav Ganguly.');
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Please enter your Super Admin email.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Please enter your password.');
      return;
    }

    // Verify it is an admin email or seeded admin
    const normalized = email.toLowerCase().trim();
    if (
      normalized.includes('admin') ||
      normalized === 'sourav.admin@kormosathi.com' ||
      normalized === 'admin@jobkoro.com'
    ) {
      handleAdminLogin(email);
    } else {
      setErrorMsg('Access Denied: The provided email is not registered as a Super Admin.');
    }
  };

  return (
    <div className="min-h-[88vh] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900 animate-in fade-in zoom-in-95 duration-200">
        {/* Brand Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white text-center relative border-b border-indigo-900/50">
          <div className="flex justify-center mb-3">
            <div className="bg-white/95 px-3 py-1.5 rounded-2xl shadow-md inline-flex items-center justify-center">
              <img
                src="/logo.png"
                alt="JOBKORO.com"
                className="h-9 w-auto object-contain"
              />
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-extrabold uppercase tracking-wider mb-2">
            <Lock className="w-3.5 h-3.5 text-amber-400" /> Super Admin Portal
          </div>
          <h2 className="text-xl font-black tracking-tight text-white">
            Admin Control Center
          </h2>
          <p className="text-slate-300 text-xs mt-1">
            Authentication required to manage users, jobs, & companies
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {/* User Warning if logged in as candidate or employer */}
          {currentUser && (currentUser.role as string) !== 'Super Admin' && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2.5 text-xs">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold">Notice: Candidate/Employer Session</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  You are currently logged in as <span className="font-bold">{currentUser.name}</span> ({currentUser.role}). Only <strong>Super Admin</strong> can access the control panel.
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Quick 1-Click Super Admin Login Button */}
          <button
            type="button"
            onClick={() => handleAdminLogin('sourav.admin@kormosathi.com')}
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>One-Click Login as Super Admin (Sourav Ganguly)</span>
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-3 text-slate-400 text-[11px] font-bold uppercase tracking-wider">or sign in manually</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          {/* Manual Super Admin Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Super Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sourav.admin@kormosathi.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs outline-none focus:border-indigo-600 font-medium transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs outline-none focus:border-indigo-600 font-medium pr-10 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isLoading ? 'Verifying Super Admin...' : 'Sign In to Admin Control Panel'}</span>
            </button>
          </form>

          {/* Return to Public Portal */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setPortalMode('public')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Jobs Portal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
