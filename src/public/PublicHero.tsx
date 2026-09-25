import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Briefcase, Sparkles, SlidersHorizontal, CheckCircle2 } from 'lucide-react';

export const PublicHero: React.FC = () => {
  const { publicFilter, setPublicFilter, setPublicPage } = useApp();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPublicPage('jobs');
  };

  const indianCities = [
    'All Locations',
    'Delhi',
    'Mumbai',
    'Bengaluru',
    'Hyderabad',
    'Chennai',
    'Kolkata',
    'Pune',
    'Ahmedabad',
    'Jaipur',
    'Lucknow',
    'Remote',
  ];

  const popularKeywords = ['React Developer', 'Full Stack', 'Clinical Lab', 'Fintech', 'UI/UX Designer', 'Sales Executive'];

  return (
    <div className="relative overflow-hidden bg-white text-slate-900 py-16 md:py-24 border-b border-slate-200">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-black tracking-wide shadow-sm animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>India’s Premium Job Portal — JOBKORO.com</span>
        </div>

        {/* Main Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            <span className="text-slate-900">
              Job Khojo,
            </span>{' '}
            <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Career Banao.
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Connect with 12,000+ verified Indian employers and enterprise recruiters. Search 50,000+ active openings in Bengaluru, Delhi NCR, Mumbai, Kolkata & across India.
          </p>
        </div>

        {/* Main Search Bar Form */}
        <form
          onSubmit={handleSearchSubmit}
          className="max-w-5xl mx-auto bg-white p-3 md:p-4 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search Keyword */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500" />
              <input
                type="text"
                value={publicFilter.keyword}
                onChange={(e) => setPublicFilter((prev) => ({ ...prev, keyword: e.target.value }))}
                placeholder="Job Title, Skills, or Company..."
                className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/40 rounded-2xl text-xs text-slate-900 placeholder:text-slate-400 font-medium outline-none transition-all"
              />
            </div>

            {/* City / Location Dropdown */}
            <div className="relative">
              <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500" />
              <select
                value={publicFilter.location}
                onChange={(e) => setPublicFilter((prev) => ({ ...prev, location: e.target.value }))}
                className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/40 rounded-2xl text-xs text-slate-900 font-medium outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Select Indian City / State</option>
                {indianCities.map((city) => (
                  <option key={city} value={city === 'All Locations' ? '' : city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Work Type Filter */}
            <div className="relative">
              <Briefcase className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500" />
              <select
                value={publicFilter.type}
                onChange={(e) => setPublicFilter((prev) => ({ ...prev, type: e.target.value }))}
                className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/40 rounded-2xl text-xs text-slate-900 font-medium outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">All Employment Types</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            {/* Search Submit Button */}
            <button
              type="submit"
              className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Find Jobs Now</span>
            </button>
          </div>

          {/* Secondary Quick Filters Bar */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                <input
                  type="checkbox"
                  checked={publicFilter.remoteOnly}
                  onChange={(e) => setPublicFilter((prev) => ({ ...prev, remoteOnly: e.target.checked }))}
                  className="rounded border-slate-300 text-orange-500 focus:ring-orange-500"
                />
                <span className="font-semibold">Work from Home / Remote Only</span>
              </label>

              <span className="text-slate-300">|</span>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-orange-500" />
                <span>Experience:</span>
                <select
                  value={publicFilter.experience}
                  onChange={(e) => setPublicFilter((prev) => ({ ...prev, experience: e.target.value }))}
                  className="bg-slate-50 border border-slate-200 rounded-lg text-[11px] px-2 py-1 text-slate-800 outline-none"
                >
                  <option value="">Any Experience</option>
                  <option value="Fresher">Fresher / Entry</option>
                  <option value="1 - 3 Years">1 - 3 Years</option>
                  <option value="3 - 5 Years">3 - 5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>
            </div>

            {/* Popular keyword tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400">Popular:</span>
              {popularKeywords.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => {
                    setPublicFilter((prev) => ({ ...prev, keyword: kw }));
                    setPublicPage('jobs');
                  }}
                  className="px-2 py-0.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px] text-slate-700 hover:text-orange-600 hover:border-orange-300 hover:bg-orange-50 transition-all"
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>
        </form>

        {/* Quick Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 pt-2 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>100% Free for Job Seekers</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Direct Employer Contact</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Instant Application Tracking</span>
          </div>
        </div>
      </div>
    </div>
  );
};
