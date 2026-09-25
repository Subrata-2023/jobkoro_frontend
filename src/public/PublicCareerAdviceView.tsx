import React from 'react';
import { useData } from '../context/DataContext';

export const PublicCareerAdviceView: React.FC = () => {
  const { contentItems } = useData();

  const articles = contentItems.filter((c) => c.type === 'Blog');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 bg-white text-slate-900 min-h-screen">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700 border border-orange-200">
          Career Desk
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Career Advice & Interview Preparation</h1>
        <p className="text-slate-600 text-xs sm:text-sm">
          Expert guides on resume writing, tech interview prep, and salary negotiation for Indian job seekers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((art) => (
          <div
            key={art.id}
            className="bg-white border border-slate-200 rounded-3xl overflow-hidden space-y-4 hover:border-orange-500/50 transition-all group flex flex-col justify-between shadow-sm hover:shadow-md"
          >
            {art.image && (
              <img src={art.image} alt={art.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
            )}

            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-orange-700 border border-orange-200">
                  {art.category || 'Career Advice'}
                </span>
                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-orange-600 transition-colors">
                  {art.title}
                </h3>
                <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed">{art.content}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>By {art.author}</span>
                <span>{art.updatedAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
