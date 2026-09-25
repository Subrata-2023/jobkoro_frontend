import React from 'react';
import { useApp } from '../../context/AppContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { ContentItem } from '../../types';
import { Edit3, Trash2, Globe, FileText, Image, HelpCircle, MessageSquareQuote, Megaphone } from 'lucide-react';

import { useData } from '../../context/DataContext';

export const ContentModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { contentItems } = useData();
  const sub = navigation.activeSubModule;

  const mockPages: ContentItem[] = [
    { id: 'PAGE-1', title: 'Privacy Policy & Data Security', type: 'Page', status: 'Published', updatedAt: '2026-01-10', views: 4200 },
    { id: 'PAGE-2', title: 'Terms & Conditions of Service', type: 'Page', status: 'Published', updatedAt: '2026-01-10', views: 3800 },
    { id: 'PAGE-3', title: 'About Kormosathi Initiative', type: 'Page', status: 'Published', updatedAt: '2026-02-01', views: 9500 },
    { id: 'PAGE-4', title: 'Employer Hiring Policy Guide', type: 'Page', status: 'Published', updatedAt: '2026-02-05', views: 2100 },
  ];

  const mockBlog: ContentItem[] = [
    { id: 'BLOG-1', title: 'Top 10 High Demand IT Skills in Kolkata (2026)', type: 'Blog', author: 'Amitabh Dutta', status: 'Published', updatedAt: '2026-02-20', views: 1840 },
    { id: 'BLOG-2', title: 'How to Prepare for Clinical Lab Technician Interviews', type: 'Blog', author: 'Dr. Priya Sen', status: 'Published', updatedAt: '2026-02-18', views: 920 },
    { id: 'BLOG-3', title: 'Government Job Recruitment Exam Calendar 2026', type: 'Blog', author: 'Amitabh Dutta', status: 'Draft', updatedAt: '2026-02-21', views: 0 },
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

  const getContent = () => {
    switch (sub) {
      case 'content_blog': {
        const live = contentItems.filter((c) => c.type === 'Blog');
        return { title: 'Blog & Career Articles CMS', data: live.length > 0 ? live : mockBlog, icon: <FileText className="w-5 h-5 text-indigo-400" /> };
      }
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
      subtitle="Publish, edit, and schedule platform articles, banners, and CMS content"
      columns={columns}
      data={current.data}
      onAddClick={() => setModalType('add_content')}
      addLabel="Create New Content"
      searchPlaceholder="Filter title or author..."
    />
  );
};
