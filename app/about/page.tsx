'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutM87 from '@/components/AboutM87';
import TeamSection from '@/components/TeamSection';
import M87Chatbot from '@/components/M87Chatbot';
import { ShieldCheck, MapPin, Globe, Award, ArrowRight, Building, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  const globalNodes = [
    { name: 'West Africa Sovereign Node', location: 'Victoria Island, Lagos, Nigeria', type: 'Primary Regional Hub' },
    { name: 'Gulf & Energy Node', location: 'Al Maryah Island, Abu Dhabi, UAE', type: 'Strategic Energy & Defense Hub' },
    { name: 'Satellite Uplink Array', location: 'Polar Orbit constellation via Sentinel-1 API', type: 'Geospatial Radar Mesh' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex flex-col selection:bg-orange-energy selection:text-white dark:selection:text-space-black transition-colors duration-500">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/3 right-1/2 translate-x-1/2 w-[700px] h-[350px] bg-orange-energy/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-orange-energy text-xs font-mono tracking-widest uppercase shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              Sovereign Mission &amp; Governance
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight leading-tight">
              About <span className="text-orange-energy">M87 Intelligence</span>
            </h1>

            <p className="text-cosmic-white/70 text-base md:text-lg font-sans leading-relaxed">
              Named after the supermassive black hole at the center of galaxy Messier 87, we represent extreme computational gravitational pull—synthesizing raw planetary sensor data into predictive sovereign action.
            </p>
          </div>

          {/* Manifesto & Core Stats */}
          <AboutM87 />

          {/* Team Leadership */}
          <TeamSection />

          {/* Operational Headquarters Matrix */}
          <div className="space-y-8 pt-8 border-t border-slate-200 dark:border-white/10">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-center">
              Global Node Locations &amp; Regional Command
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {globalNodes.map((node, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-mono text-orange-energy uppercase">
                    <MapPin className="w-4 h-4" /> {node.type}
                  </div>
                  <h3 className="text-xl font-bold font-display">{node.name}</h3>
                  <p className="text-xs text-cosmic-white/70 font-sans">{node.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Box */}
          <div className="p-8 md:p-12 rounded-3xl bg-slate-100 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 text-center space-y-6">
            <h3 className="text-2xl md:text-4xl font-display font-bold">
              Partner With M87 Intelligence
            </h3>
            <p className="text-sm text-cosmic-white/70 max-w-xl mx-auto font-sans">
              Deploy sovereign telemetry nodes in your municipality or nation.
            </p>
            <a 
              href="/contact" 
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono uppercase font-bold tracking-widest hover:bg-orange-energy/90 transition-all shadow-lg"
            >
              Contact Sovereign Taskforce <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </main>

      <Footer />
      <M87Chatbot />
    </div>
  );
}
