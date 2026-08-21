'use client';

import { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Anchor, 
  Building, 
  Bot, 
  Globe, 
  Smartphone, 
  Cpu, 
  Zap, 
  Activity, 
  TrendingUp, 
  CheckCircle2, 
  Server,
  Calculator,
  Terminal
} from 'lucide-react';
import { motion } from 'motion/react';
import Header from '@/components/Header';
import M87BlackHoleCanvas from '@/components/M87BlackHoleCanvas';
import ServicesMatrix from '@/components/ServicesMatrix';
import AIArchitectureStudio from '@/components/AIArchitectureStudio';
import DeviceShowcase from '@/components/DeviceShowcase';
import Solutions from '@/components/Solutions';
import ProjectEstimator from '@/components/ProjectEstimator';
import AboutM87 from '@/components/AboutM87';
import TeamSection from '@/components/TeamSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import M87Chatbot from '@/components/M87Chatbot';
import SplashScreen from '@/components/SplashScreen';
import GitHubProjects from '@/components/GitHubProjects';


// Verified Case Studies
const CASE_STUDIES = [
  {
    title: 'FloodSense™ Urban Early Warning',
    client: 'Lagos Infrastructure Command',
    metrics: '45 Min Warning • 99.4% Accuracy',
    description: 'Engineered a real-time IoT hydrological radar mesh connected to autonomous early alert dispatchers protecting 15M+ citizens.',
    tags: ['IoT Mesh', 'Predictive AI', 'Mobile Alerts'],
    icon: Building
  },
  {
    title: 'Autonomous Port & Vessel Map',
    client: 'Abu Dhabi Maritime Hub',
    metrics: '60 FPS • 3D Spatial Digital Twin',
    description: 'Designed an interactive 3D WebGL port twin and computer vision cameras that streamlined vessel clearance times by 40%.',
    tags: ['Next.js 15', 'Three.js 3D', 'Computer Vision'],
    icon: Anchor
  },
  {
    title: 'Air-Gapped Sovereign AI Assistant',
    client: 'National Security Command',
    metrics: '100% Zero-Egress • Sub-80ms',
    description: 'Custom fine-tuned generative AI knowledge retrieval cluster operating entirely on on-premise bare metal GPU infrastructure.',
    tags: ['Air-Gapped LLM', 'Vector RAG', 'Encrypted Enclave'],
    icon: ShieldCheck
  }
];

