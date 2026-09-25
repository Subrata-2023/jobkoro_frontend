import React from 'react';
import { ShieldCheck, FileText } from 'lucide-react';

export const PublicPrivacyTermsView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 bg-white text-slate-900 min-h-screen text-xs sm:text-sm leading-relaxed">
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Privacy Policy & Terms of Service</h1>
        <p className="text-slate-500 text-xs">Last updated: February 2026 • JOBKORO.com (“Job Khojo, Career Banao”)</p>
      </div>

      <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 text-slate-700 shadow-sm">
        <section className="space-y-2">
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-orange-600" /> 1. Data Collection & Candidate Privacy
          </h2>
          <p>
            JOBKORO.com collects candidate profile information including full name, contact phone, email, work experience, educational qualifications, and resume documents strictly for recruitment matchmaking. We never sell candidate personal data to unauthorized third-party advertisers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-orange-600" /> 2. Employer Verification & Anti-Scam Rules
          </h2>
          <p>
            Employers registering on JOBKORO.com are required to provide valid Tax IDs (GST/PAN/Corporate Incorporation docs). Jobs offering fraudulent unrealistic earnings, asking candidates for upfront fees, or engaging in suspicious activity are subject to immediate rejection and account suspension.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-extrabold text-slate-900">3. Application Tracking & Communication</h2>
          <p>
            When a candidate submits a job application on JOBKORO.com, their profile details and resume become viewable by the designated verified employer.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-extrabold text-slate-900">4. Governing Law</h2>
          <p>
            These terms are governed by and construed in accordance with the laws of India.
          </p>
        </section>
      </div>
    </div>
  );
};
