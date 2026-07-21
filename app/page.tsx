'use client';

import { ArrowRight, Sparkles, ShieldCheck, Play, Layers, MessageSquare, Anchor, Building } from 'lucide-react';
import { motion } from 'motion/react';
import Header from '@/components/Header';
import M87BlackHoleCanvas from '@/components/M87BlackHoleCanvas';
import AboutM87 from '@/components/AboutM87';
import Solutions from '@/components/Solutions';
import FloodSenseShowcase from '@/components/FloodSenseShowcase';
import IndustriesGlobe from '@/components/IndustriesGlobe';
import InnovationLab from '@/components/InnovationLab';
import ProjectsTimeline from '@/components/ProjectsTimeline';
import ExecutiveDashboard from '@/components/ExecutiveDashboard';
import TechnologiesOrbit from '@/components/TechnologiesOrbit';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import M87Chatbot from '@/components/M87Chatbot';

// Premium Partners metadata
const PARTNERS = [
  'Abu Dhabi Digital Authority',
  'Lagos Metropolitan Agency',
  'Federal Defense Systems',
  'Global Telemetry Networks',
  'West African Trade Council',
  'Sovereign Cloud Operations',
  'Maritime Freight Alliance'
];

// High-integrity Testimonials
const TESTIMONIALS = [
  {
    quote: "M87's FloodSense gave our disaster response teams 45 minutes of precise, predictive lead time during the record surges. It is an indispensable sovereign utility.",
    author: "Engr. Olufemi Martins",
    role: "Director of Urban Resilience",
    agency: "Lagos State Infrastructure Command",
    icon: Building
  },
  {
    quote: "The Digital Twin platform combined with edge computer vision transformed our vessel berth clearance. A masterclass in high-availability cyber-physical engineering.",
    author: "Al-Mansoori J.A.",
    role: "Director of Maritime Operations",
    agency: "Abu Dhabi Port Authority",
    icon: Anchor
  },
  {
    quote: "Absolute reliability, complete data sovereignty, and robust multi-sensor correlation. M87 is the high-integrity partner national networks need.",
    author: "Col. S. Tukur (Rtd)",
    role: "Technical Advisor",
    agency: "National Security & Threat Command",
    icon: ShieldCheck
  }
];

export default function Home() {
  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-space-black text-cosmic-white overflow-hidden" id="home">
      
      {/* Floating navigation */}
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        
        {/* Animated Accretion Black Hole Background */}
        <M87BlackHoleCanvas />

        {/* Ambient Darkened bottom fading to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-space-black to-transparent pointer-events-none z-10" />

        {/* Hero Overlay Content */}
        <div className="relative z-20 text-center max-w-5xl space-y-8 select-none pointer-events-none">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-energy/15 border border-orange-energy/30 text-orange-energy text-xs font-mono tracking-widest uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" /> Africa&apos;s Advanced Enterprise Software Hub
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-8xl font-display font-medium tracking-tight text-cosmic-white leading-[1.05]"
          >
            Building Intelligence <br />
            <motion.span 
              initial={{ filter: "blur(8px)", opacity: 0 }}
              animate={{ filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="text-orange-energy font-bold relative drop-shadow-[0_0_30px_rgba(255,122,26,0.25)]"
            >
              Beyond Tomorrow
            </motion.span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="text-cosmic-white/65 max-w-3xl mx-auto font-sans text-sm md:text-lg tracking-wide leading-relaxed"
          >
            Artificial Intelligence • Smart Cities • IoT • Computer Vision • Geospatial Intelligence • Digital Infrastructure
          </motion.p>

          {/* Call to action buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.0, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4 pointer-events-auto"
          >
            <button 
              onClick={() => handleScrollTo('#solutions')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-orange-energy text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all cursor-pointer shadow-lg shadow-orange-energy/20 flex items-center justify-center gap-2"
            >
              Explore Our Solutions <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => handleScrollTo('#contact')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold uppercase tracking-wider hover:border-orange-energy/40 hover:bg-orange-energy/10 hover:text-orange-energy transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              Request Executive Presentation
            </button>
          </motion.div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none select-none opacity-50 animate-bounce">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cosmic-white/40">SCROLL DOWN</span>
          <div className="w-5 h-8 rounded-full border border-cosmic-white/30 flex justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-orange-energy animate-scroll-dot" />
          </div>
        </div>

      </section>

      {/* Sovereign Partners moving row (Apple/SpaceX sleek typography ticker) */}
      <section className="py-12 bg-[#111111]/40 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-6">
            <span className="text-[10px] font-mono text-cosmic-white/40 tracking-widest uppercase">
              ACTIVE STATE-LEVEL INTEGRATIONS &amp; RESEARCH PARTNERS
            </span>
          </div>
          
          {/* Scrolling flexible container */}
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-55 saturate-50 select-none">
            {PARTNERS.map((p, idx) => (
              <div key={idx} className="font-display text-sm font-bold tracking-wider text-cosmic-white hover:text-orange-energy hover:opacity-100 transition-all font-mono whitespace-nowrap">
                {`// ${p}`}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core manifesto and stats */}
      <AboutM87 />

      {/* Core floating solutions grid */}
      <Solutions />

      {/* FloodSense smart city interactive simulator */}
      <FloodSenseShowcase />

      {/* Industries dynamic SVG dot projection hub map */}
      <IndustriesGlobe />

      {/* Classified research lab atmosphere */}
      <InnovationLab />

      {/* Real engagement outcomes timeline */}
      <ProjectsTimeline />

      {/* Curved Monitor Executive HUD previews */}
      <ExecutiveDashboard />

      {/* Orbital tech ring system */}
      <TechnologiesOrbit />

      {/* Testimonials recommendation section */}
      <section id="testimonials" className="py-24 relative overflow-hidden bg-[#111111]/15 border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-mono mb-4 tracking-wider uppercase">
              <MessageSquare className="w-3.5 h-3.5" /> REPUTATION
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white mb-4">
              Validated by Authority
            </h2>
            <p className="text-cosmic-white/60 max-w-2xl mx-auto font-sans text-base">
              Listen to the feedback from state disaster response commissioners, sovereign maritime planners, and infrastructure directors.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test, idx) => {
              const Icon = test.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.21, 1.02, 0.43, 1.01] }}
                  className="p-8 rounded-2xl glass-premium border border-white/5 flex flex-col justify-between h-full hover:border-orange-energy/30 hover:bg-[#111111]/75 transition-all duration-300 relative group"
                >
                  <div className="absolute top-4 right-4 text-orange-energy/10 group-hover:text-orange-energy/30 select-none">
                    &ldquo;
                  </div>

                  <blockquote className="text-sm md:text-base text-cosmic-white/80 italic leading-relaxed font-sans mb-8">
                    &ldquo;{test.quote}&rdquo;
                  </blockquote>

                  <div className="flex gap-4 items-center border-t border-white/5 pt-6 mt-auto">
                    <div className="p-2.5 rounded bg-white/5 text-orange-energy border border-white/5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-cosmic-white font-display">{test.author}</h4>
                      <p className="text-[11px] font-mono text-cosmic-white/40">{test.role}</p>
                      <p className="text-[10px] font-mono text-orange-energy font-bold uppercase tracking-wider">{test.agency}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Bookings, Node Switchers and prospectus download */}
      <ContactSection />

      {/* Massive branding accent accretion ring footer */}
      <Footer />

      {/* Sovereign AI Floating Chatbot */}
      <M87Chatbot />

    </div>
  );
}
