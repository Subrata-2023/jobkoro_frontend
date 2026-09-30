import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { ContentItem } from '../../types';
import {
  Edit3,
  Trash2,
  Globe,
  FileText,
  Image,
  HelpCircle,
  MessageSquareQuote,
  Megaphone,
  Eye,
  Plus,
  ExternalLink,
  Sparkles,
  TrendingUp,
  CheckCircle,
  FileEdit,
  Clock,
  Layers,
  Filter,
} from 'lucide-react';

import { useData } from '../../context/DataContext';

export const ContentModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType, navigateToBlog } = useApp();
  const { contentItems, updateBlog } = useData();
  const sub = navigation.activeSubModule;

  // Blog CMS filter states
  const [blogSearch, setBlogSearch] = useState('');
  const [blogCategoryFilter, setBlogCategoryFilter] = useState('All');
  const [blogStatusFilter, setBlogStatusFilter] = useState('All');

  const mockPages: ContentItem[] = [
    { id: 'PAGE-1', title: 'Privacy Policy & Data Security', type: 'Page', status: 'Published', updatedAt: '2026-01-10', views: 4200 },
    { id: 'PAGE-2', title: 'Terms & Conditions of Service', type: 'Page', status: 'Published', updatedAt: '2026-01-10', views: 3800 },
    { id: 'PAGE-3', title: 'About Kormosathi Initiative', type: 'Page', status: 'Published', updatedAt: '2026-02-01', views: 9500 },
    { id: 'PAGE-4', title: 'Employer Hiring Policy Guide', type: 'Page', status: 'Published', updatedAt: '2026-02-05', views: 2100 },
  ];

  const mockBanners: ContentItem[] = [
    { id: 'BAN-1', title: 'Grand Job Fair Kolkata 2026 Promo Banner', type: 'Banner', placement: 'Homepage Hero', status: 'Published', updatedAt: '2026-02-01' },
    { id: 'BAN-2', title: 'Employer Enterprise Subscription Discount Banner', type: 'Banner', placement: 'Employer Dashboard Sidebar', status: 'Published', updatedAt: '2026-02-10' },
  ];

  const mockFAQs: ContentItem[] = [
    { id: 'FAQ-1', title: 'How can I apply for job postings on Kormosathi?', type: 'FAQ', status: 'Published', updatedAt: '2026-01-15' },
    { id: 'FAQ-2', title: 'What is the employer verification process duration?', type: 'FAQ', status: 'Published', updatedAt: '2026-01-15' },
  ];

  const mockTestimonials: ContentItem[] = [
    { id: 'TST-1', title: 'Found my dream React job in Salt Lake within 2 weeks!', type: 'Testimonial', author: 'Aarav Sharma', status: 'Published', updatedAt: '2026-02-14' },
  ];

  const mockAnnouncements: ContentItem[] = [
    { id: 'ANC-1', title: 'Scheduled Portal Maintenance Notice (Feb 28, 2:00 AM)', type: 'Announcement', placement: 'Global Top Bar Banner', status: 'Scheduled', updatedAt: '2026-02-21' },
  ];

  // All blogs from live state
  const liveBlogs = useMemo(() => {
    return contentItems.filter((c) => c.type === 'Blog');
  }, [contentItems]);

  // Filtered blogs for CMS table
  const filteredBlogs = useMemo(() => {
    return liveBlogs.filter((blog) => {
      const matchesSearch =
        !blogSearch ||
        blog.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
        (blog.author && blog.author.toLowerCase().includes(blogSearch.toLowerCase())) ||
        (blog.category && blog.category.toLowerCase().includes(blogSearch.toLowerCase()));

      const matchesCategory =
        blogCategoryFilter === 'All' ||
        (blog.category && blog.category.toLowerCase() === blogCategoryFilter.toLowerCase());

      const matchesStatus =
        blogStatusFilter === 'All' || blog.status === blogStatusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [liveBlogs, blogSearch, blogCategoryFilter, blogStatusFilter]);

  // Blog CMS Stats
  const blogStats = useMemo(() => {
    const total = liveBlogs.length;
    const published = liveBlogs.filter((b) => b.status === 'Published').length;
    const drafts = liveBlogs.filter((b) => b.status === 'Draft').length;
    const totalViews = liveBlogs.reduce((sum, b) => sum + (b.views || 0), 0);
    return { total, published, drafts, totalViews };
  }, [liveBlogs]);

  // Categories list
  const uniqueCategories = useMemo(() => {
    const set = new Set<string>();
    liveBlogs.forEach((b) => {
      if (b.category) set.add(b.category);
    });
    return Array.from(set);
  }, [liveBlogs]);

  // Non-blog content helper
  const getContent = () => {
    switch (sub) {
      case 'content_banners': {
        const live = contentItems.filter((c) => c.type === 'Banner');
        return { title: 'Promotional Banner Manager', data: live.length > 0 ? live : mockBanners, icon: <Image className="w-5 h-5 text-cyan-400" /> };
      }
      case 'content_faqs': {
        const live = contentItems.filter((c) => c.type === 'FAQ');
        return { title: 'Frequently Asked Questions', data: live.length > 0 ? live : mockFAQs, icon: <HelpCircle className="w-5 h-5 text-emerald-400" /> };
      }
      case 'content_testimonials': {
        const live = contentItems.filter((c) => c.type === 'Testimonial');
        return { title: 'User & Employer Testimonials', data: live.length > 0 ? live : mockTestimonials, icon: <MessageSquareQuote className="w-5 h-5 text-amber-400" /> };
      }
      case 'content_announcements': {
        const live = contentItems.filter((c) => c.type === 'Announcement');
        return { title: 'Broadcast System Announcements', data: live.length > 0 ? live : mockAnnouncements, icon: <Megaphone className="w-5 h-5 text-rose-400" /> };
      }
      default: {
        const live = contentItems.filter((c) => c.type === 'Page');
        return { title: 'Static System Pages', data: live.length > 0 ? live : mockPages, icon: <Globe className="w-5 h-5 text-indigo-400" /> };
      }
    }
  };

  // If sub is NOT content_blog, render generic DataTable
  if (sub !== 'content_blog') {
    const current = getContent();
    const columns: Column<ContentItem>[] = [
      {
        header: 'Title / Headline',
        cell: (row) => (
          <div className="flex items-center gap-3">
            {current.icon}
            <div>
              <h4 className="font-bold text-slate-100">{row.title}</h4>
              <p className="text-[11px] text-slate-400">
                {row.author ? `Author: ${row.author}` : row.placement ? `Placement: ${row.placement}` : `Type: ${row.type}`}
              </p>
            </div>
          </div>
        ),
      },
      {
        header: 'Views / Traffic',
        cell: (row) => (
          <span className="font-semibold text-slate-300">
            {row.views !== undefined ? `${row.views.toLocaleString()} Views` : 'N/A'}
          </span>
        ),
      },
      {
        header: 'Last Updated',
        accessorKey: 'updatedAt',
      },
      {
        header: 'Publication Status',
        cell: (row) => {
          if (row.status === 'Published') return <Badge variant="emerald">Published</Badge>;
          if (row.status === 'Scheduled') return <Badge variant="cyan">Scheduled</Badge>;
          return <Badge variant="amber">Draft</Badge>;
        },
      },
      {
        header: 'Actions',
        cell: (row) => (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('edit_content');
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
              title="Edit Content"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setSelectedModalItem(row);
                setModalType('delete_content');
              }}
              className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
              title="Delete Content"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ),
      },
    ];

    return (
      <DataTable
        title={current.title}
        subtitle="Publish, edit, and schedule platform static pages and CMS assets"
        columns={columns}
        data={current.data}
        onAddClick={() => setModalType('add_content')}
        addLabel="Create New Content"
        searchPlaceholder="Filter title..."
      />
    );
  }

  // Dedicated Rich Blog Management CMS
  return (
    <div className="space-y-6">
      {/* Top Title & Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-3xl border border-slate-800 backdrop-blur-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Blog & Career Articles CMS
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Publish, edit, optimize, and feature dynamic career guidance and technical articles on the JOBKORO public portal.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setSelectedModalItem(null);
              setModalType('add_blog');
            }}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs shadow-lg shadow-orange-600/30 flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Articles</p>
            <h4 className="text-xl font-black text-white mt-0.5">{blogStats.total}</h4>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Published Live</p>
            <h4 className="text-xl font-black text-emerald-400 mt-0.5">{blogStats.published}</h4>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <FileEdit className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Drafts</p>
            <h4 className="text-xl font-black text-amber-400 mt-0.5">{blogStats.drafts}</h4>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Reader Views</p>
            <h4 className="text-xl font-black text-cyan-400 mt-0.5">{blogStats.totalViews.toLocaleString()}</h4>
          </div>
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex-1 w-full sm:w-auto relative">
          <input
            type="text"
            value={blogSearch}
            onChange={(e) => setBlogSearch(e.target.value)}
            placeholder="Filter articles by title, author, category, or tags..."
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <select
            value={blogCategoryFilter}
            onChange={(e) => setBlogCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-semibold outline-none focus:border-orange-500"
          >
            <option value="All">All Categories</option>
            {uniqueCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={blogStatusFilter}
            onChange={(e) => setBlogStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-semibold outline-none focus:border-orange-500"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Scheduled">Scheduled</option>
          </select>

          {(blogSearch || blogCategoryFilter !== 'All' || blogStatusFilter !== 'All') && (
            <button
              onClick={() => {
                setBlogSearch('');
                setBlogCategoryFilter('All');
                setBlogStatusFilter('All');
              }}
              className="px-3 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-400 hover:text-white"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Blog Articles Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-4 px-6">Article Details</th>
                <th className="py-4 px-4">Category</th>
                <th className="py-4 px-4">Author</th>
                <th className="py-4 px-4">Views</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4">Last Updated</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filteredBlogs.length > 0 ? (
                filteredBlogs.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Article Details with Thumbnail */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5 max-w-md">
                        {b.image ? (
                          <img
                            src={b.image}
                            alt={b.title}
                            className="w-14 h-11 rounded-xl object-cover shrink-0 ring-1 ring-slate-700"
                          />
                        ) : (
                          <div className="w-14 h-11 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 text-slate-500">
                            <FileText className="w-5 h-5" />
                          </div>
                        )}
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-white text-xs sm:text-sm line-clamp-1">{b.title}</h4>
                            {b.isFeatured && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-0.5">
                                <Sparkles className="w-2.5 h-2.5" /> Featured
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 font-mono line-clamp-1">
                            /blog/{b.slug || b.id.toLowerCase()}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {b.category || 'Career Advice'}
                      </span>
                    </td>

                    {/* Author */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {b.authorAvatar && (
                          <img
                            src={b.authorAvatar}
                            alt={b.author}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                        )}
                        <div>
                          <p className="font-bold text-slate-200">{b.author || 'JOBKORO Team'}</p>
                          {b.authorRole && (
                            <p className="text-[10px] text-slate-400 truncate max-w-[120px]">{b.authorRole}</p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Views */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5 font-bold text-slate-300">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        <span>{(b.views || 0).toLocaleString()}</span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      {b.status === 'Published' ? (
                        <Badge variant="emerald">Published</Badge>
                      ) : b.status === 'Scheduled' ? (
                        <Badge variant="cyan">Scheduled</Badge>
                      ) : (
                        <Badge variant="amber">Draft</Badge>
                      )}
                    </td>

                    {/* Last Updated */}
                    <td className="py-4 px-4 text-slate-400 font-medium">
                      {b.updatedAt || 'Recently'}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Preview on Public Portal */}
                        <button
                          onClick={() => navigateToBlog(b.slug || b.id)}
                          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                          title="View on Public Website"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>

                        {/* Quick Toggle Status */}
                        <button
                          onClick={() => {
                            const newStatus = b.status === 'Published' ? 'Draft' : 'Published';
                            updateBlog(b.id, { status: newStatus });
                          }}
                          className={`p-2 rounded-lg text-xs font-bold transition-colors ${
                            b.status === 'Published'
                              ? 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                          }`}
                          title={b.status === 'Published' ? 'Switch to Draft' : 'Publish Article'}
                        >
                          {b.status === 'Published' ? 'Draft' : 'Publish'}
                        </button>

                        {/* Edit Blog */}
                        <button
                          onClick={() => {
                            setSelectedModalItem(b);
                            setModalType('edit_blog');
                          }}
                          className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-colors"
                          title="Edit Article"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete Blog */}
                        <button
                          onClick={() => {
                            setSelectedModalItem(b);
                            setModalType('delete_blog');
                          }}
                          className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                          title="Delete Article"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <p className="font-bold text-slate-400">No blog articles found matching your filters.</p>
                    <button
                      onClick={() => {
                        setSelectedModalItem(null);
                        setModalType('add_blog');
                      }}
                      className="mt-3 px-4 py-2 rounded-xl bg-orange-600 text-white font-bold text-xs"
                    >
                      Publish First Article
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
