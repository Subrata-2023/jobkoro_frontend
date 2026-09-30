import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Briefcase,
  Search,
  Building2,
  User,
  PhoneCall,
  PlusCircle,
  LogIn,
  Bookmark,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  KeyRound,
  BookOpen,
} from 'lucide-react';

export const PublicHeader: React.FC = () => {
  const {
    publicPage,
    setPublicPage,
    currentUser,
    setCurrentUser,
    adminUser,
    savedJobIds,
    setAuthModalOpen,
    setAuthModalRole,
    setChangePasswordModalOpen,
    setPortalMode,
    showToast,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navItems = [
    { key: 'home', label: 'Home', icon: <Briefcase className="w-4 h-4" /> },
    { key: 'jobs', label: 'Find Jobs', icon: <Search className="w-4 h-4" /> },
    { key: 'blogs', label: 'Career Blog', icon: <BookOpen className="w-4 h-4" /> },
    { key: 'about', label: 'About', icon: <Building2 className="w-4 h-4" /> },
    { key: 'contact', label: 'Contact', icon: <PhoneCall className="w-4 h-4" /> },
  ];

  const handlePostJobClick = () => {
    if (!currentUser) {
      setAuthModalRole('employer');
      setAuthModalOpen(true);
      showToast('Please login or register as an Employer to post a job opening.');
      return;
    }
    setPublicPage('employer_dashboard');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Branding */}
        <button
          onClick={() => setPublicPage('home')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <img
            src="/logo.png"
            alt="JOBKORO.com - Job Khojo, Career Banao"
            className="h-11 sm:h-14 w-auto object-contain group-hover:scale-105 transition-transform"
          />
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = publicPage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setPublicPage(item.key as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${isActive
                  ? 'bg-orange-50 text-orange-600 border border-orange-200 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Post a Job CTA Button */}
          <button
            onClick={handlePostJobClick}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-md shadow-orange-500/20 transition-all hover:scale-105 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post a Job</span>
          </button>

          {/* User Account / Login Button */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-orange-500/40 transition-all text-left"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-xl object-cover ring-2 ring-orange-500/30"
                />
                <div className="hidden lg:block leading-tight">
                  <p className="text-xs font-extrabold text-slate-900 truncate max-w-[110px]">{currentUser.name}</p>
                  <p className="text-[10px] font-semibold text-orange-600">{currentUser.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-500" />
              </button>

              {/* Profile Dropdown */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-white border border-slate-200 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200 text-xs">
                  <div className="p-3 border-b border-slate-100">
                    <p className="font-extrabold text-slate-900">{currentUser.name}</p>
                    <p className="text-slate-500 text-[11px] truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-orange-600 border border-orange-200">
                      {currentUser.role} Account
                    </span>
                  </div>

                  <div className="py-1 space-y-0.5">
                    <button
                      onClick={() => {
                        setPublicPage('candidate_dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                    >
                      <User className="w-4 h-4 text-orange-500" />
                      <span>Candidate Profile & Applications</span>
                    </button>

                    <button
                      onClick={() => {
                        setPublicPage('candidate_dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Bookmark className="w-4 h-4 text-amber-500" />
                        <span>Saved Jobs</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-orange-600">
                        {savedJobIds.length}
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        setPublicPage('employer_dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:bg-cyan-50 hover:text-cyan-600 transition-colors"
                    >
                      <Building2 className="w-4 h-4 text-cyan-600" />
                      <span>Employer Post & Recruitment</span>
                    </button>

                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        if (adminUser && adminUser.role === 'Super Admin') {
                          setPortalMode('admin');
                        } else {
                          setAuthModalRole('admin');
                          setAuthModalOpen(true);
                          showToast('Super Admin login required to enter Admin Control Panel.');
                        }
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors font-bold cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>Admin Control Panel</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        setChangePasswordModalOpen(true);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors font-medium cursor-pointer"
                    >
                      <KeyRound className="w-4 h-4 text-orange-500" />
                      <span>Change Password</span>
                    </button>
                  </div>

                  <div className="pt-1 border-t border-slate-100">
                    <button
                      onClick={() => {
                        sessionStorage.removeItem('jobkoro_explicit_login');
                        setCurrentUser(null);
                        setProfileDropdownOpen(false);
                        showToast('Logged out successfully.');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors font-semibold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout Account</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                setAuthModalRole('job_seeker');
                setAuthModalOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 font-bold text-xs transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-orange-500" />
              <span>Login / Register</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="xl:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <nav className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setPublicPage(item.key as any);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left ${publicPage === item.key
                  ? 'bg-orange-50 text-orange-600 border border-orange-200'
                  : 'bg-slate-50 text-slate-700'
                  }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                handlePostJobClick();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xs"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post a Job for Free</span>
            </button>

            {!currentUser && (
              <button
                onClick={() => {
                  setAuthModalRole('job_seeker');
                  setAuthModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-bold text-xs"
              >
                <LogIn className="w-4 h-4 text-orange-500" />
                <span>Login / Register</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
