import React from 'react';
import { useApp } from '../context/AppContext';
import { Briefcase, MapPin, Mail, Phone, ShieldCheck, Heart } from 'lucide-react';

export const PublicFooter: React.FC = () => {
  const { setPublicPage, setPublicFilter, currentUser, setAuthModalOpen, setAuthModalRole, showToast } = useApp();

  const indianCities = [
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
  ];

  const categories = [
    'Software & IT',
    'Healthcare & Pharma',
    'Banking & Finance',
    'Sales & Marketing',
    'Education & Teaching',
    'Manufacturing & Eng.',
    'BPO & Data Entry',
    'Design & Creative',
  ];

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs">
      {/* Top Banner Feature */}
      <div className="border-b border-slate-200 py-10 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
              <Briefcase className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">50,000+ Verified Jobs</h4>
              <p className="text-slate-600 text-xs mt-1">Explore real openings across top Indian companies with transparent salaries.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">Employer Job Moderation</h4>
              <p className="text-slate-600 text-xs mt-1">Every employer profile and job listing is reviewed to eliminate scam job offers.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">Pan-India Hiring Hub</h4>
              <p className="text-slate-600 text-xs mt-1">Find jobs in Metro hubs (Bengaluru, Delhi, Mumbai) & emerging Tier 2 Indian cities.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand overview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="JOBKORO.com - Job Khojo, Career Banao"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </div>

          <p className="text-slate-600 leading-relaxed max-w-sm">
            JOBKORO.com is India's fast, trustworthy recruitment marketplace connecting ambitious job seekers with top Indian companies, tech startups, and enterprise recruiters.
          </p>

          <div className="space-y-1.5 text-slate-600">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-500" />
              <span>info@jobkoro.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-orange-500" />
              <span>+91 1800 123 4567 (Toll-Free India)</span>
            </div>
          </div>
        </div>

        {/* Popular Indian Cities */}
        <div>
          <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-3 text-orange-600">
            Jobs by Indian City
          </h4>
          <ul className="space-y-1.5 text-slate-600">
            {indianCities.map((city) => (
              <li key={city}>
                <button
                  onClick={() => {
                    setPublicFilter((prev) => ({ ...prev, location: city }));
                    setPublicPage('jobs');
                  }}
                  className="hover:text-orange-600 transition-colors"
                >
                  Jobs in {city}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Categories */}
        <div>
          <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-3 text-orange-600">
            Job Categories
          </h4>
          <ul className="space-y-1.5 text-slate-600">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => {
                    setPublicFilter((prev) => ({ ...prev, category: cat }));
                    setPublicPage('jobs');
                  }}
                  className="hover:text-orange-600 transition-colors"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links & Policy */}
        <div>
          <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-3 text-orange-600">
            Platform Links
          </h4>
          <ul className="space-y-1.5 text-slate-600">
            <li>
              <button onClick={() => setPublicPage('about')} className="hover:text-orange-600 transition-colors">
                About JOBKORO
              </button>
            </li>
            <li>
              <button onClick={() => setPublicPage('contact')} className="hover:text-orange-600 transition-colors">
                Contact & Support
              </button>
            </li>
            <li>
              <button onClick={() => setPublicPage('career_advice')} className="hover:text-orange-600 transition-colors">
                Career Advice Articles
              </button>
            </li>
            <li>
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
                className="hover:text-orange-600 transition-colors"
              >
                Employer Job Posting
              </button>
            </li>
            <li>
              <button onClick={() => setPublicPage('faq')} className="hover:text-orange-600 transition-colors">
                Frequently Asked Questions
              </button>
            </li>
            <li>
              <button onClick={() => setPublicPage('privacy')} className="hover:text-orange-600 transition-colors">
                Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => setPublicPage('terms')} className="hover:text-orange-600 transition-colors">
                Terms of Service
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright bar */}
      <div className="border-t border-slate-200 py-6 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © 2026 <span className="text-slate-900 font-extrabold">JOBKORO.com</span>. All rights reserved. “Job Khojo, Career Banao” is a registered trademark.
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Indian Job Seekers & Employers
          </p>
        </div>
      </div>
    </footer>
  );
};
