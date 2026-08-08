'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ExecutiveDashboard from '@/components/ExecutiveDashboard';
import M87Chatbot from '@/components/M87Chatbot';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Tv, Activity, ShieldCheck, Database, Server, RefreshCw, Lock } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex flex-col selection:bg-orange-energy selection:text-white dark:selection:text-space-black transition-colors duration-500">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-orange-energy/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-orange-energy text-xs font-mono tracking-widest uppercase shadow-sm">
              <Tv className="w-3.5 h-3.5" />
              Sovereign Command &amp; Telemetry OS
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight leading-tight">
              Executive <span className="text-orange-energy">Sovereign</span> Dashboard
            </h1>

            <p className="text-cosmic-white/70 text-base md:text-lg font-sans leading-relaxed">
              Unified command interface providing real-time telemetry analytics, sensor grid health monitoring, and remote dispatch operations.
            </p>
          </div>

          {/* Interactive Executive Dashboard Component */}
          <ExecutiveDashboard />

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-orange-energy uppercase">
                <Database className="w-4 h-4" /> Real-time Node Sync
              </div>
              <h3 className="text-xl font-bold font-display">Zero Latency Buffer</h3>
              <p className="text-xs text-cosmic-white/70">
                Stream ingestion pipeline processing over 150,000 telemetry events per second without dropping packets.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-electric-blue uppercase">
                <ShieldCheck className="w-4 h-4" /> Failover System
              </div>
              <h3 className="text-xl font-bold font-display">Triple Node Redundancy</h3>
              <p className="text-xs text-cosmic-white/70">
                Automatic hot-standby cloud sync ensures zero downtime even during physical network cut incidents.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-green-500 uppercase">
                <Lock className="w-4 h-4" /> Military Grade Encryption
              </div>
              <h3 className="text-xl font-bold font-display">AES-256 Quantum Proof</h3>
              <p className="text-xs text-cosmic-white/70">
                End-to-end encrypted radio mesh protocol keeping municipal sensor telemetry safe from adversary spoofing.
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
