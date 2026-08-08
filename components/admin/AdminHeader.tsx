'use client';

import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon, ShieldCheck, Activity } from 'lucide-react';

interface AdminHeaderProps {
  userEmail?: string;
}

export default function AdminHeader({ userEmail }: AdminHeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-space-black/80 backdrop-blur-xl px-8 flex items-center justify-between shrink-0 transition-colors z-20">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-mono">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>FIREBASE CONNECTED · NODE 01 ACTIVE</span>
        </div>
      </div>

      <div className="flex items-center gap-4 font-mono text-xs">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl border border-slate-200 dark:border-white/10 text-cosmic-white/70 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
        </button>

        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-cosmic-white">
          <ShieldCheck className="w-4 h-4 text-orange-energy" />
          <span className="font-bold text-xs max-w-[160px] truncate">{userEmail || 'm87admin'}</span>
        </div>
      </div>
    </header>
  );
}
