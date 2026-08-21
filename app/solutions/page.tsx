'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import M87Chatbot from '@/components/M87Chatbot';
import Solutions from '@/components/Solutions';
import ServicesMatrix from '@/components/ServicesMatrix';
import AIArchitectureStudio from '@/components/AIArchitectureStudio';
import DeviceShowcase from '@/components/DeviceShowcase';
import ProjectEstimator from '@/components/ProjectEstimator';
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
  Layers,
  Globe,
  Smartphone,
  Sparkles
} from 'lucide-react';

export default function SolutionsPage() {
  const specs = [
    { title: 'Global Edge TTFB', value: '< 18ms', desc: 'Sub-20ms edge rendering and streaming over 300+ global points of presence.' },
    { title: 'AI Model Accuracy', value: '99.4%', desc: 'Validated neural net predictions across municipal hazard and vision conditions.' },
    { title: 'Security Architecture', value: 'Air-Gapped Ready', desc: '100% on-premises deployment capability with zero external data egress.' },
    { title: 'Concurrent Scale', value: '500,000+', desc: 'High-throughput microservices engineered for peak enterprise traffic.' },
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
              Frontier Systems Architecture
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight leading-tight">
              Enterprise <span className="text-orange-energy">Capabilities</span> &amp; Systems
            </h1>

            <p className="text-cosmic-white/70 text-base md:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
              We design and build bespoke AI applications, high-velocity Next.js web platforms, 120fps native iOS &amp; Android apps, and sovereign IoT sensor networks.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a 
                href="/contact" 
                className="px-8 py-3.5 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono uppercase font-bold tracking-wider hover:bg-orange-energy/90 transition-all shadow-lg flex items-center gap-2"
              >
                Schedule Engineering Consult <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#architecture-studio" 
                className="px-8 py-3.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-cosmic-white text-xs font-mono uppercase font-bold tracking-wider hover:border-orange-energy/40 transition-all"
              >
                Test Architecture Lab
              </a>
            </div>
          </div>

          {/* Core Performance Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-slate-200 dark:border-white/10 py-12">
            {specs.map((spec, i) => (
              <div key={i} className="p-6 rounded-3xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/5 space-y-2 shadow-sm">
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

          {/* 4 Pillars of Engineering */}
          <ServicesMatrix />

          {/* Architecture Simulator */}
          <AIArchitectureStudio />

          {/* Cross Platform Device Showcase */}
          <DeviceShowcase />

          {/* Embedded Solutions Catalog */}
          <Solutions />

          {/* Interactive Project Scope Estimator */}
          <ProjectEstimator />

        </div>
      </main>

      <Footer />
      <M87Chatbot />
    </div>
  );
}
