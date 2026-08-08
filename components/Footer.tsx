'use client';

import { ArrowUp, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100/80 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 pt-24 pb-12 relative overflow-hidden transition-colors">
      
      {/* Intense Orange Accretion Disk Glow at bottom center */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-orange-energy/10 rounded-t-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Core Branding Section */}
        <div className="flex flex-col items-center text-center mb-16">
          
          {/* M87 Black Hole Logo graphic */}
          <div className="relative w-44 h-44 rounded-full overflow-hidden border border-slate-300 dark:border-white/10 mb-8 shadow-2xl group">
            <img 
              src="/m87light.jpg" 
              alt="M87 Intelligence Dark Mode Logo" 
              className="w-full h-full object-cover hidden dark:block group-hover:scale-105 transition-transform duration-700" 
            />
            <img 
              src="/m87deep.jpg" 
              alt="M87 Intelligence Light Mode Logo" 
              className="w-full h-full object-cover block dark:hidden group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 rounded-full border border-orange-energy/20 pointer-events-none" />
          </div>

          {/* Tagline */}
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white max-w-3xl leading-tight mb-6">
            SEE <span className="text-orange-energy">FARTHER</span>. THINK <span className="text-orange-energy">DEEPER</span>. BUILD <span className="text-orange-energy">INTELLIGENCE</span>.
          </h2>
          
          <p className="text-cosmic-white/60 max-w-xl text-sm leading-relaxed font-sans">
            M87 Intelligence represents a paradigm shift in autonomous decision systems. We partner with national entities, forward-looking cities, and defense frameworks to orchestrate the infrastructure of tomorrow.
          </p>

        </div>

        {/* Directory Matrix (Minimalist footer columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-slate-200/80 dark:border-white/5 pt-12 mb-16 font-sans">
          
          {/* Col 1: Headquarters */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase">OPERATIONAL HEADQUARTERS</h4>
            <div className="text-xs text-cosmic-white/70 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cosmic-white/40 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-cosmic-white">West Africa Sovereign Node</p>
                  <p>Adetokunbo Ademola St, Victoria Island, Lagos, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cosmic-white/40 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-cosmic-white">Gulf &amp; Energy Node</p>
                  <p>AI Maryah Island, Abu Dhabi, United Arab Emirates</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase">SYSTEM SOLUTIONS</h4>
            <ul className="text-xs text-cosmic-white/70 space-y-2">
              <li><a href="/floodsense" className="hover:text-orange-energy transition-colors">FloodSense™ Storm forecasting</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">SafeCity™ Computer Vision</a></li>
              <li><a href="/dashboard" className="hover:text-orange-energy transition-colors">CityVision™ Central OS</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Digital Twin™ 3D Mapping</a></li>
              <li><a href="/solutions" className="hover:text-orange-energy transition-colors">Environmental Intelligence</a></li>
            </ul>
          </div>

          {/* Col 3: Research & Lab */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase">INNOVATION HUB</h4>
            <ul className="text-xs text-cosmic-white/70 space-y-2">
              <li><a href="/innovation-lab" className="hover:text-orange-energy transition-colors">Geospatial Satellite Modeling</a></li>
              <li><a href="/innovation-lab" className="hover:text-orange-energy transition-colors">Autonomous Patrol Drones</a></li>
              <li><a href="/innovation-lab" className="hover:text-orange-energy transition-colors">Industrial Robotics Systems</a></li>
              <li><a href="/innovation-lab" className="hover:text-orange-energy transition-colors">Predictive Threat Intelligence</a></li>
              <li><a href="/innovation-lab" className="hover:text-orange-energy transition-colors">Enterprise LLM Tuning</a></li>
              <li><a href="/education" className="text-orange-energy hover:text-orange-energy/80 font-bold transition-colors">AI &amp; Robotics Education</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Secure Channels */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-orange-energy tracking-widest uppercase">SECURE CHANNELS</h4>
            <div className="text-xs text-cosmic-white/70 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cosmic-white/40" />
                <a href="mailto:m87celestial@gmail.com" className="hover:text-orange-energy transition-colors">m87celestial@gmail.com</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cosmic-white/40" />
                <a href="https://wa.me/2347066538818" target="_blank" rel="noopener noreferrer" className="hover:text-orange-energy transition-colors">+234 706 653 8818 (WhatsApp)</a>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded bg-slate-900/5 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/5 text-[10px] text-orange-energy font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                Pgp Public Key Fingerprint Active
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200/80 dark:border-white/5 pt-8 font-mono text-[10px] text-cosmic-white/50 gap-4">
          <div>
            © {new Date().getFullYear()} M87 Intelligence. All rights reserved. Sovereign Infrastructure Platform.
          </div>
          <div className="flex items-center gap-6">
            <a href="/about" className="hover:text-cosmic-white transition-colors">Security Rules</a>
            <a href="/about" className="hover:text-cosmic-white transition-colors">Data Sovereignty Charter</a>
            <button 
              onClick={handleScrollTop}
              className="p-1.5 rounded bg-slate-200 dark:bg-white/5 hover:bg-orange-energy hover:text-white dark:hover:text-space-black text-cosmic-white transition-all cursor-pointer flex items-center gap-1"
            >
              UP <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
