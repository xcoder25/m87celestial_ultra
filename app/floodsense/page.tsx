'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloodSenseShowcase from '@/components/FloodSenseShowcase';
import M87Chatbot from '@/components/M87Chatbot';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { CloudRain, ShieldCheck, Waves, MapPin, Cpu, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export default function FloodSensePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex flex-col selection:bg-orange-energy selection:text-white dark:selection:text-space-black transition-colors duration-500">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Glowing background radial blur */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-electric-blue/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-orange-energy text-xs font-mono tracking-widest uppercase shadow-sm">
              <CloudRain className="w-3.5 h-3.5" />
              Sovereign Hydro-Meteorological Intelligence
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight leading-tight">
              FloodSense™ <span className="text-orange-energy">Predictive AI</span> Platform
            </h1>

            <p className="text-cosmic-white/70 text-base md:text-lg font-sans leading-relaxed">
              Combining ultrasonic telemetry sensors, satellite synthetic-aperture radar, and deep neural physics models to eliminate flash flood disaster losses across urban basins.
            </p>
          </div>

          {/* Core Interactive Showcase */}
          <FloodSenseShowcase />

          {/* Technical Architecture Breakdown */}
          <div className="space-y-8 pt-8 border-t border-slate-200 dark:border-white/10">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-center">
              System Architecture &amp; Telemetry Pipeline
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-4 shadow-sm">
                <div className="p-3 bg-orange-energy/10 text-orange-energy rounded-xl w-fit">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display">1. Ultrasonic Sensor Nodes</h3>
                <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">
                  Solar-powered IoT nodes mounted under municipal bridges and drainage canals continuously poll water surface distance at 100Hz with sub-millimeter precision.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-4 shadow-sm">
                <div className="p-3 bg-electric-blue/10 text-electric-blue rounded-xl w-fit">
                  <Waves className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display">2. Physics Neural Network</h3>
                <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">
                  Our neural engine combines rainfall telemetry with high-resolution digital elevation models to predict water volume accumulation up to 45 minutes prior to surface overflow.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-4 shadow-sm">
                <div className="p-3 bg-green-500/10 text-green-500 rounded-xl w-fit">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display">3. Automated Gate Dispatch</h3>
                <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">
                  Automatically commands SCADA sluice gates, retention pumps, and traffic alert barriers before flood surges reach high-density residential corridors.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="text-center p-12 rounded-3xl bg-slate-100 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 space-y-6">
            <h3 className="text-2xl md:text-4xl font-display font-bold">
              Protect Your City From Climate &amp; Surge Hazards
            </h3>
            <p className="text-sm text-cosmic-white/70 max-w-xl mx-auto font-sans">
              Schedule a technical briefing with our hydrological telemetry specialists to evaluate your city&apos;s flood vulnerability index.
            </p>
            <a 
              href="/contact" 
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono uppercase font-bold tracking-widest hover:bg-orange-energy/90 transition-all shadow-lg"
            >
              Request FloodSense™ Audit <ArrowRight className="w-4 h-4" />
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
