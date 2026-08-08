'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactSection from '@/components/ContactSection';
import M87Chatbot from '@/components/M87Chatbot';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Building2, Mail, Phone, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex flex-col selection:bg-orange-energy selection:text-white dark:selection:text-space-black transition-colors duration-500">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-orange-energy/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-orange-energy text-xs font-mono tracking-widest uppercase shadow-sm">
              <Building2 className="w-3.5 h-3.5" />
              Direct Executive Channel
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight leading-tight">
              Contact <span className="text-orange-energy">M87 Taskforce</span>
            </h1>

            <p className="text-cosmic-white/70 text-base md:text-lg font-sans leading-relaxed">
              Schedule a presentation briefing, request system credentials, or consult with our sovereign infrastructure engineers.
            </p>
          </div>

          {/* Interactive Contact Section Component */}
          <ContactSection />

        </div>
      </main>

      <Footer />
      <M87Chatbot />
      <FloatingWhatsApp />
    </div>
  );
}
