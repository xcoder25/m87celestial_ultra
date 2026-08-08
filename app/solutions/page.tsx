'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import M87Chatbot from '@/components/M87Chatbot';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Solutions from '@/components/Solutions';
import { 
  ShieldCheck, 
  Cpu, 
  Activity, 
  CloudRain, 
  Eye, 
  Wind, 
  Trash2, 
  Bot, 
  ArrowRight, 
  CheckCircle2, 
  Server, 
  Lock,
  Layers
} from 'lucide-react';

export default function SolutionsPage() {
  const specs = [
    { title: 'Edge Telemetry Latency', value: '< 14ms', desc: 'Real-time sensor network polling over sovereign encrypted channels.' },
    { title: 'Model Accuracy Score', value: '99.4%', desc: 'Validated neural net predictions across municipal hazard conditions.' },
    { title: 'Data Sovereignty Guarantee', value: '100% On-Prem / Air-Gapped', desc: 'Zero data leakage outside national border infrastructure.' },
    { title: 'Active Node Capacity', value: '100,000+ Concurrent', desc: 'High-throughput stream processing with zero frame drop.' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex flex-col selection:bg-orange-energy selection:text-white dark:selection:text-space-black transition-colors duration-500">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-orange-energy/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-20">
          
          {/* Hero Section */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-orange-energy text-xs font-mono tracking-widest uppercase shadow-sm">
              <Layers className="w-3.5 h-3.5" />
              Autonomous Enterprise Architecture
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight leading-tight">
              Sovereign <span className="text-orange-energy">Solutions</span> &amp; Operational Core
            </h1>

            <p className="text-cosmic-white/70 text-base md:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
              Precision-engineered software suites built for governments, smart municipalities, and critical utility networks requiring zero downtime and complete data control.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a 
                href="/contact" 
                className="px-6 py-3 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono uppercase font-bold tracking-wider hover:bg-orange-energy/90 transition-all shadow-lg flex items-center gap-2"
              >
                Deploy Sovereign Node <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="/floodsense" 
                className="px-6 py-3 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-cosmic-white text-xs font-mono uppercase font-bold tracking-wider hover:border-orange-energy/40 transition-all"
              >
                View FloodSense™ Live Demo
              </a>
            </div>
          </div>

          {/* Core Performance Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-slate-200 dark:border-white/10 py-12">
            {specs.map((spec, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/5 space-y-2 shadow-sm">
                <div className="text-2xl md:text-3xl font-display font-bold text-orange-energy">
                  {spec.value}
                </div>
                <div className="text-sm font-bold text-cosmic-white font-mono">
                  {spec.title}
                </div>
                <p className="text-xs text-cosmic-white/60 font-sans leading-relaxed">
                  {spec.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Embedded Solutions Catalog */}
          <Solutions />

          {/* Sovereign Security & Compliance Banner */}
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-slate-100 via-white to-slate-100 dark:from-slate-900/60 dark:via-space-black dark:to-slate-900/60 border border-slate-200 dark:border-white/10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-mono text-orange-energy font-bold uppercase">
                <Lock className="w-4 h-4" />
                Air-Gapped Private Cloud Assurance
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold">
                Need a Custom Military or Sovereign Grade Deployment?
              </h3>
              <p className="text-xs md:text-sm text-cosmic-white/70 font-sans leading-relaxed">
                Our engineering taskforce deploys custom on-premise hardware clusters, private telemetry radio towers, and offline neural inference units tailored to national security regulations.
              </p>
            </div>
            
            <a 
              href="/contact" 
              className="px-8 py-4 rounded-full bg-orange-energy text-white dark:text-space-black font-mono text-xs uppercase font-bold tracking-widest hover:bg-orange-energy/90 transition-all shrink-0 shadow-lg"
            >
              Request Classified Briefing
            </a>
          </div>

        </div>
      </main>

      <Footer />
      <M87Chatbot />
      <FloatingWhatsApp />
    </div>
  );
}
