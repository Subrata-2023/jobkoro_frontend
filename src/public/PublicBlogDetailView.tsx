import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { ContentItem } from '../types';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Share2,
  Bookmark,
  Check,
  MessageCircle,
  Briefcase,
  ChevronRight,
  Sparkles,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

export const PublicBlogDetailView: React.FC = () => {
  const { selectedBlogSlug, setPublicPage, navigateToBlog, showToast } = useApp();
  const { contentItems, incrementBlogViews } = useData();

  const [copied, setCopied] = useState(false);

  // Find blog by slug or ID
  const allBlogs = contentItems.filter((c) => c.type === 'Blog');
  const blog = allBlogs.find(
    (b) =>
      b.slug?.toLowerCase() === selectedBlogSlug?.toLowerCase() ||
      b.id.toLowerCase() === selectedBlogSlug?.toLowerCase()
  );

  // Fallback to first blog if slug not found
  const currentBlog: ContentItem | undefined = blog || allBlogs[0];

  // Increment view counter on mount
  useEffect(() => {
    if (currentBlog?.id) {
      incrementBlogViews(currentBlog.slug || currentBlog.id);
    }
  }, [currentBlog?.id]);

  // Related articles (same category or featured, excluding current)
  const relatedArticles = allBlogs
    .filter((b) => b.id !== currentBlog?.id && b.status === 'Published')
    .slice(0, 3);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      showToast('Article link copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`${currentBlog?.title} on JOBKORO`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  const handleShareLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`${currentBlog?.title} - ${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  if (!currentBlog) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Article Not Found</h2>
        <p className="text-slate-600 text-sm">The career article you are looking for does not exist or may have been moved.</p>
        <button
          onClick={() => setPublicPage('blogs')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All Articles</span>
        </button>
      </div>
    );
  }

  // Parse markdown content into structured blocks
  const renderContentBlocks = (rawContent?: string) => {
    if (!rawContent) return null;

    const lines = rawContent.split('\n');
    const elements: React.ReactNode[] = [];
    let currentParagraph: string[] = [];

    const flushParagraph = (key: string) => {
      if (currentParagraph.length > 0) {
        const text = currentParagraph.join(' ');
        elements.push(
          <p key={key} className="text-slate-700 text-sm sm:text-base leading-relaxed mb-5">
            {text}
          </p>
        );
        currentParagraph = [];
      }
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();

      if (trimmed.startsWith('## ')) {
        flushParagraph(`p-${idx}`);
        elements.push(
          <h2
            key={`h2-${idx}`}
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-8 mb-4 border-b border-slate-100 pb-2"
          >
            {trimmed.replace('## ', '')}
          </h2>
        );
      } else if (trimmed.startsWith('### ')) {
        flushParagraph(`p-${idx}`);
        elements.push(
          <h3
            key={`h3-${idx}`}
            className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mt-6 mb-3 flex items-center gap-2 text-orange-600"
          >
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
            {trimmed.replace('### ', '')}
          </h3>
        );
      } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        flushParagraph(`p-${idx}`);
        elements.push(
          <div key={`li-${idx}`} className="flex items-start gap-2.5 my-2 pl-2">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0"></span>
            <span className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {trimmed.replace(/^[-*]\s+/, '')}
            </span>
          </div>
        );
      } else if (trimmed.startsWith('1. ') || trimmed.startsWith('2. ') || trimmed.startsWith('3. ') || trimmed.startsWith('4. ') || trimmed.startsWith('5. ')) {
        flushParagraph(`p-${idx}`);
        const match = trimmed.match(/^(\d+)\.\s+(.*)/);
        if (match) {
          elements.push(
            <div key={`num-${idx}`} className="flex items-start gap-3 my-2.5 pl-2">
              <span className="px-2 py-0.5 rounded-lg bg-orange-100 text-orange-700 font-bold text-xs shrink-0 mt-0.5">
                {match[1]}
              </span>
              <span className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
                {match[2]}
              </span>
            </div>
          );
        }
      } else if (trimmed.length === 0) {
        flushParagraph(`p-${idx}`);
      } else {
        currentParagraph.push(trimmed);
      }
    });

    flushParagraph('p-final');
    return elements;
  };

  return (
    <article className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Top Header / Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setPublicPage('blogs')}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-orange-600 transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Articles</span>
          </button>

          {/* Breadcrumb Hierarchy */}
          <nav className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400">
            <button onClick={() => setPublicPage('home')} className="hover:text-slate-700">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button onClick={() => setPublicPage('blogs')} className="hover:text-slate-700">Articles</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-bold truncate max-w-[200px]">{currentBlog.category || 'Career Advice'}</span>
          </nav>
        </div>
      </div>

      {/* Main Article Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* Article Meta Header */}
        <header className="space-y-4 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-black tracking-wide uppercase bg-orange-100 text-orange-700 border border-orange-200">
              {currentBlog.category || 'Career Advice'}
            </span>
            {currentBlog.isFeatured && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-600" />
                Featured Story
              </span>
            )}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentBlog.readTime || '5 min read'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              <span>{((currentBlog.views || 0) + 1).toLocaleString()} views</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {currentBlog.title}
          </h1>

          {currentBlog.summary && (
            <p className="text-slate-600 text-sm sm:text-lg leading-relaxed font-medium">
              {currentBlog.summary}
            </p>
          )}

          {/* Author Details & Social Share Row */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={currentBlog.authorAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'}
                alt={currentBlog.author || 'Author'}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-500/20 shadow-sm"
              />
              <div className="text-left">
                <h4 className="font-extrabold text-sm text-slate-900">{currentBlog.author || 'JOBKORO Career Desk'}</h4>
                <p className="text-xs text-slate-500 font-medium">
                  {currentBlog.authorRole || 'Career Strategist & Hiring Analyst'}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                  <Calendar className="w-3 h-3" />
                  <span>Published {currentBlog.publishedAt || currentBlog.updatedAt}</span>
                </div>
              </div>
            </div>

            {/* Social Share Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                title="Copy Article Link"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-orange-500 hover:text-orange-600 shadow-sm transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-slate-500" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
              <button
                onClick={handleShareLinkedIn}
                title="Share on LinkedIn"
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#0A66C2] hover:border-[#0A66C2]/40 shadow-sm transition-all cursor-pointer flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 0 0 1.64-1.63 1.64 1.64 0 0 0-1.64-1.64 1.64 1.64 0 0 0-1.64 1.64 1.64 1.64 0 0 0 1.64 1.63m1.4 9.74v-8.37H5.06v8.37z" />
                </svg>
              </button>
              <button
                onClick={handleShareTwitter}
                title="Share on X (Twitter)"
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-400 shadow-sm transition-all cursor-pointer flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>
              <button
                onClick={handleShareWhatsApp}
                title="Share on WhatsApp"
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#25D366] hover:border-[#25D366]/40 shadow-sm transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Featured Cover Image */}
        {currentBlog.image && (
          <div className="mt-8 rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white">
            <img
              src={currentBlog.image}
              alt={currentBlog.title}
              className="w-full h-64 sm:h-96 object-cover"
            />
          </div>
        )}

        {/* Article Body Content */}
        <div className="mt-10 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
          {/* Key Takeaways Highlight Box */}
          <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/80">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-orange-800 mb-2">
              <BookOpen className="w-4 h-4 text-orange-600" />
              <span>Article Highlights & Overview</span>
            </div>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              {currentBlog.summary || 'Essential actionable advice compiled by JOBKORO career advisors to help job candidates and hiring managers navigate modern workforce dynamics.'}
            </p>
          </div>

          {/* Structured Paragraphs & Sections */}
          <div className="prose prose-slate max-w-none">
            {renderContentBlocks(currentBlog.content)}
          </div>

          {/* Interactive Tag Chips */}
          {currentBlog.tags && currentBlog.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Topic Tags</h4>
              <div className="flex flex-wrap gap-2">
                {currentBlog.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 border border-slate-200 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Author Bio Box */}
          <div className="mt-10 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <img
              src={currentBlog.authorAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'}
              alt={currentBlog.author || 'Author'}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-orange-500/20 shrink-0"
            />
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h4 className="font-extrabold text-sm text-slate-900">{currentBlog.author}</h4>
                <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-700 font-bold text-[10px]">
                  Verified Contributor
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">{currentBlog.authorRole || 'Senior Talent Strategist'}</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dedicated to empowering Indian professionals with practical career guidance, interview hacks, and salary benchmarks. Published on JOBKORO Knowledge Network.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Recruitment Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-xl space-y-3">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white/20 text-white backdrop-blur-sm">
              Ready for Your Next Career Move?
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              Discover 50,000+ Verified Jobs on JOBKORO.com
            </h3>
            <p className="text-orange-100 text-xs sm:text-sm leading-relaxed">
              Connect directly with verified Indian startups, multinational GCCs, and enterprise recruiters with transparent compensation packages.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setPublicPage('jobs')}
                className="px-5 py-2.5 rounded-xl bg-white text-orange-600 hover:bg-orange-50 font-black text-xs shadow-lg transition-transform hover:scale-105 flex items-center gap-2 cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>Browse All Openings</span>
              </button>
              <button
                onClick={() => setPublicPage('blogs')}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs backdrop-blur-sm transition-colors cursor-pointer"
              >
                More Articles & Guides
              </button>
            </div>
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Keep Reading</span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Related Career Articles</h3>
              </div>
              <button
                onClick={() => setPublicPage('blogs')}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigateToBlog(rel.slug || rel.id)}
                  className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-orange-500/50 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  {rel.image && (
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-white/95 text-slate-900 backdrop-blur-sm shadow-sm">
                        {rel.category || 'Career Advice'}
                      </span>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                        {rel.title}
                      </h4>
                      <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                        {rel.summary || rel.content}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                      <span>{rel.author}</span>
                      <span>{rel.readTime || '5 min read'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