export default function Home() {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem('m87_splash_seen');
    if (!seen) {
      setShowSplash(true);
    }
  }, []);

  const handleSplashComplete = () => {
    sessionStorage.setItem('m87_splash_seen', '1');
    setShowSplash(false);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <div className="relative min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white overflow-hidden transition-colors duration-700" id="home">
      
        {/* High-tech ambient grid backdrop */}
        <div className="fixed inset-0 tech-grid-bg pointer-events-none z-0 opacity-60" />

        {/* Floating navigation */}
        <Header />

        {/* Hero Section */}
        <section className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 pt-24 pb-16 overflow-hidden">
          
          {/* Animated Accretion Black Hole Background */}
          <M87BlackHoleCanvas />

          {/* Ambient Darkened bottom fading to next section */}
          <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-space-black to-transparent pointer-events-none z-10" />

          {/* Hero Overlay Content */}
          <div className="relative z-20 text-center max-w-5xl space-y-8 select-none">
            
            {/* Top Pill */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-energy/15 border border-orange-energy/30 text-orange-energy text-xs font-mono tracking-widest uppercase shadow-md shadow-orange-energy/10 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5" /> High-Tech Engineering • AI Apps • Web SaaS • Mobile Ecosystems
            </motion.div>

            {/* Massive Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-8xl font-display font-medium tracking-tight text-cosmic-white leading-[1.06]"
            >
              Building Intelligence <br />
              <motion.span 
                initial={{ filter: "blur(8px)", opacity: 0 }}
                animate={{ filter: "blur(0px)", opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.6 }}
                className="text-orange-energy font-bold relative drop-shadow-[0_0_35px_rgba(255,122,26,0.3)]"
              >
                Beyond Tomorrow
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="text-cosmic-white/75 max-w-3xl mx-auto font-sans text-base md:text-xl tracking-wide leading-relaxed"
            >
              We engineer custom <span className="text-cosmic-white font-semibold">Autonomous AI Applications</span>, high-velocity <span className="text-cosmic-white font-semibold">Next.js 15 Web Platforms</span>, 120fps native <span className="text-cosmic-white font-semibold">Mobile Apps (iOS &amp; Android)</span>, and resilient <span className="text-cosmic-white font-semibold">IoT Smart City Systems</span>.
            </motion.p>

            {/* Call to action buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 1.0, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4"
            >
              <a 
                href="#architecture-studio"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all cursor-pointer shadow-xl shadow-orange-energy/25 flex items-center justify-center gap-2 hover:scale-105"
              >
                Test Architecture Lab <Terminal className="w-4 h-4" />
              </a>

              <a 
                href="#estimator"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-cosmic-white text-xs font-mono font-bold uppercase tracking-wider hover:border-orange-energy/50 hover:bg-orange-energy/10 hover:text-orange-energy transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
              >
                Project Scope Estimator <Calculator className="w-4 h-4" />
              </a>

              <a 
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border border-slate-300 dark:border-white/20 text-cosmic-white/80 text-xs font-mono font-bold uppercase tracking-wider hover:border-orange-energy hover:text-orange-energy transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                Client Briefing <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none select-none opacity-60 animate-bounce">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cosmic-white/60">EXPLORE CAPABILITIES</span>
            <div className="w-5 h-8 rounded-full border border-slate-300 dark:border-cosmic-white/30 flex justify-center p-1">
              <div className="w-1 h-2 rounded-full bg-orange-energy animate-scroll-dot" />
            </div>
          </div>

        </section>



        {/* 1. Core 4 Technological Pillars */}
        <ServicesMatrix />

        {/* 2. Interactive AI & App Architecture Studio */}
        <AIArchitectureStudio />

        {/* 3. Cross-Platform Multi-Device Showcase */}
        <DeviceShowcase />

        {/* 4. Proven Case Studies & High-Integrity Systems */}
        <section className="py-24 relative overflow-hidden bg-slate-50 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
          <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
            
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-widest uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                Proven Engineering Impact
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
                Mission-Critical Deployments
              </h2>
              <p className="text-sm md:text-base text-cosmic-white/70">
                Discover how M87 architectures protect cities, optimize maritime trade, and power secure sovereign intelligence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {CASE_STUDIES.map((cs, i) => {
                const Icon = cs.icon;
                return (
                  <div 
                    key={i} 
                    className="p-8 rounded-3xl bg-white/80 dark:bg-space-black/60 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg flex flex-col justify-between space-y-6 hover:border-orange-energy/40 transition-all group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="p-3 rounded-2xl bg-orange-energy/10 text-orange-energy border border-orange-energy/20 group-hover:bg-orange-energy group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono text-emerald-500 font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                          {cs.metrics}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-orange-energy uppercase tracking-wider font-bold">
                          {cs.client}
                        </span>
                        <h3 className="text-xl font-bold font-display text-cosmic-white group-hover:text-orange-energy transition-colors">
                          {cs.title}
                        </h3>
                      </div>

                      <p className="text-xs text-cosmic-white/75 font-sans leading-relaxed">
                        {cs.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex flex-wrap gap-1.5">
                      {cs.tags.map((t, idx) => (
                        <span key={idx} className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-slate-200/60 dark:bg-white/5 text-cosmic-white/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* 5. Open Source GitHub Projects */}
        <GitHubProjects />

        {/* 6. Complete Systems & Solutions Catalog */}
        <Solutions />

        {/* 6. Interactive Scope & Cost Estimator */}
        <ProjectEstimator />

        {/* 7. Manifesto & Statistics */}
        <AboutM87 />

        {/* 8. Leadership & Engineering Team */}
        <TeamSection />

        {/* 9. Contact & Briefing Booking */}
        <ContactSection />

        {/* Footer & Chatbot */}
        <Footer />
        <M87Chatbot />

      </div>
    </>
  );
}
