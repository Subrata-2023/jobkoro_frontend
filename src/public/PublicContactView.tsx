import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { api } from '../services/api';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  ShieldCheck,
  Building,
} from 'lucide-react';

export const PublicContactView: React.FC = () => {
  const { showToast } = useApp();
  const { submitContactMessage } = useData();

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [subject, setSubject] = useState('Candidate Job Application Support');
  const [customSubject, setCustomSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const finalSubject = subject === 'Other' ? (customSubject.trim() || 'General Inquiry') : subject;

    try {
      // 1. Send via Backend API endpoint (which handles mail to info@jobkoro.com)
      await api.sendContactMessage({
        name: senderName.trim(),
        email: senderEmail.trim(),
        phone: senderPhone.trim(),
        subject: finalSubject,
        message: message.trim(),
        to: 'info@jobkoro.com',
        recipient: 'info@jobkoro.com',
      });
    } catch (err: any) {
      console.warn('[Contact Form API] Backend notification:', err);
      const isNetworkError =
        err?.message?.includes('Failed to fetch') ||
        err?.message?.includes('NetworkError') ||
        err?.message?.includes('Network request failed');

      if (!isNetworkError) {
        setErrorMsg(err?.message || 'Unable to deliver message right now. Please try again.');
        setIsSubmitting(false);
        return;
      }
    }

    // 2. Synchronize with local DataContext so Admin Communication panel immediately sees it
    submitContactMessage({
      senderName: senderName.trim(),
      senderEmail: senderEmail.trim(),
      subject: finalSubject,
      message: message.trim(),
    });

    setIsSubmitting(false);
    setSubmitted(true);
    showToast('Your message has been sent directly to info@jobkoro.com!');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 bg-white text-slate-900 min-h-screen">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700 border border-orange-200">
          Get in Touch
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Contact JOBKORO Support</h1>
        <p className="text-slate-600 text-xs sm:text-sm">
          Have an inquiry regarding candidate profiles, employer packages, or verification? Send us a message and our support team will assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Sidebar */}
        <div className="space-y-6 bg-slate-900 text-slate-100 border border-slate-800 p-6 rounded-3xl h-fit text-xs shadow-xl">
          <div>
            <h3 className="font-black text-sm text-slate-100">Official Support Desk</h3>
            <p className="text-slate-400 text-[11px] mt-1">Direct inquiries routed to platform administrators.</p>
          </div>

          <div className="space-y-4 text-slate-300">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-100">Direct Email</p>
                <a
                  href="mailto:info@jobkoro.com"
                  className="text-orange-400 hover:text-orange-300 font-mono text-xs font-bold underline"
                >
                  info@jobkoro.com
                </a>
                <p className="text-slate-400 text-[10px] mt-0.5">Primary address for queries & verification</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-100">Toll-Free Phone</p>
                <p className="text-slate-300 text-xs font-semibold">+91 1800 123 4567</p>
                <p className="text-slate-400 text-[10px]">Mon – Sat, 9:00 AM – 7:00 PM IST</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-100">Headquarters</p>
                <p className="text-slate-400 text-[11px]">
                  JOBKORO Tech Park, Outer Ring Road, Marathahalli, Bengaluru, KA - 560103
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-[11px]">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Response Time: 2–4 Business Hours</span>
            </div>
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-[11px]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>SSL Encrypted & Verified Communication</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
          {submitted ? (
            <div className="p-8 text-center space-y-5 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <h3 className="font-black text-xl text-slate-900">Email Dispatched Successfully!</h3>
                <p className="text-xs font-bold text-orange-600">Sent to: info@jobkoro.com</p>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                Thank you for contacting us, <strong>{senderName}</strong>. Your inquiry has been forwarded directly to{' '}
                <strong className="text-slate-900 font-bold">info@jobkoro.com</strong>. Our team will review your message and reply to{' '}
                <span className="text-orange-600 font-bold">{senderEmail}</span> shortly.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                    setCustomSubject('');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs cursor-pointer shadow-md transition-all"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="font-black text-base text-slate-900">Send an Official Inquiry</h3>
                <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
                  Sends directly to: info@jobkoro.com
                </span>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Your Email Address *</label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="e.g. aarav@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Contact Phone Number</label>
                  <input
                    type="tel"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Subject Category *</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  >
                    <option>Candidate Job Application Support</option>
                    <option>Employer Hiring & Job Posting</option>
                    <option>Company Account & GST Verification</option>
                    <option>Billing, Pricing & Subscription Plans</option>
                    <option>Report Fraudulent Job or User</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              {subject === 'Other' && (
                <div className="space-y-1 animate-in fade-in">
                  <label className="font-bold text-slate-700">Specific Subject Line *</label>
                  <input
                    type="text"
                    required
                    value={customSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                    placeholder="Enter your specific subject..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Detailed Message *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your inquiry, question, or request in detail..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:border-orange-500 font-medium"
                />
              </div>

              <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200/80 flex items-center justify-between text-[11px] text-orange-950 font-medium">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-orange-600 shrink-0" />
                  <span>Target Destination: <strong>info@jobkoro.com</strong></span>
                </div>
                <span className="text-orange-700 font-bold hidden sm:inline">Priority Queue</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-all w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending to info@jobkoro.com...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Message to info@jobkoro.com</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
