'use client';

import { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  CheckCircle, 
  Cpu, 
  TrendingUp, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface Project {
  year: string;
  title: string;
  client: string;
  location: string;
  tagline: string;
  stats: { label: string; value: string }[];
  impact: string;
  technologies: string[];
  results: string;
  imageUrl: string;
}

const PROJECTS: Project[] = [
  {
    year: '2024',
    title: 'Lekki Peninsula FloodSense™ Deployment',
    client: 'Lagos State Government',
    location: 'Lagos, Nigeria',
    tagline: 'Predictive urban drainage automation protecting 3.5 million residents.',
    stats: [
      { label: 'Warning Lead Time', value: '45 Minutes' },
      { label: 'Sensors Deployed', value: '2,400 Nodes' },
      { label: 'Damage Reductions', value: '74% Average' }
    ],
    impact: 'Protected low-lying coastal arterial roadways during the 2024 heavy monsoon, allowing municipal emergency services to route bypasses 35 minutes before major water pooling occurred.',
    technologies: ['LoRaWAN Flow Meters', 'PyTorch GeoSpatial Networks', 'Cellular Broadcast API', 'Sovereign Cloud Node'],
    results: 'Zero human casualties in zones with active sensor meshes and over 1,200 emergency alerts successfully dispatched to local residents.',
    imageUrl: 'https://images.unsplash.com/photo-1547841243-eacb14453cd9?auto=format&fit=crop&q=80&w=600', // Cityscape backdrop placeholder
  },
  {
    year: '2025',
    title: 'Apapa Port Autonomous Berthing Core',
    client: 'National Ports & Maritime Authority',
    location: 'Apapa Harbor, Nigeria',
    tagline: 'Computer vision platform automating container flow and vessel berth timing.',
    stats: [
      { label: 'Turnaround Time', value: '-32% Faster' },
      { label: 'Active Cameras', value: '840 Edge Streams' },
      { label: 'Daily Cargo Volume', value: '18,500 TEU' }
    ],
    impact: 'Orchestrated the continuous alignment of heavy gantry crane dispatching based on automated visual tracking of approaching container ships, completely removing 12 hours of manual clearance delays.',
    technologies: ['YOLOv10 Edge Vision', '5G Network Slices', 'Navier-Stokes Port Simulation', 'Digital Twin Engine'],
    results: 'Apapa Port successfully handled the highest container volume in its history with a 45% reduction in terrestrial harbor truck congestion.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600', // Port crane backdrop placeholder
  },
  {
    year: '2026',
    title: 'Sovereign Grid Telemetry Phase II',
    client: 'Federal Energy & Grid Corporation',
    location: 'Abuja Capital Territory, Nigeria',
    tagline: 'Real-time thermal monitoring of national high-voltage transmission lines.',
    stats: [
      { label: 'Active Transformers', value: '12,500 Monitored' },
      { label: 'Outage Prediction', value: '99.4% Precision' },
      { label: 'System Uptime', value: '99.98%' }
    ],
    impact: 'Prevented three major cascade grid failures by automatically isolating thermal overloads across primary capital sub-stations, re-routing power through secondary pathways within 400 milliseconds.',
    technologies: ['Rust RTOS Edge Microcontrollers', 'Bayesian Outage Predictors', 'Cellular IoT (NB-IoT)', 'Secure Enterprise Dashboard'],
    results: 'Abuja Metropolitan Grid recorded its most stable electrical flow in 20 years, saving local industries an estimated 14% in backup generator diesel costs.',
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=600', // Power lines backdrop placeholder
  }
];

export default function ProjectsTimeline() {
  const [expandedProj, setExpandedProj] = useState<string>('2024');

  const toggleExpand = (year: string) => {
    if (expandedProj === year) {
      // Keep at least one expanded to avoid layout collapse
      return;
    }
    setExpandedProj(year);
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white dark:bg-[#0a0a14] border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Light highlights */}
      <div className="absolute bottom-1/4 left-10 w-[400px] h-[400px] bg-orange-energy/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
              <Calendar className="w-3.5 h-3.5" /> PROVEN OUTCOMES
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
              Sovereign Engagements
            </h2>
          </div>
          <p className="text-cosmic-white/50 max-w-md font-sans text-sm md:text-base">
            Review the exact impact matrices, deployed tech stacks, and economic results of M87&apos;s real-world government-grade integrations.
          </p>
        </div>

        {/* Timeline Matrix */}
        <div className="space-y-6">
          {PROJECTS.map((proj) => {
            const isExpanded = expandedProj === proj.year;
            return (
              <div 
                key={proj.year}
                className={`rounded-2xl border transition-all duration-500 overflow-hidden ${
                  isExpanded 
                    ? 'bg-white dark:bg-[#111111]/80 border-orange-energy/40 shadow-[0_15px_40px_rgba(255,122,26,0.10)] dark:shadow-[0_15px_40px_rgba(255,122,26,0.08)]' 
                    : 'bg-slate-50 dark:bg-[#111111]/30 border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15'
                }`}
              >
                {/* Header Row (Always Visible) */}
                <div 
                  onClick={() => toggleExpand(proj.year)}
                  className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 cursor-pointer select-none"
                >
                  
                  {/* Left Column: Year and Title */}
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className={`text-2xl md:text-3xl font-display font-bold tracking-tight px-3.5 py-1.5 rounded-xl border font-mono transition-all duration-500 ${
                      isExpanded 
                        ? 'bg-orange-energy text-white dark:text-space-black border-orange-energy shadow-lg shadow-orange-energy/25' 
                        : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-cosmic-white border-slate-200 dark:border-white/10'
                    }`}>
                      {proj.year}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-orange-energy uppercase tracking-wider mb-1">
                        <MapPin className="w-3.5 h-3.5" /> {proj.location} • {proj.client}
                      </div>
                      <h3 className="text-xl md:text-2xl font-display font-bold text-cosmic-white">
                        {proj.title}
                      </h3>
                      <p className="text-xs md:text-sm text-cosmic-white/60 font-sans mt-1">
                        {proj.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Toggle Button */}
                  <div className="flex items-center gap-4 self-end md:self-auto font-mono text-xs">
                    <div className="hidden md:flex gap-6 text-right">
                      {proj.stats.slice(0, 2).map((st, i) => (
                        <div key={i} className="border-r border-slate-200 dark:border-white/10 pr-6 last:border-none">
                          <div className="text-[10px] text-slate-400 dark:text-cosmic-white/40 uppercase tracking-widest">{st.label}</div>
                          <div className="text-sm font-bold text-cosmic-white">{st.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-cosmic-white/80">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                </div>

                {/* Expandable Details Area */}
                {isExpanded && (
                  <div className="border-t border-slate-200/80 dark:border-white/5 p-6 md:p-8 bg-slate-50/80 dark:bg-black/40 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-[fadeIn_0.5s_ease-out]">
                    
                    {/* Left Column: Metrics & Story (8 cols) */}
                    <div className="lg:col-span-8 space-y-6">
                      
                      {/* Metric blocks mobile viewport support */}
                      <div className="grid grid-cols-3 gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
                        {proj.stats.map((st, idx) => (
                          <div key={idx} className="p-4 rounded-xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm">
                            <span className="text-[10px] font-mono tracking-widest text-slate-400 dark:text-cosmic-white/40 uppercase block mb-1">
                              {st.label}
                            </span>
                            <span className="text-sm md:text-lg font-bold text-orange-energy">
                              {st.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Detail text */}
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <h4 className="text-xs font-mono text-slate-400 dark:text-cosmic-white/40 tracking-wider uppercase">
                            Operational Impact
                          </h4>
                          <p className="text-sm text-slate-700 dark:text-cosmic-white/80 leading-relaxed font-sans">
                            {proj.impact}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-xs font-mono text-slate-400 dark:text-cosmic-white/40 tracking-wider uppercase">
                            Primary Technologies Deployed
                          </h4>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {proj.technologies.map((t, idx) => (
                              <span key={idx} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-[11px] font-mono text-slate-600 dark:text-cosmic-white/70">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2 pt-2">
                          <h4 className="text-xs font-mono text-slate-400 dark:text-cosmic-white/40 tracking-wider uppercase flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4 text-green-500 dark:text-green-400" /> Hard Achievements
                          </h4>
                          <p className="text-sm text-slate-700 dark:text-cosmic-white/80 leading-relaxed font-sans">
                            {proj.results}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Visual illustration mockup (4 cols) */}
                    <div className="lg:col-span-4 relative h-[240px] rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl">
                      {/* Using high contrast overlay instead of plain unoptimized image directly to give a tech mockup feel */}
                      <div className="absolute inset-0 bg-[#050505]/40 mix-blend-color" />
                      <div className="absolute inset-0 bg-gradient-to-t from-space-black via-transparent to-transparent z-10" />
                      
                      {/* Grid overlays */}
                      <div className="absolute inset-0 bg-[radial-gradient(#FF7A1A_1px,transparent_1px)] [background-size:12px_12px] opacity-15 z-20 pointer-events-none" />
                      
                      {/* Display tag */}
                      <div className="absolute top-3 left-3 z-30 px-2 py-0.5 rounded bg-black/80 border border-white/10 font-mono text-[9px] text-orange-energy">
                        SYSTEM MODEL // EN-0{proj.year}
                      </div>

                      {/* Mock Image placeholder that references standard premium placeholder backgrounds */}
                      <div 
                        className="w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-700 hover:scale-110" 
                        style={{ backgroundImage: `url('${proj.imageUrl}')` }}
                      />

                      {/* Floating HUD Coordinates */}
                      <div className="absolute bottom-3 left-3 z-30 font-mono text-[9px] text-cosmic-white/40">
                        <div>REF ID: {proj.year}-M87-DEP</div>
                        <div>LAT/LONG SYNCED</div>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
