'use client';

import { useState, useEffect } from 'react';
import { ArrowUp, Mail, Phone, MapPin, Sparkles, Bot, Globe, Smartphone, Cpu, ShieldCheck } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { subscribeSiteConfig, DEFAULT_SITE_CONFIG } from '@/lib/firestore';
import type { SiteConfig } from '@/lib/firestore';

const WHATSAPP_URL = 'https://wa.me/2347066538818?text=Hello%20M87%20Intelligence%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.426-.003 9.885-4.417 9.887-9.83.001-2.622-1.018-5.086-2.87-6.938C16.42 1.988 13.96 1.02 11.336 1.02c-5.43 0-9.89 4.417-9.893 9.833-.001 1.512.42 2.99 1.22 4.31l-.988 3.613 3.734-.969c1.33.727 2.784 1.107 4.198 1.108zm11.215-7.649c-.372-.186-2.202-1.087-2.543-1.211-.341-.124-.59-.186-.838.186-.248.372-.96 1.211-1.177 1.459-.217.248-.434.279-.806.093-.372-.186-1.572-.579-2.994-1.848-1.106-.988-1.854-2.207-2.07-2.58-.217-.372-.023-.573.163-.758.167-.166.372-.434.558-.651.186-.217.248-.372.372-.62.124-.248.062-.465-.031-.651-.093-.186-.838-2.017-1.148-2.762-.303-.727-.61-.628-.838-.64-.217-.01-.465-.013-.713-.013-.248 0-.651.093-1.023.496-.372.403-1.426 1.395-1.426 3.41 0 2.015 1.457 3.968 1.663 4.247.207.279 2.87 4.383 6.953 6.143.971.418 1.73.668 2.322.856.977.31 1.867.266 2.571.16.784-.117 2.42-.988 2.761-1.942.341-.954.341-1.767.24-1.942-.1-.175-.37-.279-.742-.465z" />
    </svg>
  );
}

export default function Footer() {
  const { theme } = useTheme();
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    const unsub = subscribeSiteConfig(setSiteConfig);
    return () => unsub();
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100/80 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 pt-24 pb-12 relative overflow-hidden transition-colors">
      
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-energy/10 rounded-t-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Core Branding Section */}
        <div className="flex flex-col items-center text-center mb-16">
          
          {/* M87 Logo */}
          <div className="relative w-36 h-36 rounded-full overflow-hidden border border-slate-300 dark:border-white/10 mb-8 shadow-2xl group">
            <img 
              src={siteConfig.logoUrl || (theme === 'dark' ? '/m87light.jpg' : '/m87deep.jpg')} 
              alt="M87 Intelligence Logo" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 rounded-full border border-orange-energy/20 pointer-events-none" />
          </div>

          {/* Tagline */}
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white max-w-3xl leading-tight mb-6">
            SEE <span className="text-orange-energy">FARTHER</span>. THINK <span className="text-orange-energy">DEEPER</span>. BUILD <span className="text-orange-energy">INTELLIGENCE</span>.
          </h2>
          
          <p className="text-cosmic-white/70 max-w-2xl text-sm leading-relaxed font-sans mb-8">
            M87 Celestial engineers cutting-edge AI apps, high-velocity web platforms, 120fps native mobile applications, and resilient smart city infrastructure for global forward-looking enterprises and sovereign entities.
          </p>

          {/* WhatsApp CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:scale-105 group"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Chat on WhatsApp
              <span className="text-emerald-100 group-hover:text-white transition-colors font-normal normal-case tracking-normal">· +234 706 653 8818</span>
            </a>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-200/80 dark:bg-white/5 border border-slate-300 dark:border-white/10 hover:border-orange-energy/40 text-cosmic-white text-xs font-mono uppercase font-bold tracking-wider hover:text-orange-energy transition-all shadow-sm"
            >
              Request Engineering Briefing
            </a>
          </div>
        </div>

        {/* Directory Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-slate-200/80 dark:border-white/5 pt-12 mb-16 font-sans">
          
          {/* Col 1: AI & Web */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase font-bold">AI &amp; WEB PLATFORMS</h4>
            <ul className="text-xs text-cosmic-white/70 space-y-2 font-mono">
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Autonomous Multi-Agent Systems</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Enterprise LLM &amp; Vector RAG</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Next.js 15 &amp; React 19 Web SaaS</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Interactive 3D WebGL Virtualization</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Sub-50ms Global Edge APIs</a></li>
            </ul>
          </div>

          {/* Col 2: Mobile & IoT */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase font-bold">MOBILE &amp; IOT SYSTEMS</h4>
            <ul className="text-xs text-cosmic-white/70 space-y-2 font-mono">
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">120fps Native iOS (Swift) Apps</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Android (Kotlin) &amp; React Native</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">On-Device Edge Neural Models</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">FloodSense™ Hazard Forecasting</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Spatial 3D Digital Twins</a></li>
            </ul>
          </div>

          {/* Col 3: Architecture & Security */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase font-bold">SOVEREIGN TECH &amp; LABS</h4>
            <ul className="text-xs text-cosmic-white/70 space-y-2 font-mono">

              <li><a href="/#estimator" className="hover:text-orange-energy transition-colors">Project Scope &amp; Cost Estimator</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Air-Gapped Sovereign Hosting</a></li>
              <li><a href="/education" className="text-orange-energy hover:text-orange-energy/80 font-bold transition-colors">AI &amp; Robotics Education ↗</a></li>
              <li><a href="/about" className="hover:text-orange-energy transition-colors">Global Headquarters &amp; Nodes</a></li>
            </ul>
          </div>

          {/* Col 4: Channels */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase font-bold">SECURE CHANNELS</h4>
            <div className="text-xs text-cosmic-white/70 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cosmic-white/40 shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-orange-energy transition-colors">{siteConfig.email}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cosmic-white/40 shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-orange-energy transition-colors">{siteConfig.phone}</a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cosmic-white/40 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-cosmic-white font-mono">Lagos &amp; Abu Dhabi</p>
                  <p className="text-[11px]">{siteConfig.lagosAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-200/50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 text-[10px] text-orange-energy font-mono">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                PGP 4096-bit Encryption Verified
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200/80 dark:border-white/5 pt-8 font-mono text-[10px] text-cosmic-white/50 gap-4">
          <div>
            © {new Date().getFullYear()} M87 Celestial Ultra / M87 Intelligence. All rights reserved. Frontier Technology Systems.
          </div>
          <div className="flex items-center gap-5">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-energy transition-colors" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-energy transition-colors" aria-label="X / Twitter">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="/about" className="hover:text-cosmic-white transition-colors">Privacy Policy</a>
            <a href="/about" className="hover:text-cosmic-white transition-colors">Data Sovereignty</a>
            <button 
              onClick={handleScrollTop}
              className="p-1.5 rounded-lg bg-slate-200 dark:bg-white/5 hover:bg-orange-energy hover:text-white dark:hover:text-space-black text-cosmic-white/70 transition-all cursor-pointer flex items-center gap-1"
            >
              UP <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
