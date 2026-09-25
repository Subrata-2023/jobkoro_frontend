import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="bg-slate-900 border border-orange-500/50 text-slate-100 px-5 py-3.5 rounded-2xl shadow-2xl shadow-orange-500/10 flex items-center gap-3 text-xs font-bold max-w-md">
        <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <p className="leading-snug text-slate-200">{toastMessage}</p>
      </div>
    </div>
  );
};
