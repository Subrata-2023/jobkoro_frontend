import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import {
  Building2,
  PlusCircle,
  Briefcase,
  Users,
  FileText,
  Trash2,
  ExternalLink,
  Send,
  KeyRound,
} from 'lucide-react';

export const EmployerDashboardView: React.FC = () => {
  const { currentUser, setAuthModalOpen, setAuthModalRole, setChangePasswordModalOpen, setPublicPage, showToast } = useApp();
  const { jobs, applications, addJob, updateApplicationStatus, deleteJob, categories } = useData();

  const [activeTab, setActiveTab] = useState<'post_job' | 'manage_jobs' | 'applications'>('post_job');

  // New Job Post Form State
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState(
    currentUser?.companyName || (currentUser?.role === 'Employer' ? currentUser.name : 'TechCorp Digital India')
  );
  const [location, setLocation] = useState(currentUser?.location || 'Bengaluru, KA');
  const [category, setCategory] = useState('Software & IT');
  const [type, setType] = useState<'Full-Time' | 'Part-Time' | 'Remote' | 'Contract' | 'Internship'>('Full-Time');
  const [workMode, setWorkMode] = useState<'On-site' | 'Remote' | 'Hybrid'>('Hybrid');
  const [salary, setSalary] = useState('₹10,00,000 - ₹15,00,000 / yr');
  const [experienceRequired, setExperienceRequired] = useState('3 - 5 Years');
  const [skillsInput, setSkillsInput] = useState('React.js, TypeScript, Node.js, Tailwind CSS');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (currentUser) {
      if (currentUser.companyName) setCompany(currentUser.companyName);
      else if (currentUser.role === 'Employer') setCompany(currentUser.name);
      if (currentUser.location) setLocation(currentUser.location);
    }
  }, [currentUser]);

  // If user is not logged in, show Employer Login Required gate
  if (!currentUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[65vh] flex items-center justify-center">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl max-w-lg w-full">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shadow-md">
            <Building2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Employer Login Required</h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              You must be logged in with an Employer account to post job openings, manage company listings, and review candidate applications.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setAuthModalRole('employer');
                setAuthModalOpen(true);
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
            >
              Login / Register as Employer
            </button>
            <button
              onClick={() => setPublicPage('jobs')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-all cursor-pointer"
            >
              Browse Open Jobs
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Employer posted jobs
  const employerJobs = jobs.filter(
    (j) =>
      (company && j.company.toLowerCase().includes(company.toLowerCase())) ||
      j.company.toLowerCase().includes('techcorp')
  );

  // Received applications for employer jobs
  const employerApplications = applications.filter((a) =>
    employerJobs.some((j) => j.title.toLowerCase() === a.jobTitle.toLowerCase() || j.id === a.jobId)
  );

  const pendingApprovalsCount = employerJobs.filter((j) => j.status === 'Pending').length;
  const activeJobsCount = employerJobs.filter((j) => j.status === 'Active' || j.status === 'Featured').length;

  const handlePostJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      setAuthModalRole('employer');
      setAuthModalOpen(true);
      showToast('Please login as an Employer before posting a job.');
      return;
    }

    const created = addJob({
      title,
      company: company || currentUser.companyName || currentUser.name || 'Company',
      companyLogo: currentUser.avatar || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
      location,
      category,
      type,
      workMode,
      salary,
      expiryDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      description,
      experienceRequired,
      skillsRequired: skillsInput.split(',').map((s) => s.trim()).filter(Boolean),
      status: 'Pending', // Requires Admin Approval before public view!
    });

    if (created) {
      setTitle('');
      setDescription('');
      showToast('🎉 Job submitted successfully! It is now pending Admin approval before going live.');
      setActiveTab('manage_jobs');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 bg-white text-slate-900 min-h-screen">
      {/* Employer Metrics Header */}
      <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-400 p-0.5 shadow-lg shadow-orange-500/20 shrink-0">
              <div className="w-full h-full bg-[#0B192C] rounded-[14px] flex items-center justify-center">
                <Building2 className="w-8 h-8 text-orange-400" />
              </div>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-100">{company}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Verified GST Employer
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Pan-India Recruitment Hub • Tax ID: 29AAACT1234F1Z5</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => setChangePasswordModalOpen(true)}
              className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-orange-500/40 text-slate-300 text-xs font-bold transition-all cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-orange-400" />
              <span>Change Password</span>
            </button>

            <button
              onClick={() => setActiveTab('post_job')}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-orange-500/25 transition-all hover:scale-105 cursor-pointer"
            >
              <PlusCircle className="w-4.5 h-4.5" />
              <span>Post New Job Opening</span>
            </button>
          </div>
        </div>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">Active Live Jobs</span>
            <p className="text-2xl font-black text-emerald-400 mt-1">{activeJobsCount}</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">Applications Received</span>
            <p className="text-2xl font-black text-orange-400 mt-1">{employerApplications.length}</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">Pending Admin Approval</span>
            <p className="text-2xl font-black text-amber-400 mt-1">{pendingApprovalsCount}</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">Shortlisted Candidates</span>
            <p className="text-2xl font-black text-cyan-400 mt-1">
              {employerApplications.filter((a) => a.status === 'Shortlisted' || a.status === 'Interview').length}
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Tabs */}
      <div className="flex border-b border-slate-200 gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('post_job')}
          className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs font-extrabold transition-all border shrink-0 ${
            activeTab === 'post_job'
              ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post a New Job</span>
        </button>

        <button
          onClick={() => setActiveTab('manage_jobs')}
          className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs font-extrabold transition-all border shrink-0 ${
            activeTab === 'manage_jobs'
              ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Manage Posted Jobs ({employerJobs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('applications')}
          className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs font-extrabold transition-all border shrink-0 ${
            activeTab === 'applications'
              ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Review Candidate Applications ({employerApplications.length})</span>
        </button>
      </div>

      {/* Tab 1: Post New Job Form */}
      {activeTab === 'post_job' && (
        <form onSubmit={handlePostJobSubmit} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 text-xs shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h3 className="font-black text-base text-slate-900">Create New Job Listing</h3>
              <p className="text-slate-500 text-[11px] mt-0.5">
                Jobs posted by employers are sent to the Admin queue for approval before public display on JOBKORO.com.
              </p>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Job for Admin Approval</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Job Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior React Frontend Developer"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Company Name</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Location / City</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bengaluru, KA or Remote"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Job Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 cursor-pointer font-medium"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Employment Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 cursor-pointer font-medium"
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Work Mode</label>
              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 cursor-pointer font-medium"
              >
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Salary Package String</label>
              <input
                type="text"
                required
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. ₹12,00,000 - ₹18,00,000 / yr"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Experience Required</label>
              <input
                type="text"
                required
                value={experienceRequired}
                onChange={(e) => setExperienceRequired(e.target.value)}
                placeholder="e.g. 3 - 5 Years"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Required Skills (Comma Separated)</label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="React.js, TypeScript, Node.js, Tailwind CSS"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Detailed Job Description & Requirements</label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe core responsibilities, team environment, key requirements, and benefits..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
            />
          </div>
        </form>
      )}

      {/* Tab 2: Manage Posted Jobs */}
      {activeTab === 'manage_jobs' && (
        <div className="space-y-4">
          <h3 className="text-lg font-black text-slate-900">Company Posted Jobs</h3>
          <div className="space-y-3">
            {employerJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900">{job.title}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        job.status === 'Active' || job.status === 'Featured'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : job.status === 'Pending'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-rose-100 text-rose-800 border-rose-300'
                      }`}
                    >
                      Status: {job.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">
                    {job.location} • {job.salary} • Posted {job.postedDate}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-extrabold text-orange-600">
                    {job.applicationsCount} Applicants
                  </span>

                  <button
                    onClick={() => {
                      deleteJob(job.id);
                      showToast('Job listing deleted.');
                    }}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-slate-200"
                    title="Delete Job"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Candidate Applications Manager */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          <h3 className="text-lg font-black text-slate-900">Review Received Candidate Applications</h3>
          {employerApplications.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-3 shadow-sm">
              <Users className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-slate-800 font-bold text-sm">No applications received yet for your posted jobs.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {employerApplications.map((app) => (
                <div key={app.id} className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={app.candidateAvatar}
                        alt={app.candidateName}
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-orange-500/30"
                      />
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900">{app.candidateName}</h4>
                        <p className="text-xs text-slate-500">
                          Applied for <span className="text-orange-600 font-semibold">{app.jobTitle}</span> • {app.appliedDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-700 mr-2">Status:</span>
                      {(['New', 'Shortlisted', 'Interview', 'Selected', 'Rejected'] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => {
                            updateApplicationStatus(app.id, st);
                            showToast(`Application status updated to ${st}`);
                          }}
                          className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all ${
                            app.status === st
                              ? 'bg-orange-500 text-slate-950 shadow-md'
                              : 'bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-slate-700">
                      <span>Experience: <strong className="text-slate-900">{app.experience}</strong></span>
                      <span>Expected Salary: <strong className="text-orange-600">{app.expectedSalary}</strong></span>
                      <span>Email: <strong className="text-slate-900">{app.candidateEmail}</strong></span>
                    </div>

                    {app.coverNote && (
                      <p className="text-slate-600 italic text-[11px] pt-1 border-t border-slate-200">
                        "{app.coverNote}"
                      </p>
                    )}

                    <div className="pt-2 flex items-center justify-between">
                      <a
                        href={app.resumeUrl || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Download Candidate Resume PDF</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
