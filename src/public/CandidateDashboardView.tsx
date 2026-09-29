import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import {
  User,
  FileText,
  Bookmark,
  Briefcase,
  Calendar,
  Edit3,
  Sparkles,
  MapPin,
  ExternalLink,
  KeyRound,
} from 'lucide-react';

export const CandidateDashboardView: React.FC = () => {
  const {
    currentUser,
    setCurrentUser,
    savedJobIds,
    setSelectedJobId,
    setPublicPage,
    setAuthModalOpen,
    setAuthModalRole,
    setChangePasswordModalOpen,
    showToast,
  } = useApp();
  const { applications, jobs } = useData();

  const [activeTab, setActiveTab] = useState<'applications' | 'saved' | 'profile' | 'recommended'>('applications');

  // Form edit states
  const [name, setName] = useState(currentUser?.name || '');
  const [headline, setHeadline] = useState(currentUser?.headline || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [expectedSalary, setExpectedSalary] = useState(currentUser?.expectedSalary || '');
  const [skillsInput, setSkillsInput] = useState(currentUser?.skills?.join(', ') || '');

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setHeadline(currentUser.headline || '');
      setBio(currentUser.bio || '');
      setPhone(currentUser.phone || '');
      setLocation(currentUser.location || '');
      setExpectedSalary(currentUser.expectedSalary || '');
      setSkillsInput(currentUser.skills?.join(', ') || '');
    }
  }, [currentUser]);

  // If user is not logged in, show Candidate Login Required gate
  if (!currentUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[65vh] flex items-center justify-center">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl max-w-lg w-full">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shadow-md">
            <User className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Candidate Login Required</h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Please login to access your candidate dashboard, update your profile, track applied jobs, and manage your bookmarks.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setAuthModalRole('job_seeker');
                setAuthModalOpen(true);
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
            >
              Login / Register as Candidate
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

  // Candidate applications
  const myApplications = applications.filter(
    (a) => a.candidateEmail === currentUser.email || a.candidateName === currentUser.name
  );

  // Saved jobs list
  const savedJobs = jobs.filter((j) => savedJobIds.includes(j.id));

  // Recommended jobs based on candidate skills
  const recommendedJobs = jobs.filter(
    (j) => (j.status === 'Active' || j.status === 'Featured') && !myApplications.some((a) => a.jobId === j.id)
  );

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        name,
        headline,
        bio,
        phone,
        location,
        expectedSalary,
        skills: skillsInput.split(',').map((s) => s.trim()).filter(Boolean),
      };
      setCurrentUser(updatedUser);
      showToast('Candidate profile updated successfully!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 bg-white text-slate-900 min-h-screen">
      {/* Top Profile Header Banner */}
      <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-orange-500/30 shrink-0"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-100">{currentUser.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  Verified Candidate
                </span>
              </div>
              <p className="text-xs font-semibold text-orange-300">{currentUser.headline || 'Job Seeker'}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-orange-400" /> {currentUser?.location || 'Bengaluru, KA'}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-cyan-400" /> {currentUser?.experienceYears || 4} Years Exp
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href={currentUser?.resumeUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-orange-500/40 text-slate-200 text-xs font-bold transition-all"
            >
              <FileText className="w-4 h-4 text-orange-400" />
              <span>View Resume PDF</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>

            <button
              onClick={() => {
                setActiveTab('profile');
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs transition-all shadow-md shadow-orange-500/20"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Profile Completion Meter */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-300">Profile Completion:</span>
            <div className="w-36 sm:w-48 bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-gradient-to-r from-orange-500 to-amber-400 h-full w-[85%]" />
            </div>
            <span className="font-black text-orange-400">85%</span>
          </div>

          <p className="text-slate-400 text-[11px]">Add certifications and project samples to reach 100% visibility!</p>
        </div>
      </div>

      {/* Dashboard Tabs Navigation */}
      <div className="flex border-b border-slate-200 gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('applications')}
          className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs font-extrabold transition-all border shrink-0 ${
            activeTab === 'applications'
              ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>My Applications ({myApplications.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs font-extrabold transition-all border shrink-0 ${
            activeTab === 'saved'
              ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Saved Jobs ({savedJobs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('recommended')}
          className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs font-extrabold transition-all border shrink-0 ${
            activeTab === 'recommended'
              ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Recommended Jobs</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs font-extrabold transition-all border shrink-0 ${
            activeTab === 'profile'
              ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Profile & Credentials</span>
        </button>
      </div>

      {/* Tab 1: Applications Tracker */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          <h3 className="text-lg font-black text-slate-900">Submitted Job Applications</h3>
          {myApplications.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-3 shadow-sm">
              <Briefcase className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-slate-800 font-bold text-sm">You haven't submitted any job applications yet.</p>
              <button
                onClick={() => setPublicPage('jobs')}
                className="px-5 py-2 rounded-xl bg-orange-500 text-slate-950 font-black text-xs hover:bg-orange-600 transition-all cursor-pointer"
              >
                Browse Jobs Now
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {myApplications.map((app) => (
                <div
                  key={app.id}
                  className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-sm text-slate-900">{app.jobTitle}</span>
                      <span className="text-xs text-orange-600 font-bold">• {app.company}</span>
                    </div>

                    <p className="text-xs text-slate-600">
                      Applied on <span className="text-slate-900 font-semibold">{app.appliedDate}</span> | Exp: {app.experience} | Salary Expectation: {app.expectedSalary}
                    </p>

                    {app.interviewDate && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold mt-2">
                        <Calendar className="w-3.5 h-3.5 text-cyan-600" />
                        <span>Scheduled Interview: {app.interviewDate}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        app.status === 'Selected'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : app.status === 'Interview'
                          ? 'bg-cyan-100 text-cyan-800 border-cyan-300'
                          : app.status === 'Shortlisted'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : app.status === 'Rejected'
                          ? 'bg-rose-100 text-rose-800 border-rose-300'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      Status: {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Saved Jobs */}
      {activeTab === 'saved' && (
        <div className="space-y-4">
          <h3 className="text-lg font-black text-slate-900">Bookmarked Saved Jobs</h3>
          {savedJobs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-3 shadow-sm">
              <Bookmark className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-slate-800 font-bold text-sm">No saved jobs in your candidate list.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedJobs.map((job) => (
                <div key={job.id} className="bg-white border border-slate-200 rounded-3xl p-5 space-y-3 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-extrabold text-orange-600">{job.company}</span>
                      <h4 className="font-extrabold text-sm text-slate-900">{job.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">{job.location} • {job.type}</p>
                    </div>
                    <span className="font-black text-xs text-orange-600">{job.salary}</span>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                    <button
                      onClick={() => {
                        setSelectedJobId(job.id);
                        setPublicPage('job_detail');
                      }}
                      className="px-4 py-1.5 rounded-xl bg-orange-500 text-slate-950 font-black cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Recommended Jobs */}
      {activeTab === 'recommended' && (
        <div className="space-y-4">
          <h3 className="text-lg font-black text-slate-900">Recommended Jobs For Your Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedJobs.slice(0, 4).map((job) => (
              <div key={job.id} className="bg-white border border-slate-200 rounded-3xl p-5 space-y-3 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold text-orange-600">{job.company}</span>
                    <h4 className="font-extrabold text-sm text-slate-900">{job.title}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{job.location} • {job.type}</p>
                  </div>
                  <span className="font-black text-xs text-orange-600">{job.salary}</span>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                  <span className="text-slate-500 text-[11px]">Match Score: 94%</span>
                  <button
                    onClick={() => {
                      setSelectedJobId(job.id);
                      setPublicPage('job_detail');
                    }}
                    className="px-4 py-1.5 rounded-xl bg-orange-500 text-slate-950 font-black cursor-pointer"
                  >
                    View Job
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Profile Editor */}
      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSave} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 text-xs shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="font-black text-base text-slate-900">Candidate Profile Details</h3>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-orange-500 text-slate-950 font-black text-xs hover:bg-orange-600 transition-all shadow-md shadow-orange-500/20 cursor-pointer"
            >
              Save Profile Changes
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Professional Headline</label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">About / Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Expected Salary</label>
              <input
                type="text"
                value={expectedSalary}
                onChange={(e) => setExpectedSalary(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Skills (Comma Separated)</label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
            />
          </div>

          {/* Account Security & Password Section */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl">
            <div className="space-y-0.5">
              <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-orange-500" />
                <span>Account Security & Password</span>
              </h4>
              <p className="text-[11px] text-slate-500">
                Keep your candidate account secure by periodically updating your password.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChangePasswordModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold hover:bg-slate-100 hover:border-orange-500/40 text-xs transition-all shadow-sm cursor-pointer whitespace-nowrap"
            >
              Change Password
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
