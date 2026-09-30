import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { useData } from '../context/DataContext';
import {
  Search,
  BookOpen,
  Clock,
  Eye,
  Calendar,
  Sparkles,
  ArrowRight,
  TrendingUp,
  SlidersHorizontal,
  Settings,
  Mail,
  CheckCircle2,
} from 'lucide-react';

export const PublicCareerAdviceView: React.FC = () => {
  const { navigateToBlog, adminUser, setPortalMode, setNavigation } = useApp();
  const { contentItems } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // All blogs
  const blogs = useMemo(() => {
    return contentItems.filter((c) => c.type === 'Blog' && (c.status === 'Published' || !c.status));
  }, [contentItems]);

  // Unique categories with counts
  const categoriesWithCounts = useMemo(() => {
    const counts: Record<string, number> = { All: blogs.length };
    blogs.forEach((b) => {
      const cat = b.category || 'Career Advice';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [blogs]);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchesCategory =
        selectedCategory === 'All' || (b.category || 'Career Advice').toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        (b.summary && b.summary.toLowerCase().includes(q)) ||
        (b.content && b.content.toLowerCase().includes(q)) ||
        (b.author && b.author.toLowerCase().includes(q)) ||
        (b.tags && b.tags.some((t) => t.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [blogs, selectedCategory, searchQuery]);

  // Spotlight featured blog
  const featuredBlog = useMemo(() => {
    return blogs.find((b) => b.isFeatured) || blogs[0];
  }, [blogs]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Hero Header Section */}
      <section className="bg-white border-b border-slate-200 pt-12 pb-16 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-orange-100 text-orange-700 border border-orange-200">
            <BookOpen className="w-3.5 h-3.5" />
            <span>JOBKORO Knowledge Desk & Career Insights</span>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Articles, Career Guides & Job Search Strategies
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Curated insider guides on resume building, tech interviews, salary negotiation, and public sector exam patterns for Indian professionals.
            </p>
          </div>

          {/* Quick Admin Control Link if Super Admin */}
          {adminUser && (adminUser.role === 'Super Admin' || adminUser.role === 'Admin') && (
            <div className="inline-flex items-center gap-2 pt-1">
              <button
                onClick={() => {
                  setPortalMode('admin');
                  setNavigation({ activeModule: 'content', activeSubModule: 'content_blog' });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold text-xs hover:bg-indigo-100 transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Control Panel: Manage & Publish Blogs</span>
              </button>
            </div>
          )}

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto pt-4">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by title, topic, skill (e.g. React, Resume, Salary, Interview)..."
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs font-bold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
          {Object.entries(categoriesWithCounts).map(([catName, count]) => {
            const isActive = selectedCategory.toLowerCase() === catName.toLowerCase();
            return (
              <button
                key={catName}
                onClick={() => setSelectedCategory(catName)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer shrink-0 ${isActive
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
              >
                <span>{catName}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Story Spotlight (Shown when no search filter active) */}
        {!searchQuery && selectedCategory === 'All' && featuredBlog && (
          <div
            onClick={() => navigateToBlog(featuredBlog.slug || featuredBlog.id)}
            className="group cursor-pointer rounded-3xl bg-white border border-slate-200 hover:border-orange-500/50 shadow-sm hover:shadow-xl transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0"
          >
            <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-full min-h-[280px] overflow-hidden bg-slate-900">
              <img
                src={featuredBlog.image || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200'}
                alt={featuredBlog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-orange-600 text-white shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-200" />
                  Featured Story
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-900 shadow-md backdrop-blur-sm">
                  {featuredBlog.category || 'Career Advice'}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredBlog.readTime || '6 min read'}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {featuredBlog.views ? featuredBlog.views.toLocaleString() : 0} reads
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                  {featuredBlog.title}
                </h2>

                <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                  {featuredBlog.summary || featuredBlog.content}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredBlog.authorAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'}
                    alt={featuredBlog.author || 'Author'}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-500/20"
                  />
                  <div>
                    <h5 className="font-extrabold text-xs text-slate-900">{featuredBlog.author}</h5>
                    <p className="text-[11px] text-slate-400">{featuredBlog.updatedAt}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-black text-orange-600 group-hover:translate-x-1 transition-transform">
                  <span>Read Story</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Section Heading & Result Count */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{selectedCategory === 'All' ? 'Latest Career Insights' : `${selectedCategory} Articles`}</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                {filteredBlogs.length}
              </span>
            </h3>
            {searchQuery && (
              <p className="text-xs text-slate-500 mt-1">
                Showing results matching <strong className="text-slate-800">"{searchQuery}"</strong>
              </p>
            )}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredBlogs.map((article) => (
              <div
                key={article.id}
                onClick={() => navigateToBlog(article.slug || article.id)}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-orange-500/50 hover:shadow-lg transition-all group flex flex-col justify-between cursor-pointer"
              >
                {article.image && (
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-white/95 text-slate-900 backdrop-blur-sm shadow-sm">
                        {article.category || 'Career Advice'}
                      </span>
                    </div>
                    {article.isFeatured && (
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white shadow-sm flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5" />
                        Featured
                      </span>
                    )}
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime || '5 min read'}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {article.publishedAt || article.updatedAt}
                      </span>
                    </div>

                    <h3 className="font-black text-base text-slate-900 group-hover:text-orange-600 transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed">
                      {article.summary || article.content}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={article.authorAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'}
                        alt={article.author || 'Author'}
                        className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
                      />
                      <span className="text-xs font-bold text-slate-700 truncate max-w-[130px]">
                        {article.author}
                      </span>
                    </div>

                    <span className="text-xs font-black text-orange-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-4">
            <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-900">No Articles Match Your Search</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              We couldn't find any articles matching your search query or category filter. Try using different keywords.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Newsletter Subscription Banner */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto text-center space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center mx-auto text-orange-400">
              <Mail className="w-6 h-6" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Get Weekly Career & Interview Tips in Your Inbox
            </h3>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
              Join 85,000+ ambitious Indian job seekers. Curated salary insights, resume secrets, and hot job alerts delivered every Tuesday.
            </p>

            <form onSubmit={handleSubscribe} className="pt-2 max-w-md mx-auto flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-lg shadow-orange-500/20 transition-all cursor-pointer whitespace-nowrap"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe Free'}
              </button>
            </form>

            {subscribed && (
              <p className="text-emerald-400 text-xs font-bold flex items-center justify-center gap-1.5 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you! You are subscribed to JOBKORO Career Desk.</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
