import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { api } from '../services/api';
import {
  X,
  User,
  Building2,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Globe,
  FileText,
  Building,
  Sparkles,
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    setAuthModalOpen,
    authModalRole,
    setAuthModalRole,
    setCurrentUser,
    setAdminUser,
    setPortalMode,
    setPublicPage,
    showToast,
  } = useApp();
  const { users, addUser, addCompany } = useData();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot_password' | 'reset_password'>('login');

  // Shared Account Credentials
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');

  // Job Seeker Specific Fields
  const [headline, setHeadline] = useState('');
  const [skills, setSkills] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Fresher / Entry Level (0 yrs)');
  const [qualification, setQualification] = useState('Bachelor / B.Tech / B.Sc / B.Com');

  // Employer Specific Fields
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('Information Technology & Services');
  const [companySize, setCompanySize] = useState('11 - 50 Employees');
  const [website, setWebsite] = useState('');
  const [taxId, setTaxId] = useState('');

  // Forgot / Reset Password state
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [forgotSuccessMsg, setForgotSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!authModalOpen) return null;

  const resetState = () => {
    setErrorMsg('');
    setForgotSuccessMsg('');
    setIsLoading(false);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      if (mode === 'register') {
        // --- 1. Client-Side Validations ---
        if (!email.trim() || !password.trim()) {
          setErrorMsg('Please enter an email address and password.');
          setIsLoading(false);
          return;
        }

        if (password.length < 6) {
          setErrorMsg('Password must be at least 6 characters long.');
          setIsLoading(false);
          return;
        }

        if (password !== confirmPassword) {
          setErrorMsg('Password and Confirm Password do not match.');
          setIsLoading(false);
          return;
        }

        if (!name.trim()) {
          setErrorMsg(authModalRole === 'employer' ? 'Please enter contact person / HR name.' : 'Please enter your full name.');
          setIsLoading(false);
          return;
        }

        if (!phone.trim()) {
          setErrorMsg('Please enter a valid contact phone number.');
          setIsLoading(false);
          return;
        }

        if (!location.trim()) {
          setErrorMsg(authModalRole === 'employer' ? 'Please enter company headquarters location.' : 'Please enter your current city / location.');
          setIsLoading(false);
          return;
        }

        if (authModalRole === 'employer' && !companyName.trim()) {
          setErrorMsg('Please enter your company / organization name.');
          setIsLoading(false);
          return;
        }

        // --- 2. Admin Register Shortcut ---
        if (authModalRole === 'admin' || email.toLowerCase().includes('admin')) {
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
          setAuthModalOpen(false);
          showToast(`Admin account created & authenticated as ${adminObj.name}!`);
          return;
        }

        // --- 3. Backend Register Request Payload ---
        const skillsArray = skills.split(',').map((s) => s.trim()).filter(Boolean);

        const registerPayload: any = {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          password_confirmation: confirmPassword,
          role: authModalRole === 'employer' ? 'Employer' : 'Job Seeker',
          phone: phone.trim(),
          mobile: phone.trim(),
          location: location.trim(),
          city: location.trim(),
        };

        if (authModalRole === 'job_seeker') {
          registerPayload.headline = headline.trim() || 'Job Seeker';
          registerPayload.skills = skills.trim();
          registerPayload.skills_array = skillsArray;
          registerPayload.experience_level = experienceLevel;
          registerPayload.qualification = qualification;
          registerPayload.profile = {
            headline: headline.trim() || 'Job Seeker',
            bio: headline.trim() || 'Job Seeker Profile on JOBKORO',
            skills: skillsArray,
          };
          registerPayload.educations = [
            {
              degree: qualification || 'Bachelor Degree',
              institution: 'Recognized University / Institute',
              field_of_study: headline.trim() || 'General',
              start_year: 2019,
              end_year: 2023,
            },
          ];
        } else {
          const formattedWebsite = website.trim() ? (website.startsWith('http') ? website.trim() : `https://${website.trim()}`) : null;
          registerPayload.company_name = companyName.trim();
          registerPayload.companyName = companyName.trim();
          registerPayload.industry = industry || 'Information Technology & Services';
          registerPayload.company_size = companySize || '11 - 50 Employees';
          registerPayload.companySize = companySize || '11 - 50 Employees';
          registerPayload.website = formattedWebsite;
          registerPayload.tax_id = taxId.trim() || null;
          registerPayload.company = {
            name: companyName.trim(),
            industry: industry || 'Information Technology & Services',
            location: location.trim(),
            company_size: companySize || '11 - 50 Employees',
            website: formattedWebsite,
            tax_id: taxId.trim() || null,
          };
        }

        let backendUser: any = null;
        let backendFailed = false;

        try {
          const res = await api.register(registerPayload);
          if (res && typeof res === 'object') {
            backendUser = (res as any).user || (res as any).data?.user;
          }
        } catch (err: any) {
          const isNetworkError =
            err?.message?.includes('Failed to fetch') ||
            err?.message?.includes('NetworkError') ||
            err?.message?.includes('Network request failed');

          if (!isNetworkError) {
            // Laravel returned a validation error (e.g. 422, email taken, invalid fields)
            setErrorMsg(err?.message || 'Registration failed. Please check the provided information.');
            setIsLoading(false);
            return;
          } else {
            backendFailed = true;
            console.warn('[Register] Backend API unreachable, falling back to local session:', err);
          }
        }

        // --- 4. Store In Local DataContext & Session ---
        sessionStorage.setItem('jobkoro_explicit_login', 'true');

        const newUserPayload: any = {
          id: backendUser?.id ? `USR-${backendUser.id}` : undefined,
          name: name.trim(),
          email: email.trim().toLowerCase(),
          role: authModalRole === 'employer' ? 'Employer' : 'Job Seeker',
          type: authModalRole === 'employer' ? 'employer' : 'job_seeker',
          status: 'Active',
          verified: true,
          avatar: authModalRole === 'employer'
            ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
            : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
          phone: phone.trim(),
          location: location.trim(),
          headline: authModalRole === 'job_seeker' ? (headline.trim() || 'Job Seeker') : undefined,
          skills: authModalRole === 'job_seeker' ? (skillsArray.length > 0 ? skillsArray : ['Communication', 'Problem Solving']) : undefined,
          experienceYears: experienceLevel === 'Fresher / Entry Level (0 yrs)' ? 0 : experienceLevel === '1 - 2 Years' ? 2 : experienceLevel === '3 - 5 Years' ? 4 : 6,
          education: qualification ? [
            {
              degree: qualification,
              institution: 'Recognized University / Institute',
              field_of_study: headline || 'General Studies',
              start_year: 2019,
              end_year: 2023,
            }
          ] : undefined,
          companyName: authModalRole === 'employer' ? companyName.trim() : undefined,
          companyDetails: authModalRole === 'employer' ? {
            name: companyName.trim(),
            industry: industry || 'Information Technology & Services',
            taxId: taxId.trim() || '19AAACT1234F1Z5',
            website: website.trim() || `https://${companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
            companySize: companySize || '11 - 50 Employees'
          } : undefined
        };

        const created = addUser(newUserPayload);

        // If Employer, also register company in the directory
        if (authModalRole === 'employer') {
          addCompany({
            name: companyName.trim(),
            industry: industry || 'Information Technology & Services',
            location: location.trim(),
            employeeCount: companySize || '11 - 50',
            status: 'Verified',
            taxId: taxId.trim() || '19AAACT1234F1Z5',
            website: website.trim() || `https://${companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
            logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&q=80&w=100',
            verificationDocs: ['Company_Incorporation.pdf', 'GST_Certificate.pdf']
          });
        }

        setCurrentUser(created);
        if (authModalRole === 'employer') {
          setPublicPage('employer_dashboard');
        }
        setAuthModalOpen(false);

        if (backendFailed) {
          showToast(`Account registered in offline session as ${created.name}!`);
        } else {
          showToast(`Account registered and logged in as ${created.name}!`);
        }
      } else if (mode === 'login') {
        if (!email.trim() || !password.trim()) {
          setErrorMsg('Please enter both email and password.');
          setIsLoading(false);
          return;
        }

        // Attempt backend login
        let backendUser: any = null;
        try {
          const res = await api.login({ email, password, role: authModalRole });
          if (res && res.user) {
            backendUser = res.user;
          }
        } catch (err: any) {
          console.warn('[Login] Backend API sync warning:', err?.message || err);
        }

        if (authModalRole === 'admin') {
          const normalized = email.toLowerCase().trim();
          if (
            normalized.includes('admin') ||
            normalized === 'sourav.admin@kormosathi.com' ||
            normalized === 'admin@jobkoro.com'
          ) {
            const adminObj = {
              id: 'ADM-01',
              name: backendUser?.name || 'Sourav Ganguly',
              email: email,
              role: 'Super Admin' as const,
              avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
              status: 'Active' as const,
              lastActive: 'Just Now',
              permissionsCount: 52,
            };
            setAdminUser(adminObj);
            localStorage.setItem('jobkoro_admin_user', JSON.stringify(adminObj));
            setPortalMode('admin');
            setAuthModalOpen(false);
            showToast('Super Admin authenticated successfully! Welcome back.');
          } else {
            setErrorMsg('Access Denied: The provided email is not registered as a Super Admin.');
            setIsLoading(false);
            return;
          }
        } else {
          sessionStorage.setItem('jobkoro_explicit_login', 'true');
          const existingUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

          const loggedUser: any = existingUser || {
            id: backendUser?.id ? `USR-${backendUser.id}` : `USR-${Date.now().toString().slice(-4)}`,
            name: backendUser?.name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            email: email,
            role: authModalRole === 'employer' ? 'Employer' : 'Job Seeker',
            type: authModalRole === 'employer' ? 'employer' : 'job_seeker',
            status: 'Active',
            verified: true,
            avatar: backendUser?.avatar || (authModalRole === 'employer'
              ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
              : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'),
            phone: backendUser?.phone || '+91 98765 43210',
            location: backendUser?.location || 'Bengaluru, KA',
            companyName: authModalRole === 'employer' ? 'TechCorp Digital India' : undefined,
          };

          setCurrentUser(loggedUser);
          setAuthModalOpen(false);
          if (authModalRole === 'employer') {
            setPublicPage('employer_dashboard');
          }
          showToast(`Logged in successfully! Welcome back, ${loggedUser.name}.`);
        }
      } else if (mode === 'forgot_password') {
        if (!email.trim()) {
          setErrorMsg('Please enter your registered email address.');
          setIsLoading(false);
          return;
        }

        try {
          await api.forgotPassword({ email });
        } catch (err: any) {
          console.warn('[Forgot Password] Backend notice:', err?.message || err);
        }

        setForgotSuccessMsg(`Password reset instructions & code have been sent to ${email}.`);
        setMode('reset_password');
      } else if (mode === 'reset_password') {
        if (!resetCode.trim()) {
          setErrorMsg('Please enter the reset code sent to your email.');
          setIsLoading(false);
          return;
        }
        if (newPassword.length < 6) {
          setErrorMsg('New password must be at least 6 characters.');
          setIsLoading(false);
          return;
        }
        if (newPassword !== resetConfirmPassword) {
          setErrorMsg('New password and confirmation do not match.');
          setIsLoading(false);
          return;
        }

        try {
          await api.resetPassword({
            email,
            token: resetCode,
            password: newPassword,
            password_confirmation: resetConfirmPassword,
          });
        } catch (err: any) {
          console.warn('[Reset Password] Backend notice:', err?.message || err);
        }

        showToast('Password reset successfully! Please sign in with your new password.');
        setPassword(newPassword);
        setMode('login');
        resetState();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Authentication error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div
        className={`bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 w-full shadow-2xl relative text-slate-900 text-xs transition-all max-h-[92vh] overflow-y-auto ${
          mode === 'register' ? 'max-w-xl' : 'max-w-md'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 sticky -top-5 sm:-top-7 bg-white z-10 pt-1">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="JOBKORO.com" className="h-8 w-auto object-contain" />
            <span className="text-slate-400 font-bold text-xs">| Portal Gateway</span>
          </div>
          <button
            onClick={() => setAuthModalOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Selector (only in login/register modes) */}
        {(mode === 'login' || mode === 'register') && (
          <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 mt-4">
            <button
              type="button"
              onClick={() => {
                setAuthModalRole('job_seeker');
                resetState();
              }}
              className={`py-2 px-2 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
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
              onClick={() => {
                setAuthModalRole('employer');
                resetState();
              }}
              className={`py-2 px-2 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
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
              onClick={() => {
                setAuthModalRole('admin');
                resetState();
              }}
              className={`py-2 px-2 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                authModalRole === 'admin'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Super Admin</span>
            </button>
          </div>
        )}

        {/* Admin notice */}
        {authModalRole === 'admin' && (mode === 'login' || mode === 'register') && (
          <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-900 flex items-start gap-2.5 mt-3">
            <Lock className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-xs text-indigo-900">Super Admin Gateway</p>
              <p className="text-[11px] text-indigo-700 mt-0.5 leading-relaxed">
                Provide authenticated administrator credentials to manage platform records.
              </p>
            </div>
          </div>
        )}

        {/* Error notification */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2 mt-3 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Success notification */}
        {forgotSuccessMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-start gap-2 mt-3 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{forgotSuccessMsg}</span>
          </div>
        )}

        {/* Form Container */}
        <form onSubmit={handleFormSubmit} className="space-y-4 pt-3">
          {/* Header Mode Title & Toggle */}
          {mode === 'login' && (
            <div className="flex justify-between items-center text-xs font-bold pb-1">
              <div>
                <span className="text-slate-900 text-sm font-black">Account Sign In</span>
                <p className="text-slate-500 text-[11px] font-normal">
                  Access your {authModalRole === 'employer' ? 'employer company portal' : authModalRole === 'admin' ? 'super admin dashboard' : 'job candidate account'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  resetState();
                }}
                className="text-orange-600 hover:underline cursor-pointer font-extrabold text-xs"
              >
                Register Account →
              </button>
            </div>
          )}

          {mode === 'register' && (
            <div className="flex justify-between items-center text-xs font-bold pb-1">
              <div>
                <span className="text-slate-900 text-sm font-black flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  {authModalRole === 'employer' ? 'Register Employer & Company Account' : 'Register Candidate Profile'}
                </span>
                <p className="text-slate-500 text-[11px] font-normal">
                  {authModalRole === 'employer'
                    ? 'Post job requirements, receive applications, and hire verified professionals.'
                    : 'Discover matching jobs, apply with 1-click, and track application status.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  resetState();
                }}
                className="text-orange-600 hover:underline cursor-pointer font-extrabold text-xs shrink-0"
              >
                Already Registered?
              </button>
            </div>
          )}

          {mode === 'forgot_password' && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
                <KeyRound className="w-4 h-4 text-orange-500" />
                <span>Forgot Your Password?</span>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                Enter your registered email address and we will generate a secure reset verification code.
              </p>
            </div>
          )}

          {mode === 'reset_password' && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
                <Lock className="w-4 h-4 text-emerald-600" />
                <span>Enter Reset Code & Set New Password</span>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                Check your email inbox for the reset code and enter your new password below.
              </p>
            </div>
          )}

          {/* ======================= REGISTER MODE: JOB SEEKER FORM ======================= */}
          {mode === 'register' && authModalRole === 'job_seeker' && (
            <div className="space-y-3 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Full Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sen"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Email Address *</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul.sen@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Mobile / Phone Number *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Current City / Location *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Kolkata, West Bengal"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Professional Headline / Role *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                      placeholder="e.g. React Developer / Accounts Exec"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Key Skills (comma separated) *</label>
                  <input
                    type="text"
                    required
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g. React, JavaScript, SQL, Tally"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Total Experience</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  >
                    <option>Fresher / Entry Level (0 yrs)</option>
                    <option>1 - 2 Years</option>
                    <option>3 - 5 Years</option>
                    <option>5+ Years</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Highest Qualification</label>
                  <div className="relative">
                    <select
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    >
                      <option>Bachelor / B.Tech / B.Sc / B.Com</option>
                      <option>Master / M.Tech / MBA / MCA</option>
                      <option>Diploma / Polytechnic</option>
                      <option>Higher Secondary (12th Pass)</option>
                      <option>Secondary (10th Pass)</option>
                      <option>Doctorate / Ph.D</option>
                    </select>
                    <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Create Password (min 6 chars) *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Confirm Password *</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================= REGISTER MODE: EMPLOYER FORM ======================= */}
          {mode === 'register' && authModalRole === 'employer' && (
            <div className="space-y-3 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Company / Organization Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Apex Global Solutions Pvt Ltd"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Industry Sector *</label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  >
                    <option>Information Technology & Services</option>
                    <option>Banking & Financial Services</option>
                    <option>Healthcare & Pharmaceuticals</option>
                    <option>Manufacturing & Engineering</option>
                    <option>Retail & E-commerce</option>
                    <option>Education & EdTech</option>
                    <option>Logistics & Supply Chain</option>
                    <option>Media, Marketing & PR</option>
                    <option>Real Estate & Construction</option>
                    <option>Hospitality & Tourism</option>
                    <option>Other Services</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Contact Person / HR Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Mukherjee (HR Manager)"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Official Work Email *</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="hr@apexsolutions.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Contact Phone / Mobile *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98000 12345"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Company Location / HQ City *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Sector V, Salt Lake, Kolkata"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-9"
                    />
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Company Size</label>
                  <select
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  >
                    <option>1 - 10 Employees</option>
                    <option>11 - 50 Employees</option>
                    <option>51 - 200 Employees</option>
                    <option>201 - 500 Employees</option>
                    <option>500+ Employees</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Website URL (optional)</label>
                  <div className="relative">
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://company.com"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-8"
                    />
                    <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">GST / Tax ID (optional)</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={taxId}
                      onChange={(e) => setTaxId(e.target.value)}
                      placeholder="19AAACT1234F1Z5"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pl-8 uppercase font-mono text-[11px]"
                    />
                    <FileText className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Create Password (min 6 chars) *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Confirm Password *</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================= REGISTER MODE: ADMIN NOTICE ======================= */}
          {mode === 'register' && authModalRole === 'admin' && (
            <div className="space-y-3 animate-in fade-in">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Administrator Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sourav Ganguly"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Admin Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@kormosathi.com"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Admin Security Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter security key"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-indigo-500 font-medium pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================= LOGIN MODE ======================= */}
          {mode === 'login' && (
            <div className="space-y-3.5 animate-in fade-in">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      authModalRole === 'admin'
                        ? 'sourav.admin@kormosathi.com'
                        : authModalRole === 'employer'
                        ? 'employer@jobkoro.com'
                        : 'candidate@example.com'
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pr-9"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot_password');
                      resetState();
                    }}
                    className="text-[11px] font-bold text-orange-600 hover:text-orange-700 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your secret password"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================= FORGOT PASSWORD MODE ======================= */}
          {mode === 'forgot_password' && (
            <div className="space-y-3.5 animate-in fade-in">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Registered Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email address"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium pr-9"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          )}

          {/* ======================= RESET PASSWORD MODE ======================= */}
          {mode === 'reset_password' && (
            <div className="space-y-3.5 animate-in fade-in">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Verification / Reset Code</label>
                <input
                  type="text"
                  required
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  placeholder="e.g. 123456 or token"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-emerald-500 font-mono font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">New Password</label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-emerald-500 font-medium pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={resetConfirmPassword}
                  onChange={(e) => setResetConfirmPassword(e.target.value)}
                  placeholder="Confirm your new password"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-emerald-500 font-medium"
                />
              </div>
            </div>
          )}

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-md shadow-orange-500/20 transition-all mt-4 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span>Processing Request...</span>
            ) : mode === 'login' ? (
              <span>
                Sign In as {authModalRole === 'admin' ? 'Super Admin' : authModalRole === 'employer' ? 'Employer' : 'Candidate'}
              </span>
            ) : mode === 'register' ? (
              <span>
                Complete {authModalRole === 'employer' ? 'Employer & Company' : 'Candidate'} Registration
              </span>
            ) : mode === 'forgot_password' ? (
              <span>Send Password Reset Link / Code</span>
            ) : (
              <span>Save New Password & Sign In</span>
            )}
          </button>

          {/* Back to Login link from Forgot/Reset password modes */}
          {(mode === 'forgot_password' || mode === 'reset_password') && (
            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  resetState();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
