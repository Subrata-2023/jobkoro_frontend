import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
  subtitle?: string;
  accentColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  subtitle,
  accentColor = 'from-indigo-500 to-cyan-500',
}) => {
  return (
    <div className="relative group p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 shadow-xl overflow-hidden">
      {/* Top ambient glow */}
      <div
        className={`absolute -top-12 -right-12 w-28 h-28 rounded-full bg-gradient-to-br ${accentColor} opacity-10 group-hover:opacity-25 transition-opacity blur-2xl pointer-events-none`}
      />

      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {title}
          </span>
          <h3 className="text-2xl font-black text-white tracking-tight">{value}</h3>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-indigo-400 group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800/60 text-xs">
        {change && (
          <div
            className={`flex items-center gap-1 font-bold ${
              isPositive ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            <span>{change}</span>
          </div>
        )}
        {subtitle && <span className="text-slate-400 text-[11px] font-medium">{subtitle}</span>}
      </div>
    </div>
  );
};
