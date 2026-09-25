import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { X, User, Building2, ShieldCheck, Sparkles, CheckCircle2, Lock } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    setAuthModalOpen,
    authModalRole,
    setAuthModalRole,
    setCurrentUser,
    setAdminUser,
    setPortalMode,
    showToast,
  } = useApp();
  const { addUser } = useData();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  if (!authModalOpen) return null;

  const handleQuickLogin = (role: 'job_seeker' | 'employer' | 'admin') => {
    if (role === 'admin') {
      const adminObj = {
        id: 'ADM-01',
        name: 'Sourav Ganguly',
        email: email || 'admin@jobkoro.com',
        role: 'Super Admin' as const,
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
        status: 'Active' as const,
        lastActive: 'Just Now',
        permissionsCount: 52,
      };
      setAdminUser(adminObj);
      setPortalMode('admin');
      setAuthModalOpen(false);
      showToast('Authenticated as Super Admin! Redirected to Admin Control Panel.');
      return;
    }

    if (role === 'job_seeker') {
      const candidateUser = {
        id: 'USR-101',
        name: 'Aarav Sharma',
        email: email || 'aarav.sharma@example.com',
        role: 'Job Seeker' as const,
        type: 'job_seeker' as const,
        status: 'Active' as const,
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
        phone: '+91 98765 43210',
        location: 'Bengaluru, KA',
        joinedDate: '2026-01-15',
        headline: 'Senior Full Stack React Engineer',
        skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
        experienceYears: 4,
        expectedSalary: '₹14,00,000 - ₹18,00,000 / yr',
        resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      };
      setCurrentUser(candidateUser);
      setAuthModalOpen(false);
      showToast('Welcome back, Aarav Sharma! Candidate session active.');
    } else {
      const employerUser = {
        id: 'USR-102',
        name: 'Priya Mukherjee',
        email: email || 'priya.m@techcorp.in',
        role: 'Employer' as const,
        type: 'employer' as const,
        status: 'Active' as const,
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        phone: '+91 98301 11223',
        location: 'Bengaluru, KA',
        joinedDate: '2025-11-20',
        companyName: 'TechCorp Digital India',
      };
      setCurrentUser(employerUser);
      setAuthModalOpen(false);
      showToast('Welcome back, Priya Mukherjee! Employer session active.');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userRole = authModalRole;

    if (mode === 'register') {
      if (userRole === 'admin' || email.toLowerCase().includes('admin')) {
        const adminObj = {
          id: `ADM-${Date.now().toString().slice(-3)}`,
          name: name || 'Admin Manager',
          email: email,
          role: 'Super Admin' as const,
          avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
          status: 'Active' as const,
          lastActive: 'Just Now',
          permissionsCount: 52,
        };
        setAdminUser(adminObj);
        setPortalMode('admin');
        showToast(`Admin account created & authenticated as ${adminObj.name}!`);
      } else {
        const created = addUser({
          name: name || 'New Indian User',
          email: email || 'user@example.com',
          role: userRole === 'employer' ? 'Employer' : 'Job Seeker',
          type: userRole === 'employer' ? 'employer' : 'job_seeker',
          status: 'Active',
          verified: true,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
          phone: '+91 98000 11223',
          location: 'Delhi, IN',
        });
        setCurrentUser(created);
        showToast('Account registered successfully!');
      }
    } else {
      // Login mode
      if (userRole === 'admin') {
        const normalized = email.toLowerCase().trim();
        if (
          normalized.includes('admin') ||
          normalized === 'sourav.admin@kormosathi.com' ||
          normalized === 'admin@jobkoro.com'
        ) {
          const adminObj = {
            id: 'ADM-01',
            name: name || 'Sourav Ganguly',
            email: email || 'sourav.admin@kormosathi.com',
            role: 'Super Admin' as const,
            avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
            status: 'Active' as const,
            lastActive: 'Just Now',
            permissionsCount: 52,
          };
          setAdminUser(adminObj);
          localStorage.setItem('jobkoro_admin_user', JSON.stringify(adminObj));
          setPortalMode('admin');
          showToast('Super Admin authenticated successfully! Welcome back, Sourav Ganguly.');
        } else {
          showToast('Access Denied: Only Super Admin credentials can access the Admin Control Panel.');
          return;
        }
      } else {
        handleQuickLogin(userRole);
      }
    }
    setAuthModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl relative text-slate-900 text-xs">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="JOBKORO.com" className="h-8 w-auto object-contain" />
            <span className="text-slate-400 font-bold text-xs">| Auth</span>
          </div>
          <button
            onClick={() => setAuthModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            type="button"
            onClick={() => setAuthModalRole('job_seeker')}
            className={`py-2 px-2 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all ${
              authModalRole === 'job_seeker'
                ? 'bg-orange-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Job Seeker</span>
          </button>

          <button
            type="button"
            onClick={() => setAuthModalRole('employer')}
            className={`py-2 px-2 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all ${
              authModalRole === 'employer'
                ? 'bg-orange-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Employer</span>
          </button>

          <button
            type="button"
            onClick={() => setAuthModalRole('admin')}
            className={`py-2 px-2 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all ${
              authModalRole === 'admin'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Super Admin</span>
          </button>
        </div>

        {/* Dynamic Role Notice */}
        {authModalRole === 'admin' && (
          <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-900 flex items-start gap-2.5">
            <Lock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-xs text-indigo-900">Admin Control Authorization</p>
              <p className="text-[11px] text-indigo-700 mt-0.5 leading-relaxed">
                Only authenticated Super Admin credentials can modify system records, manage users, and update job postings in the Admin Panel.
              </p>
            </div>
          </div>
        )}

        {/* One-Click Quick Demo Login Button */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-slate-900">Instant Demo Login</span>
            <Sparkles className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-slate-500 text-[11px]">
            {authModalRole === 'job_seeker'
              ? 'Login as Candidate (Aarav Sharma - Senior React Engineer)'
              : authModalRole === 'employer'
              ? 'Login as Employer (Priya Mukherjee - TechCorp Digital)'
              : 'Authenticate as Super Admin (Sourav Ganguly)'}
          </p>

          <button
            type="button"
            onClick={() => handleQuickLogin(authModalRole)}
            className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-extrabold border border-slate-200 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>One-Click Login as {authModalRole === 'admin' ? 'Super Admin' : authModalRole === 'employer' ? 'Employer' : 'Candidate'}</span>
          </button>
        </div>

        {/* Manual Login/Register Form */}
        <form onSubmit={handleFormSubmit} className="space-y-3 pt-2 border-t border-slate-200">
          <div className="flex justify-between items-center text-xs font-bold mb-2">
            <span className="text-slate-800">{mode === 'login' ? 'Account Login' : 'Create New Account'}</span>
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-orange-600 hover:underline"
            >
              {mode === 'login' ? 'Need an account? Register' : 'Have an account? Login'}
            </button>
          </div>

          {mode === 'register' && (
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={authModalRole === 'admin' ? 'Sourav Ganguly' : 'Aarav Sharma'}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={authModalRole === 'admin' ? 'admin@jobkoro.com' : 'aarav@example.com'}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-md shadow-orange-500/20 transition-all mt-2 cursor-pointer"
          >
            {mode === 'login' ? `Login as ${authModalRole === 'admin' ? 'Admin' : authModalRole === 'employer' ? 'Employer' : 'Candidate'}` : 'Register Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
