'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldCheck, Sun, Moon, Sparkles, Bot, Globe, Smartphone, Calculator } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { subscribeSiteConfig, DEFAULT_SITE_CONFIG } from '@/lib/firestore';
import type { SiteConfig } from '@/lib/firestore';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsub = subscribeSiteConfig(setSiteConfig);
    return () => unsub();
  }, []);

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Capabilities', href: '/solutions' },

    { label: 'Estimator', href: '/#estimator' },
    { label: 'Education', href: '/education' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href.startsWith('/#')) {
      const targetId = href.replace('/', '');
      if (pathname === '/') {
        const el = document.querySelector(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push(href);
      }
    } else if (href === '/') {
      if (pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        router.push('/');
      }
    } else {
      router.push(href);
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-3.5 px-6 ${
          isScrolled 
            ? 'bg-white/85 dark:bg-space-black/85 backdrop-blur-2xl border-b border-slate-200/80 dark:border-white/5 py-3 shadow-[0_4px_25px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.3)]' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Branding */}
          <a 
            href="/" 
            onClick={(e) => handleNavClick(e, '/')} 
            className="flex items-center gap-3 group"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 group-hover:border-orange-energy/50 transition-all duration-500 shadow-md shrink-0">
              <img 
                src={siteConfig.logoUrl || (theme === 'dark' ? '/m87light.jpg' : '/m87deep.jpg')} 
                alt="M87 Intelligence Logo" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-cosmic-white font-display font-bold tracking-widest text-sm uppercase group-hover:text-orange-energy transition-colors">
                  M87
                </span>
                <span className="px-1.5 py-0.2 rounded text-[8px] font-mono bg-orange-energy/15 text-orange-energy font-bold uppercase">
                  TECH
                </span>
              </div>
              <span className="text-[9px] font-mono tracking-[0.22em] text-cosmic-white/60 group-hover:text-cosmic-white/90 transition-colors uppercase">
                Celestial Ultra
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-5 bg-slate-900/5 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 rounded-full py-1.5 px-6 backdrop-blur-md shadow-sm">
            {menuItems.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <a 
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-xs font-mono uppercase tracking-wider transition-colors py-1 ${
                    isCurrent 
                      ? 'text-orange-energy font-bold' 
                      : 'text-cosmic-white/70 hover:text-orange-energy'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Call to Action & Theme Toggle Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-orange-energy/40 hover:bg-orange-energy/10 text-cosmic-white hover:text-orange-energy transition-all cursor-pointer shadow-sm relative group"
            >
              <Sun className="w-4 h-4 hidden dark:block transition-transform duration-500 group-hover:rotate-45" />
              <Moon className="w-4 h-4 block dark:hidden transition-transform duration-500 group-hover:-rotate-12" />
            </button>

            <a 
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className="text-xs font-mono uppercase tracking-wider text-cosmic-white/80 hover:text-orange-energy transition-colors px-2"
            >
              Client Portal
            </a>
            
            <a 
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className="px-4 py-2 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono uppercase font-bold tracking-wider hover:bg-orange-energy/90 transition-all shadow-md shadow-orange-energy/10 flex items-center gap-1.5 cursor-pointer"
            >
              Start Engineering <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger menu & Theme toggle */}
          <div className="xl:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-cosmic-white hover:text-orange-energy transition-all"
            >
              <Sun className="w-4 h-4 hidden dark:block" />
              <Moon className="w-4 h-4 block dark:hidden" />
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-cosmic-white/80 hover:text-orange-energy hover:border-orange-energy/40 transition-all"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 dark:bg-[#06060c]/95 backdrop-blur-2xl xl:hidden pt-24 px-6 flex flex-col justify-between pb-10 transition-colors">
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-orange-energy font-bold">
              [NAVIGATION MATRIX]
            </span>
            <div className="space-y-3">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block text-xl font-display font-bold text-cosmic-white hover:text-orange-energy transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-white/10">
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className="w-full py-3.5 rounded-2xl bg-orange-energy text-white dark:text-space-black text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
            >
              Schedule Engineering Briefing <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
