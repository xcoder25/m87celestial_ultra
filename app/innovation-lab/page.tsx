'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import InnovationLab from '@/components/InnovationLab';
import M87Chatbot from '@/components/M87Chatbot';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Lock, Cpu, Compass, Layers, Activity, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

export default function InnovationLabPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex flex-col selection:bg-orange-energy selection:text-white dark:selection:text-space-black transition-colors duration-500">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[300px] bg-red-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-mono tracking-widest uppercase shadow-sm">
              <Lock className="w-3.5 h-3.5" />
              Sovereign R&amp;D Taskforce
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight leading-tight">
              M87 Autonomous <span className="text-orange-energy">Innovation</span> Lab
            </h1>

            <p className="text-cosmic-white/70 text-base md:text-lg font-sans leading-relaxed">
              Exploring the outer frontiers of physical edge computing, synthetic aperture radar algorithms, and autonomous robotics for critical national infrastructure.
            </p>
          </div>

          {/* Core Innovation Lab Component */}
          <InnovationLab />

          {/* Research Focus Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-200 dark:border-white/10">
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3 shadow-sm">
              <div className="p-3 bg-orange-energy/10 text-orange-energy rounded-xl w-fit">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-display">Edge Tensor Chips</h3>
              <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">
                Custom low-power AI accelerators running neural models on autonomous patrol drones without needing satellite up-links.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3 shadow-sm">
              <div className="p-3 bg-electric-blue/10 text-electric-blue rounded-xl w-fit">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-display">Synthetic Radar SAR</h3>
              <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">
                High-frequency satellite radar interpolation detecting sub-millimeter ground displacement and slope movement.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3 shadow-sm">
              <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl w-fit">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-display">Confidential LLM Nodes</h3>
              <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">
                Private fine-tuned language models executing strictly within air-gapped sovereign military datacenters.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3 shadow-sm">
              <div className="p-3 bg-green-500/10 text-green-500 rounded-xl w-fit">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-display">Hydraulic Solvers</h3>
              <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">
                Real-time Navier-Stokes 3D liquid simulation for predictive dam surge forecasting and coastal defense planning.
              </p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
      <M87Chatbot />
      <FloatingWhatsApp />
    </div>
  );
}
