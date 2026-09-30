import React from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { PublicHero } from './PublicHero';
import {
  Search,
  UserPlus,
  PlusCircle,
  MapPin,
  Briefcase,
  Building2,
  TrendingUp,
  Bookmark,
  ArrowRight,
  Sparkles,
  Users,
  BookOpen,
} from 'lucide-react';

export const PublicHomeView: React.FC = () => {
  const {
    setPublicPage,
    setPublicFilter,
    setSelectedJobId,
    savedJobIds,
    toggleSaveJob,
    setAuthModalOpen,
    setAuthModalRole,
    currentUser,
    showToast,
    navigateToBlog,
  } = useApp();
  const { jobs, categories, contentItems } = useData();

  // Filter only Active and Featured jobs for public homepage
  const publicActiveJobs = jobs.filter((j) => j.status === 'Active' || j.status === 'Featured');

  const indianCities = [
    { name: 'Bengaluru', count: '14,200+ Jobs', tag: 'Tech Hub', state: 'Karnataka' },
    { name: 'Delhi NCR', count: '12,800+ Jobs', tag: 'Capital Region', state: 'Delhi & Haryana' },
    { name: 'Mumbai', count: '11,500+ Jobs', tag: 'Financial Hub', state: 'Maharashtra' },
    { name: 'Hyderabad', count: '8,900+ Jobs', tag: 'Pharma & IT', state: 'Telangana' },
    { name: 'Kolkata', count: '6,400+ Jobs', tag: 'East Hub', state: 'West Bengal' },
    { name: 'Pune', count: '7,800+ Jobs', tag: 'Automobile & IT', state: 'Maharashtra' },
    { name: 'Chennai', count: '6,900+ Jobs', tag: 'Auto & SaaS', state: 'Tamil Nadu' },
    { name: 'Ahmedabad', count: '4,500+ Jobs', tag: 'Textile & Trade', state: 'Gujarat' },
    { name: 'Jaipur', count: '3,200+ Jobs', tag: 'Tourism & Tech', state: 'Rajasthan' },
    { name: 'Lucknow', count: '2,900+ Jobs', tag: 'Growth Center', state: 'Uttar Pradesh' },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pb-16 bg-white text-slate-900">
      {/* 1. Hero Search Section */}
      <PublicHero />

      {/* 2. Prominent Conversion CTA Buttons (Find Jobs, Create Profile, Post Job) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-orange-50/60 via-amber-50/40 to-slate-50 border border-orange-100 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden text-slate-900">
          <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Take Your Next Career Step on <span className="text-orange-600">JOBKORO.com</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              Whether you are looking for your dream role or hiring top Indian talent for your organization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* CTA 1: Find Jobs */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 hover:border-orange-500/40 transition-all flex flex-col justify-between space-y-5 group shadow-sm hover:shadow-md">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900">Find Jobs</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Browse 50,000+ verified active job listings across IT, Healthcare, Banking, Marketing, & Remote work.
                </p>
              </div>

              <button
                onClick={() => setPublicPage('jobs')}
                className="w-full py-3.5 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Browse All Openings</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* CTA 2: Create Your Profile */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-5 group shadow-sm hover:shadow-md">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600 group-hover:scale-110 transition-transform">
                  <UserPlus className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900">Create Your Profile</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Build your digital profile, showcase skills, upload PDF resume, set preferred location, and get hired.
                </p>
              </div>

              <button
                onClick={() => {
                  setAuthModalRole('job_seeker');
                  setAuthModalOpen(true);
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-black text-xs shadow-md shadow-cyan-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Create Candidate Profile</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* CTA 3: Post a Job */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-5 group shadow-sm hover:shadow-md">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900">Post a Job</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Hire top talent fast. Post job requirements, specify experience & salary, review candidate resumes online.
                </p>
              </div>

              <button
                onClick={() => {
                  if (!currentUser) {
                    setAuthModalRole('employer');
                    setAuthModalOpen(true);
                    showToast('Please login or register as an Employer to post a job opening.');
                    return;
                  }
                  setPublicPage('employer_dashboard');
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Post Employer Job Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Platform Key Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1.5 shadow-sm hover:shadow-md transition-shadow">
            <Briefcase className="w-7 h-7 text-orange-500 mx-auto" />
            <p className="text-3xl font-black text-slate-900">50,000+</p>
            <p className="text-xs text-slate-500 font-bold">Active Job Openings</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1.5 shadow-sm hover:shadow-md transition-shadow">
            <Building2 className="w-7 h-7 text-cyan-600 mx-auto" />
            <p className="text-3xl font-black text-slate-900">12,000+</p>
            <p className="text-xs text-slate-500 font-bold">Verified Employers</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1.5 shadow-sm hover:shadow-md transition-shadow">
            <Users className="w-7 h-7 text-emerald-600 mx-auto" />
            <p className="text-3xl font-black text-slate-900">5 Lakh+</p>
            <p className="text-xs text-slate-500 font-bold">Registered Candidates</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center space-y-1.5 shadow-sm hover:shadow-md transition-shadow">
            <MapPin className="w-7 h-7 text-amber-500 mx-auto" />
            <p className="text-3xl font-black text-slate-900">100+</p>
            <p className="text-xs text-slate-500 font-bold">Indian Cities Covered</p>
          </div>
        </div>
      </section>

      {/* 4. Popular Indian Cities Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-black text-orange-600 uppercase tracking-wider">
              <MapPin className="w-4 h-4" /> Regional Hiring Hubs
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 tracking-tight">Explore Jobs by Indian City</h2>
          </div>
          <button
            onClick={() => setPublicPage('jobs')}
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            <span>View All Indian Locations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {indianCities.map((city) => (
            <button
              key={city.name}
              onClick={() => {
                setPublicFilter((prev) => ({ ...prev, location: city.name }));
                setPublicPage('jobs');
              }}
              className="bg-white hover:bg-orange-50/50 border border-slate-200 hover:border-orange-500/50 p-4 rounded-2xl text-left transition-all hover:scale-105 group shadow-sm"
            >
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-orange-600 border border-slate-200 block w-fit">
                {city.tag}
              </span>
              <h4 className="font-extrabold text-sm text-slate-900 mt-2.5 group-hover:text-orange-600 transition-colors">
                {city.name}
              </h4>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">{city.count}</p>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Top Job Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs font-black text-orange-600 uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" /> In-Demand Fields
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Popular Job Categories</h2>
          <p className="text-slate-500 text-xs sm:text-sm">Explore openings categorized by key industries across India.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.slice(0, 8).map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setPublicFilter((prev) => ({ ...prev, category: cat.name }));
                setPublicPage('jobs');
              }}
              className="bg-white border border-slate-200 hover:border-orange-500/50 p-5 rounded-2xl text-left transition-all hover:scale-105 flex items-start gap-4 group shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-all shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs text-slate-900 group-hover:text-orange-600 transition-colors">
                  {cat.name}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5 font-medium">{cat.count || 120}+ Openings</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Featured & Active Job Listings Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-black text-orange-600 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Live Opportunities
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 tracking-tight">Featured Job Listings</h2>
          </div>

          <button
            onClick={() => setPublicPage('jobs')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-orange-500 text-orange-600 text-xs font-bold transition-all shadow-sm"
          >
            <span>View All {publicActiveJobs.length} Live Jobs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publicActiveJobs.map((job) => {
            const isSaved = savedJobIds.includes(job.id);
            return (
              <div
                key={job.id}
                className="bg-white border border-slate-200 hover:border-orange-500/60 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 group shadow-sm"
              >
                <div className="space-y-4">
                  {/* Job Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={job.companyLogo}
                        alt={job.company}
                        className="w-12 h-12 rounded-2xl object-cover bg-slate-50 border border-slate-200 ring-2 ring-slate-100 shrink-0"
                      />
                      <div className="leading-tight">
                        <span className="text-[11px] font-extrabold text-orange-600">{job.company}</span>
                        <h3
                          onClick={() => {
                            setSelectedJobId(job.id);
                            setPublicPage('job_detail');
                          }}
                          className="font-black text-sm text-slate-900 hover:text-orange-600 transition-colors cursor-pointer line-clamp-1 mt-0.5"
                        >
                          {job.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSaveJob(job.id)}
                      className={`p-2 rounded-xl border transition-colors ${
                        isSaved
                          ? 'bg-amber-500/10 text-amber-600 border-amber-500/30'
                          : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-amber-600'
                      }`}
                      title="Save Job"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-700">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-orange-600" />
                        {job.location}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-cyan-600" />
                        {job.type}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-extrabold text-xs">
                      {job.salary}
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                    {job.description || 'Join an innovative team building high-performance solutions for Indian enterprise markets.'}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-400 text-[11px] font-medium">Posted {job.postedDate}</span>

                  <button
                    onClick={() => {
                      setSelectedJobId(job.id);
                      setPublicPage('job_detail');
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs hover:from-orange-600 hover:to-amber-600 transition-all cursor-pointer shadow-sm"
                  >
                    View & Apply
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Verified Employer Marquee */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 text-slate-900 border border-slate-200 rounded-3xl p-8 text-center space-y-6 shadow-sm">
          <div className="space-y-1">
            <h3 className="font-black text-lg text-slate-900">Trusted by Leading Employers & Startups across India</h3>
            <p className="text-xs text-slate-500">Join thousands of enterprise hiring teams on JOBKORO.com</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 opacity-80">
            <span className="font-black text-lg text-slate-700">TechCorp Digital</span>
            <span className="font-black text-lg text-slate-700">Apex Healthcare</span>
            <span className="font-black text-lg text-slate-700">InstaPay Fintech</span>
            <span className="font-black text-lg text-slate-700">Greenfield Logistics</span>
            <span className="font-black text-lg text-slate-700">Vidyapeeth EdTech</span>
          </div>
        </div>
      </section>

      {/* 8. Career Advice Section Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-black text-orange-600 uppercase tracking-wider">
              <BookOpen className="w-4 h-4" /> Career Insights
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 tracking-tight">Career Advice & Resume Guidance</h2>
          </div>

          <button
            onClick={() => setPublicPage('blogs')}
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contentItems.filter((c) => c.type === 'Blog').slice(0, 2).map((article) => (
            <div
              key={article.id}
              onClick={() => navigateToBlog(article.slug || article.id)}
              className="bg-white border border-slate-200 hover:border-orange-500/50 rounded-3xl overflow-hidden cursor-pointer transition-all hover:scale-[1.01] flex flex-col sm:flex-row shadow-sm hover:shadow-md group"
            >
              {article.image && (
                <img
                  src={article.image}
                  alt={article.title}
                  className="sm:w-48 h-44 object-cover shrink-0 group-hover:scale-105 transition-transform duration-300"
                />
              )}
              <div className="p-5 flex flex-col justify-between space-y-2 flex-1">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-orange-700 border border-orange-200">
                    {article.category || 'Career Advice'}
                  </span>
                  <h3 className="font-black text-sm text-slate-900 mt-2 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 text-xs line-clamp-2 mt-1 leading-relaxed">
                    {article.summary || article.content}
                  </p>
                </div>
                <div className="text-[11px] text-slate-400 font-medium flex items-center justify-between pt-2 border-t border-slate-100">
                  <span>By {article.author}</span>
                  <span className="text-orange-600 font-bold group-hover:translate-x-0.5 transition-transform">Read →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
