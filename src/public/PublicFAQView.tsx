import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const PublicFAQView: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is JOBKORO.com completely free for job seekers?',
      a: 'Yes! JOBKORO.com is 100% free for candidate registration, profile creation, resume uploading, and job applications. We never charge job seekers any fee.',
    },
    {
      q: 'How does employer job moderation and approval work?',
      a: 'When an employer posts a job listing, it goes to our Admin Moderation queue. Our team verifies the company documents (GST / Trade License) and reviews the salary and job requirements to protect candidates from scam offers.',
    },
    {
      q: 'How can candidates track their job application status?',
      a: 'Candidates can log into their Candidate Hub to view real-time status updates: New, Shortlisted, Interview Scheduled, Selected, or Declined.',
    },
    {
      q: 'How do employers post jobs on JOBKORO.com?',
      a: 'Employers can navigate to the Employer Hub, fill out the job creation form with title, location, experience range, salary, and requirements. Once submitted, it enters the admin approval queue.',
    },
    {
      q: 'Which Indian cities are supported on JOBKORO.com?',
      a: 'We support all major Indian metro regions including Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, Lucknow, as well as Remote Work from Home openings.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 bg-white text-slate-900 min-h-screen">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700 border border-orange-200">
          Got Questions?
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Frequently Asked Questions</h1>
        <p className="text-slate-600 text-xs sm:text-sm">Everything you need to know about JOBKORO.com recruitment marketplace.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden transition-all text-xs sm:text-sm shadow-sm"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-6 text-left font-extrabold text-sm text-slate-900 flex items-center justify-between gap-4 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-orange-600 shrink-0" />
                  <span>{faq.q}</span>
                </div>
                {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-0 text-slate-700 leading-relaxed border-t border-slate-100 mt-2">
                  <p className="pt-3">{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
