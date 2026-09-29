import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import {
  Briefcase,
  MapPin,
  Building2,
  Calendar,
  CheckCircle2,
  Bookmark,
  ArrowLeft,
  Send,
  Sparkles,
  ShieldCheck,
  X,
  FileText,
  Lock,
} from 'lucide-react';

export const PublicJobDetailView: React.FC = () => {
  const {
    selectedJobId,
    setPublicPage,
    currentUser,
    savedJobIds,
    toggleSaveJob,
    setAuthModalOpen,
    setAuthModalRole,
    showToast,
  } = useApp();
  const { jobs, applyToJob, applications } = useData();

  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [candidateName, setCandidateName] = useState(currentUser?.name || '');
  const [candidateEmail, setCandidateEmail] = useState(currentUser?.email || '');
  const [candidatePhone, setCandidatePhone] = useState(currentUser?.phone || '');
  const [experience, setExperience] = useState(
    currentUser?.experienceYears ? `${currentUser.experienceYears} Years` : '3 Years'
  );
  const [expectedSalary, setExpectedSalary] = useState(currentUser?.expectedSalary || '₹14,00,000 / yr');
  const [coverNote, setCoverNote] = useState('');

  useEffect(() => {
    if (currentUser) {
      setCandidateName(currentUser.name || '');
      setCandidateEmail(currentUser.email || '');
      if (currentUser.phone) setCandidatePhone(currentUser.phone);
      if (currentUser.experienceYears) setExperience(`${currentUser.experienceYears} Years`);
      if (currentUser.expectedSalary) setExpectedSalary(currentUser.expectedSalary);
    }
  }, [currentUser]);

  const targetJob = jobs.find((j) => j.id.toLowerCase() === selectedJobId?.toLowerCase()) || jobs[0];

  const isSaved = savedJobIds.includes(targetJob.id);
  const hasApplied = Boolean(
    currentUser &&
      applications.some(
        (a) =>
          a.jobId === targetJob.id &&
          (a.candidateEmail === currentUser.email || a.candidateName === currentUser.name)
      )
  );

  const handleApplyClick = () => {
    if (!currentUser) {
      setAuthModalRole('job_seeker');
      setAuthModalOpen(true);
      showToast('Please login as a Candidate to apply for this job.');
      return;
    }

    if (currentUser.type === 'employer') {
      setAuthModalRole('job_seeker');
      setAuthModalOpen(true);
      showToast('You are currently logged in with an Employer account. Please switch to a Candidate account to apply.');
      return;
    }

    setApplyModalOpen(true);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      setApplyModalOpen(false);
      setAuthModalRole('job_seeker');
      setAuthModalOpen(true);
      showToast('Please login as a Candidate before submitting your application.');
      return;
    }

    const success = applyToJob({
      jobId: targetJob.id,
      jobTitle: targetJob.title,
      company: targetJob.company,
      candidateName,
      candidateEmail,
      candidatePhone,
      experience,
      expectedSalary,
      resumeUrl: currentUser?.resumeUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      coverNote,
    });

    if (success) {
      setApplyModalOpen(false);
      showToast(`🎉 Application submitted successfully for ${targetJob.title} at ${targetJob.company}!`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 bg-white text-slate-900 min-h-screen">
      {/* Back button */}
      <button
        onClick={() => setPublicPage('jobs')}
        className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-orange-600 transition-colors w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Jobs</span>
      </button>

      {/* Main Job Banner Card */}
      <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <img
              src={targetJob.companyLogo}
              alt={targetJob.company}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover bg-slate-950 border border-slate-800 ring-2 ring-slate-800 shrink-0"
            />
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold text-orange-400">{targetJob.company}</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                  {targetJob.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Verified Employer
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">{targetJob.title}</h1>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-slate-300 font-semibold pt-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-orange-400" /> {targetJob.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-cyan-400" /> {targetJob.type} ({targetJob.workMode || 'Hybrid'})
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-400" /> Posted {targetJob.postedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons: Apply & Bookmark */}
          <div className="flex items-center gap-3 self-stretch sm:self-start w-full sm:w-auto">
            <button
              onClick={() => toggleSaveJob(targetJob.id)}
              className={`p-3 rounded-2xl border transition-colors ${
                isSaved
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-amber-400'
              }`}
              title="Save Job"
            >
              <Bookmark className="w-5 h-5" />
            </button>

            {hasApplied ? (
              <div className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-extrabold text-xs flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Application Submitted</span>
              </div>
            ) : (
              <button
                onClick={handleApplyClick}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 transition-all hover:scale-105 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{currentUser ? 'Apply Now for this Job' : 'Login to Apply for this Job'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Highlight Salary Banner */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-slate-400">Offered Compensation Package</span>
            <p className="text-xl font-black text-orange-400">{targetJob.salary}</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-300 font-semibold">
            <div>
              <span className="text-[11px] text-slate-400 block">Experience Level</span>
              <span>{targetJob.experienceRequired || '3 - 5 Years'}</span>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-[11px] text-slate-400 block">Applications Received</span>
              <span className="text-cyan-400 font-bold">{targetJob.applicationsCount} Candidates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body Details & Company Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Specs, Description, Responsibilities, Requirements */}
        <div className="lg:col-span-2 space-y-8 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm">
          {/* Job Overview */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-orange-600" /> Job Description
            </h3>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              {targetJob.description ||
                'We are looking for a skilled professional to join our dynamic team. The ideal candidate will be responsible for building robust solutions, collaborating across cross-functional teams, and driving core product excellence.'}
            </p>
          </div>

          {/* Key Responsibilities */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-cyan-600" /> Key Responsibilities
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {(
                targetJob.responsibilities || [
                  'Develop scalable frontend and backend code following clean architecture patterns.',
                  'Collaborate with UI/UX designers and product managers to refine user stories.',
                  'Participate in agile sprint planning, code reviews, and automated testing.',
                  'Ensure high performance, accessibility, and security standards.'
                ]
              ).map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-600 mt-1.5 shrink-0" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements & Education */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" /> Qualifications & Requirements
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {(
                targetJob.requirements || [
                  '3+ years of relevant industry experience in software engineering or related domain.',
                  'Strong hands-on proficiency with modern web frameworks and database systems.',
                  'Excellent communication skills and teamwork mindset.'
                ]
              ).map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills Required Tags */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {(targetJob.skillsRequired || ['React.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL']).map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-extrabold text-orange-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Perks & Benefits */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" /> Perks & Company Benefits
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                targetJob.perks || [
                  'Flexible Hybrid / WFH Policy',
                  'Family Health Insurance',
                  'Annual Learning Allowance (₹50,000)',
                  'Performance Bonus & Incentives'
                ]
              ).map((perk, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs font-bold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Company Info & Safety Notice */}
        <div className="space-y-6">
          {/* Company Card */}
          <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-orange-600" /> About Company
            </h3>

            <div className="flex items-center gap-3">
              <img
                src={targetJob.companyLogo}
                alt={targetJob.company}
                className="w-12 h-12 rounded-xl object-cover bg-slate-50 border border-slate-200"
              />
              <div className="leading-tight">
                <h4 className="font-extrabold text-sm text-slate-900">{targetJob.company}</h4>
                <p className="text-[11px] text-slate-500">{targetJob.category}</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Leading enterprise organization hiring through JOBKORO.com. Verified company registration & tax compliance verified by admin moderation team.
            </p>

            <div className="pt-2 border-t border-slate-100 text-xs space-y-1 text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-bold">{targetJob.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Verified:</span>
                <span className="font-bold text-emerald-600">Yes (GST Verified)</span>
              </div>
            </div>
          </div>

          {/* Candidate Login Callout when unauthenticated */}
          {!currentUser && (
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-orange-200 p-5 rounded-3xl text-xs space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-orange-800 font-extrabold text-sm">
                <Lock className="w-4 h-4 text-orange-600" />
                <span>Candidate Login Required</span>
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                Create a candidate account or log in to submit your profile and resume directly to {targetJob.company}.
              </p>
              <button
                onClick={handleApplyClick}
                className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs transition-all shadow-md shadow-orange-500/20 cursor-pointer"
              >
                Login to Apply Now
              </button>
            </div>
          )}

          {/* Safety Notice */}
          <div className="bg-orange-50 border border-orange-200 p-5 rounded-3xl text-xs space-y-2">
            <h4 className="font-black text-orange-700 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> JOBKORO Safety Guarantee
            </h4>
            <p className="text-slate-700 leading-relaxed">
              JOBKORO.com never asks candidates for payment to apply or get hired. Beware of fraudulent recruiters asking for processing fees.
            </p>
          </div>
        </div>
      </div>

      {/* Apply Now Modal Overlay */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative text-slate-900">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 className="font-black text-lg text-slate-900">Submit Application</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Applying for <span className="text-orange-600 font-bold">{targetJob.title}</span> at {targetJob.company}
                </p>
              </div>
              <button
                onClick={() => setApplyModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Candidate Full Name</label>
                <input
                  type="text"
                  required
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    required
                    value={candidateEmail}
                    onChange={(e) => setCandidateEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={candidatePhone}
                    onChange={(e) => setCandidatePhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Total Experience</label>
                  <input
                    type="text"
                    required
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Expected Salary</label>
                  <input
                    type="text"
                    required
                    value={expectedSalary}
                    onChange={(e) => setExpectedSalary(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Cover Note / Message to Employer</label>
                <textarea
                  rows={3}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Briefly explain why you are a great fit for this position..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-bold text-slate-900">Attached Resume PDF</p>
                    <p className="text-[10px] text-slate-500">Default profile resume attached</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-600">Attached</span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black shadow-lg shadow-orange-500/20"
                >
                  Confirm & Send Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
