import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import {
  Search,
  MapPin,
  Briefcase,
  Bookmark,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const PublicJobSearchView: React.FC = () => {
  const {
    publicFilter,
    setPublicFilter,
    resetPublicFilter,
    setSelectedJobId,
    setPublicPage,
    savedJobIds,
    toggleSaveJob,
    showToast,
  } = useApp();
  const { jobs } = useData();

  // Filter only Active and Featured jobs for public search
  const liveJobs = jobs.filter((j) => j.status === 'Active' || j.status === 'Featured');

  const workTypes = ['All', 'On-site', 'Remote', 'Hybrid'];
  const jobTypes = ['All', 'Full-Time', 'Part-Time', 'Contract', 'Internship'];
  const experiences = ['Any', 'Fresher', '1 - 3 Years', '3 - 5 Years', '5+ Years'];
  const salaryRanges = ['Any', '< ₹5 Lakhs', '₹5 - ₹10 Lakhs', '₹10 - ₹20 Lakhs', '₹20+ Lakhs'];
  const industries = [
    'All industries',
    'Software & IT',
    'Healthcare & Pharma',
    'Banking & Finance',
    'Sales & Marketing',
    'Education & Teaching',
    'Manufacturing & Eng.',
    'BPO & Data Entry',
    'Design & Creative',
  ];
  const datesPosted = ['Any time', 'Past 24 hours', 'Past week', 'Past month'];
  const sortOptions = ['Newest first', 'Highest salary', 'Most popular'];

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

  // Client-side filtering and sorting engine
  const filteredJobs = useMemo(() => {
    let result = liveJobs.filter((job) => {
      // Keyword match
      if (publicFilter.keyword) {
        const q = publicFilter.keyword.toLowerCase().trim();
        const matchTitle = job.title.toLowerCase().includes(q);
        const matchCompany = job.company.toLowerCase().includes(q);
        const matchCategory = job.category.toLowerCase().includes(q);
        const matchSkills = job.skillsRequired?.some((s) => s.toLowerCase().includes(q));
        if (!matchTitle && !matchCompany && !matchCategory && !matchSkills) return false;
      }

      // Location match
      if (publicFilter.location && publicFilter.location !== 'All Locations') {
        const loc = publicFilter.location.toLowerCase().trim();
        if (loc === 'remote') {
          if (job.type !== 'Remote' && job.workMode !== 'Remote') return false;
        } else {
          if (!job.location.toLowerCase().includes(loc)) return false;
        }
      }

      // 1. Work type filter (All, On-site, Remote, Hybrid)
      if (publicFilter.workMode && publicFilter.workMode !== 'All') {
        const mode = publicFilter.workMode;
        if (mode === 'Remote') {
          if (job.workMode !== 'Remote' && job.type !== 'Remote') return false;
        } else if (mode === 'On-site') {
          if (job.workMode === 'Remote') return false;
        } else if (mode === 'Hybrid') {
          if (job.workMode !== 'Hybrid') return false;
        }
      }

      // 2. Job type filter (All, Full-Time, Part-Time, Contract, Internship)
      if (publicFilter.type && publicFilter.type !== 'All') {
        if (job.type !== publicFilter.type) return false;
      }

      // 3. Experience filter (Any, Fresher, 1 - 3 Years, 3 - 5 Years, 5+ Years)
      if (publicFilter.experience && publicFilter.experience !== 'Any') {
        const exp = publicFilter.experience;
        const jobExp = job.experienceRequired || '1 - 3 Years';
        if (exp === 'Fresher') {
          if (!jobExp.toLowerCase().includes('fresher') && !jobExp.includes('0')) return false;
        } else if (exp === '1 - 3 Years') {
          if (!jobExp.includes('1') && !jobExp.includes('2') && !jobExp.includes('3')) return false;
        } else if (exp === '3 - 5 Years') {
          if (!jobExp.includes('3') && !jobExp.includes('4') && !jobExp.includes('5')) return false;
        } else if (exp === '5+ Years') {
          if (!jobExp.includes('5+') && !jobExp.includes('6') && !jobExp.includes('7') && !jobExp.includes('8')) return false;
        }
      }

      // 4. Salary Range filter (Any, < ₹5 Lakhs, ₹5 - ₹10 Lakhs, ₹10 - ₹20 Lakhs, ₹20+ Lakhs)
      if (publicFilter.salaryRange && publicFilter.salaryRange !== 'Any') {
        const salRange = publicFilter.salaryRange;
        const numbers = job.salary.match(/\d+/g);
        const minVal = numbers && numbers.length > 0 ? parseInt(numbers[0], 10) : 6;
        const isLakh = job.salary.includes('Lakh') || job.salary.includes('00,000') || minVal >= 100000;
        const lakhs = isLakh ? (minVal >= 100000 ? minVal / 100000 : minVal) : minVal;

        if (salRange === '< ₹5 Lakhs') {
          if (lakhs >= 5) return false;
        } else if (salRange === '₹5 - ₹10 Lakhs') {
          if (lakhs < 5 || lakhs > 10) return false;
        } else if (salRange === '₹10 - ₹20 Lakhs') {
          if (lakhs < 10 || lakhs > 20) return false;
        } else if (salRange === '₹20+ Lakhs') {
          if (lakhs < 20) return false;
        }
      }

      // 5. Industry / Category filter (All industries, Software & IT, Healthcare & Pharma, etc.)
      if (publicFilter.category && publicFilter.category !== 'All industries' && publicFilter.category !== 'All') {
        if (!job.category.toLowerCase().includes(publicFilter.category.toLowerCase())) return false;
      }

      // 6. Date posted filter (Any time, Past 24 hours, Past week, Past month)
      if (publicFilter.datePosted && publicFilter.datePosted !== 'Any time') {
        const dp = publicFilter.datePosted;
        if (dp === 'Past 24 hours') {
          if (!job.postedDate.includes('hour') && !job.postedDate.includes('Just Now') && !job.postedDate.includes('Today')) return false;
        } else if (dp === 'Past week') {
          if (job.postedDate.includes('month')) return false;
        }
      }

      return true;
    });

    // 7. Sort by logic
    if (publicFilter.sortBy === 'Highest salary') {
      result.sort((a, b) => (b.minSalaryNum || 0) - (a.minSalaryNum || 0));
    } else if (publicFilter.sortBy === 'Most popular') {
      result.sort((a, b) => (b.applicationsCount || 0) - (a.applicationsCount || 0));
    }

    return result;
  }, [liveJobs, publicFilter]);

  const handleApplyFilters = () => {
    showToast(`Filters applied! ${filteredJobs.length} openings found.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 bg-white text-slate-900 min-h-screen">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-black text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-500" /> Real-Time Job Search
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 tracking-tight">
            Find Your Next Career Opportunity
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 font-medium">
            Showing <span className="text-orange-600 font-black">{filteredJobs.length}</span> verified active job openings
          </p>
        </div>

        {/* Search Input Quick Bar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={publicFilter.keyword}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, keyword: e.target.value }))}
              placeholder="Title, skill, or company..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-orange-500 font-medium"
            />
          </div>

          <div className="relative min-w-[160px]">
            <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={publicFilter.location}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, location: e.target.value }))}
              className="w-full pl-9 pr-7 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-orange-500 font-medium cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_10px_center] bg-no-repeat"
            >
              <option value="">All Locations</option>
              {indianCities.map((c) => (
                <option key={c} value={c === 'All Locations' ? '' : c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Left Vertical Filter Sidebar Panel */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4 lg:sticky lg:top-24">
          {/* 1. Work type */}
          <div>
            <label className="text-xs font-semibold text-slate-800 mb-1.5 block">Work type</label>
            <select
              value={publicFilter.workMode}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, workMode: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_12px_center] bg-no-repeat pr-8"
            >
              {workTypes.map((wt) => (
                <option key={wt} value={wt}>
                  {wt}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Job type */}
          <div>
            <label className="text-xs font-semibold text-slate-800 mb-1.5 block">Job type</label>
            <select
              value={publicFilter.type}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, type: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_12px_center] bg-no-repeat pr-8"
            >
              {jobTypes.map((jt) => (
                <option key={jt} value={jt}>
                  {jt}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Experience */}
          <div>
            <label className="text-xs font-semibold text-slate-800 mb-1.5 block">Experience</label>
            <select
              value={publicFilter.experience}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, experience: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_12px_center] bg-no-repeat pr-8"
            >
              {experiences.map((exp) => (
                <option key={exp} value={exp}>
                  {exp}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Salary */}
          <div>
            <label className="text-xs font-semibold text-slate-800 mb-1.5 block">Salary</label>
            <select
              value={publicFilter.salaryRange}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, salaryRange: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_12px_center] bg-no-repeat pr-8"
            >
              {salaryRanges.map((sal) => (
                <option key={sal} value={sal}>
                  {sal}
                </option>
              ))}
            </select>
          </div>

          {/* 5. Industry */}
          <div>
            <label className="text-xs font-semibold text-slate-800 mb-1.5 block">Industry</label>
            <select
              value={publicFilter.category}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_12px_center] bg-no-repeat pr-8"
            >
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          {/* 6. Date posted */}
          <div>
            <label className="text-xs font-semibold text-slate-800 mb-1.5 block">Date posted</label>
            <select
              value={publicFilter.datePosted}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, datePosted: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_12px_center] bg-no-repeat pr-8"
            >
              {datesPosted.map((dp) => (
                <option key={dp} value={dp}>
                  {dp}
                </option>
              ))}
            </select>
          </div>

          {/* 7. Sort by */}
          <div>
            <label className="text-xs font-semibold text-slate-800 mb-1.5 block">Sort by</label>
            <select
              value={publicFilter.sortBy}
              onChange={(e) => setPublicFilter((prev) => ({ ...prev, sortBy: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:9px_9px] bg-[right_12px_center] bg-no-repeat pr-8"
            >
              {sortOptions.map((so) => (
                <option key={so} value={so}>
                  {so}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 space-y-3">
            <button
              onClick={handleApplyFilters}
              className="w-full py-3 px-4 bg-[#FF5722] hover:bg-[#F4511E] text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/20 transition-all cursor-pointer"
            >
              Apply Filters
            </button>

            <button
              onClick={resetPublicFilter}
              className="w-full text-center text-xs font-semibold text-slate-700 hover:text-orange-600 transition-colors cursor-pointer block"
            >
              Clear all
            </button>
          </div>
        </div>

        {/* Right Job Results Column */}
        <div className="lg:col-span-3 space-y-4">
          {filteredJobs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4 shadow-sm">
              <Search className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-black text-lg text-slate-900">No matching jobs found</h3>
              <p className="text-slate-500 text-xs max-w-md mx-auto">
                Try changing some of your search filters or resetting all parameters.
              </p>
              <button
                onClick={resetPublicFilter}
                className="px-6 py-2.5 rounded-xl bg-[#FF5722] text-white font-black text-xs hover:bg-[#F4511E] transition-all cursor-pointer shadow-md"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              return (
                <div
                  key={job.id}
                  className="bg-white border border-slate-200 hover:border-orange-500/50 rounded-3xl p-5 sm:p-6 transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/5 space-y-4 group shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={job.companyLogo}
                        alt={job.company}
                        className="w-14 h-14 rounded-2xl object-cover bg-slate-50 border border-slate-200 ring-2 ring-slate-100 shrink-0"
                      />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-extrabold text-orange-600">{job.company}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                            {job.category}
                          </span>
                        </div>

                        <h2
                          onClick={() => {
                            setSelectedJobId(job.id);
                            setPublicPage('job_detail');
                          }}
                          className="text-lg font-black text-slate-900 hover:text-orange-600 transition-colors cursor-pointer"
                        >
                          {job.title}
                        </h2>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 font-semibold pt-1">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-orange-600" /> {job.location}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5 text-cyan-600" /> {job.type}
                          </span>
                          <span>•</span>
                          <span className="text-slate-800 font-bold">{job.experienceRequired || '1-3 Yrs'}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSaveJob(job.id)}
                      className={`p-2.5 rounded-2xl border transition-colors self-start ${
                        isSaved
                          ? 'bg-amber-500/10 text-amber-600 border-amber-500/30'
                          : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-amber-600'
                      }`}
                      title="Save Job"
                    >
                      <Bookmark className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                    {job.description || 'Awesome career opportunity with competitive salary and modern work culture.'}
                  </p>

                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="p-2 px-3 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-extrabold w-fit">
                      {job.salary}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                      <span className="text-slate-400 text-[11px]">Posted {job.postedDate}</span>
                      <button
                        onClick={() => {
                          setSelectedJobId(job.id);
                          setPublicPage('job_detail');
                        }}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-md shadow-orange-500/20 flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <span>View Details & Apply</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
