'use client';

import { useState, useEffect } from 'react';
import { 
  Bot, 
  Globe, 
  Smartphone, 
  Cpu, 
  ShieldCheck, 
  Layers, 
  Zap, 
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { subscribeSiteConfig, DEFAULT_SITE_CONFIG } from '@/lib/firestore';
import type { SiteConfig } from '@/lib/firestore';

export default function AboutM87() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    const unsub = subscribeSiteConfig(setSiteConfig);
    return () => unsub();
  }, []);
  const stats = [
    {
      value: '250+',
      label: 'AI & Production Systems',
      detail: 'Frontier AI copilots, enterprise RAG pipelines, and automated reasoning models deployed globally.',
      icon: Bot,
    },
    {
      value: '18ms',
      label: 'Global Edge TTFB',
      detail: 'Ultra-fast Next.js 15 & React 19 web platforms served across 300+ distributed edge data centers.',
      icon: Globe,
    },
    {
      value: '120 FPS',
      label: 'Native Mobile Performance',
      detail: 'iOS Swift & Android Kotlin apps with zero-jank UI, on-device AI inference, and offline sync.',
      icon: Smartphone,
    },
    {
      value: '99.99%',
      label: 'Mission-Critical Reliability',
      detail: 'Air-gapped and SOC-2 ready infrastructure protecting municipal, financial, and sovereign assets.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Cinematic subtle light glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Massive Typography Manifesto */}
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5" /> Engineering Manifesto
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tight text-cosmic-white leading-[1.1] md:leading-[1.15]">
            We architect <span className="text-orange-energy font-bold">Frontier AI</span>, High-Velocity Web &amp; <span className="text-orange-energy font-bold">Mobile Ecosystems</span>.
          </h2>
          <div className="h-[2px] w-32 bg-orange-energy" />
          <p className="text-cosmic-white/70 text-lg md:text-xl font-sans max-w-3xl leading-relaxed">
            {siteConfig.companyMission || 'M87 Celestial is a high-sophistication technology engineering firm. We bridge the gap between deep AI research and scalable production software—delivering autonomous agent workflows, luxury web SaaS, native mobile applications, and resilient smart city infrastructure.'}
          </p>
        </div>

        {/* Animated statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx}
                className="group p-6 rounded-3xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 flex flex-col justify-between transition-all duration-300 hover:border-orange-energy/40 shadow-sm hover:shadow-xl hover:-translate-y-1 relative"
              >
                {/* Tech Corner indicator */}
                <div className="absolute top-4 right-4 text-slate-400 dark:text-white/20 group-hover:text-orange-energy font-mono text-[10px] select-none">
                  [TIER-0{idx + 1}]
                </div>

                <div className="space-y-4">
                  <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 inline-block text-orange-energy group-hover:bg-orange-energy/10 group-hover:border-orange-energy/20 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-display font-bold text-cosmic-white tracking-tight mb-1 group-hover:text-orange-energy transition-colors">
                      {stat.value}
                    </div>
                    <div className="text-sm font-mono text-cosmic-white/90 font-semibold tracking-wider uppercase mb-2">
                      {stat.label}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-cosmic-white/70 leading-relaxed font-sans pt-4 border-t border-slate-200/80 dark:border-white/5">
                  {stat.detail}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
