'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Industries', href: '#industries' },
    { label: 'Projects', href: '#projects' },
    { label: 'Innovation Lab', href: '#innovation-lab' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 ${
          isScrolled 
            ? 'bg-space-black/60 backdrop-blur-xl border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Branding */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8 flex items-center justify-center rounded-full bg-black border border-white/10 group-hover:border-orange-energy/50 transition-all duration-500 shadow-lg">
              {/* Spinning Accretion Ring */}
              <div className="absolute inset-0.5 rounded-full border border-orange-energy border-t-transparent border-b-transparent animate-[spin_4s_linear_infinite]" />
              <div className="absolute inset-1 rounded-full border border-orange-energy/30 border-l-transparent border-r-transparent animate-[spin_10s_linear_infinite]" />
              {/* Event Horizon Core */}
              <div className="w-3.5 h-3.5 rounded-full bg-space-black shadow-[inset_0_0_4px_#FF7A1A]" />
            </div>
            <div className="flex flex-col">
              <span className="text-cosmic-white font-display font-bold tracking-widest text-sm uppercase group-hover:text-orange-energy transition-colors">
                M87
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-cosmic-white/40 group-hover:text-cosmic-white/60 transition-colors uppercase">
                Intelligence
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-8 bg-white/[0.02] border border-white/5 rounded-full py-1.5 px-6 backdrop-blur-md">
            {menuItems.map((item) => (
              <a 
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-mono uppercase tracking-wider text-cosmic-white/60 hover:text-orange-energy transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Call to Action Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="text-xs font-mono uppercase tracking-wider text-cosmic-white/80 hover:text-orange-energy transition-colors"
            >
              Client Login
            </a>
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-4 py-2 rounded-full bg-orange-energy text-space-black text-xs font-mono uppercase font-bold tracking-wider hover:bg-orange-energy/90 transition-all shadow-md shadow-orange-energy/10 flex items-center gap-1.5 cursor-pointer"
            >
              Request Presentation <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger menu */}
          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg border border-white/10 text-cosmic-white/80 hover:text-orange-energy hover:border-orange-energy/40 transition-all"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-45 bg-space-black/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-24 lg:hidden">
          <div className="flex flex-col gap-6">
            <div className="text-[10px] font-mono tracking-widest text-orange-energy uppercase mb-2 border-b border-white/5 pb-2">
              Sovereign Intelligence Directory
            </div>
            {menuItems.map((item) => (
              <a 
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xl font-display font-medium text-cosmic-white hover:text-orange-energy transition-all py-1"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-cosmic-white/40">
              <ShieldCheck className="w-4 h-4 text-orange-energy" />
              Sovereign Node Security Active
            </div>
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full text-center block px-6 py-3.5 rounded-xl bg-orange-energy text-space-black text-sm font-mono font-bold tracking-wider uppercase hover:bg-orange-energy/90 transition-all shadow-lg"
            >
              Request Presentation
            </a>
          </div>
        </div>
      )}
    </>
  );
}
