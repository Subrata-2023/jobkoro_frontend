import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, MapPin, Users, Award, Sparkles } from 'lucide-react';

export const PublicAboutView: React.FC = () => {
  const { setPublicPage } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 bg-white text-slate-900 min-h-screen">
      {/* Hero Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold border border-orange-200">
          <Sparkles className="w-4 h-4" /> About JOBKORO.com
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Empowering Indian Careers through Transparent & Fast Recruitment
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          Tagline: <strong className="text-orange-600">“Job Khojo, Career Banao”</strong>. Founded with the mission to solve hiring friction for both candidates and employers across India.
        </p>
      </div>

      {/* Mission & Vision cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-3 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-slate-900">Our Core Mission</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            To provide every Indian job seeker — from entry-level freshers to senior tech leaders — direct, scam-free access to verified job opportunities with clear salary transparency.
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-3 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-cyan-100 border border-cyan-200 flex items-center justify-center text-cyan-600">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-slate-900">For Employers & Recruiters</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            To empower Indian enterprises, tech startups, and MSMEs with intelligent candidate discovery tools and swift job post moderation.
          </p>
        </div>
      </div>

      {/* Why Choose JOBKORO */}
      <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
        <h3 className="text-2xl font-black text-slate-100 text-center">Why JOBKORO.com Stands Out</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
            <h4 className="font-black text-sm text-slate-100">Strict Job Moderation</h4>
            <p className="text-slate-400">Every employer tax ID, GST, and job post is verified before public listing to safeguard candidates.</p>
          </div>

          <div className="space-y-2">
            <MapPin className="w-8 h-8 text-orange-400" />
            <h4 className="font-black text-sm text-slate-100">Pan-India Presence</h4>
            <p className="text-slate-400">Openings across 100+ Indian cities including Tier 1 tech hubs & Tier 2 regional manufacturing centers.</p>
          </div>

          <div className="space-y-2">
            <Sparkles className="w-8 h-8 text-amber-400" />
            <h4 className="font-black text-sm text-slate-100">Fast Candidate Tracking</h4>
            <p className="text-slate-400">Real-time status updates from New to Shortlisted, Interview Scheduled, and Selected.</p>
          </div>
        </div>
      </div>

      <div className="text-center pt-4">
        <button
          onClick={() => setPublicPage('jobs')}
          className="px-8 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-orange-500/20 cursor-pointer"
        >
          Explore Live Openings Now
        </button>
      </div>
    </div>
  );
};
