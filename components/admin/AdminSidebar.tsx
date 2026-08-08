'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  Inbox, 
  LogOut, 
  Globe, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface AdminSidebarProps {
  onLogout: () => void;
}

export default function AdminSidebar({ onLogout }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Team Members', href: '/admin/team', icon: Users },
    { label: 'Content & Settings', href: '/admin/content', icon: Settings },
    { label: 'Messages Inbox', href: '/admin/messages', icon: Inbox },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-space-black border-r border-slate-200 dark:border-white/10 flex flex-col justify-between p-6 shrink-0 transition-colors">
      <div className="space-y-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-energy/10 border border-orange-energy/30 flex items-center justify-center font-display font-bold text-orange-energy text-sm shadow-md">
            M87
          </div>
          <div>
            <h1 className="font-display font-bold text-sm text-cosmic-white tracking-wide">
              ADMIN OS
            </h1>
            <span className="text-[10px] font-mono text-orange-energy uppercase tracking-widest block">
              Sovereign Console
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1.5 font-mono text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-md shadow-orange-energy/20'
                    : 'text-cosmic-white/70 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-cosmic-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? '' : 'text-orange-energy'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5" />}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Controls */}
      <div className="space-y-3 pt-6 border-t border-slate-200 dark:border-white/10 font-mono text-xs">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-cosmic-white/60 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-cosmic-white transition-colors"
        >
          <Globe className="w-4 h-4 text-cosmic-white/40" />
          <span>View Public Site</span>
        </Link>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-red-500 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-colors font-bold cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout Admin</span>
        </button>
      </div>
    </aside>
  );
}
