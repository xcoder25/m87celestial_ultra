'use client';

import { useState } from 'react';
import { 
  Globe, 
  MapPin, 
  Anchor, 
  Flame, 
  Cpu, 
  Truck, 
  ShieldAlert, 
  Sprout, 
  Radio, 
  Compass, 
  Building2 
} from 'lucide-react';

interface Hub {
  id: string;
  name: string;
  location: string;
  coords: string;
  devices: string;
  industries: {
    name: string;
    icon: any;
    desc: string;
  }[];
  cx: string; // SVG positioning %
  cy: string; // SVG positioning %
}

const HUBS: Hub[] = [
  {
    id: 'west-africa',
    name: 'West Africa Sovereign Hub',
    location: 'Lagos, Nigeria',
    coords: '6.5244° N, 3.3792° E',
    devices: '14.2k active sensors',
    cx: '47%',
    cy: '62%',
    industries: [
      { name: 'Smart Cities', icon: Building2, desc: 'Metropolitan FloodSense, intelligent drainage, dynamic citizen early warnings.' },
      { name: 'Ports & Logistics', icon: Anchor, desc: 'Real-time harbor logistics, automated vessel tracking, structural health.' },
      { name: 'Government', icon: Cpu, desc: 'Sovereign cloud compute, national data registries, digitized municipal operations.' },
      { name: 'Telecommunications', icon: Radio, desc: '5G backhaul optimization, smart tower sensor networks, rural LoRaWAN.' }
    ]
  },
  {
    id: 'east-africa',
    name: 'East Africa Ecological Hub',
    location: 'Nairobi, Kenya',
    coords: '1.2921° S, 36.8219° E',
    devices: '8.8k active sensors',
    cx: '53%',
    cy: '66%',
    industries: [
      { name: 'Agriculture', icon: Sprout, desc: 'Precision agriculture, multi-spectral drone analysis, microclimate sensors.' },
      { name: 'Environment', icon: Compass, desc: 'Deforestation monitoring, reservoir quality telemetry, wildlife path modeling.' },
      { name: 'Transportation', icon: Truck, desc: 'Smart highway tolls, railway telemetry, autonomous public transit.' },
      { name: 'Utilities', icon: Building2, desc: 'Smart water grid telemetry, high-voltage transformer diagnostics.' }
    ]
  },
  {
    id: 'gulf-energy',
    name: 'Gulf Energy & Twin Hub',
    location: 'Abu Dhabi, UAE',
    coords: '24.4539° N, 54.3773° E',
    devices: '18.5k active sensors',
    cx: '56%',
    cy: '48%',
    industries: [
      { name: 'Oil & Gas', icon: Flame, desc: 'Sub-surface pressure tracking, automated offshore leak detection, GIS mapping.' },
      { name: 'Digital Twin', icon: Cpu, desc: 'Photorealistic city-scale 3D simulation with live IoT stream integration.' },
      { name: 'Smart Cities', icon: Building2, desc: 'Automated climate controls, solar energy forecasting, autonomous parking.' }
    ]
  },
  {
    id: 'americas-tech',
    name: 'Americas Operations Hub',
    location: 'Houston, USA',
    coords: '29.7604° N, 95.3698° W',
    cx: '24%',
    cy: '44%',
    devices: '5.2k active sensors',
    industries: [
      { name: 'Oil & Gas', icon: Flame, desc: 'Predictive pipeline integrity, GIS platform mapping, refining diagnostics.' },
      { name: 'Emergency Management', icon: ShieldAlert, desc: 'Real-time disaster mapping, wildfire spread modeling, localized threat vectors.' },
      { name: 'Geospatial Intelligence', icon: Compass, desc: 'Sub-meter high-resolution satellite telemetry analytics, automated terrain change.' }
    ]
  },
  {
    id: 'asia-ports',
    name: 'Asia Pacific Shipping Hub',
    location: 'Singapore',
    coords: '1.3521° N, 103.8198° E',
    cx: '69%',
    cy: '62%',
    devices: '11.1k active sensors',
    industries: [
      { name: 'Ports', icon: Anchor, desc: 'Mega-port autonomous crane dispatching, smart berth tracking, marine currents.' },
      { name: 'Digital Twin', icon: Cpu, desc: 'Sovereign twin architectures mapping complex maritime choke points.' },
      { name: 'Transportation', icon: Truck, desc: 'Adaptive traffic signals, congestion charging analytics, mass transit.' }
    ]
  }
];

export default function IndustriesGlobe() {
  const [selectedHub, setSelectedHub] = useState<Hub>(HUBS[0]);

  return (
    <section id="industries" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-mono mb-4 tracking-wider uppercase">
            <Globe className="w-3.5 h-3.5 animate-spin" /> GLOBAL REACH
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white mb-4">
            Industrial Sovereignty
          </h2>
          <p className="text-cosmic-white/60 max-w-2xl mx-auto font-sans text-base md:text-lg">
            Deploying resilient, high-availability software platforms across critical national resources, municipal sectors, and heavy industries globally.
          </p>
        </div>

        {/* Core Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* World Vector Dot Map (7 cols) */}
          <div className="lg:col-span-7 p-4 bg-white dark:bg-[#111111]/40 border border-slate-200 dark:border-white/5 rounded-2xl relative overflow-hidden flex justify-center items-center h-[340px] md:h-[420px] shadow-2xl">
            
            {/* Holographic scanner effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent animate-[pulse_4s_infinite] pointer-events-none" />
            
            {/* Compass Coordinates Overlay */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-cosmic-white/30 space-y-0.5 pointer-events-none select-none">
              <div>PROJECT: MERCATOR SATELLITE</div>
              <div>SCAN SCALE: 1:45,000,000</div>
              <div>ELEVATION: 35,786 KM</div>
            </div>

            {/* Custom SVG Dot Matrix Map */}
            <svg 
              viewBox="0 0 1000 500" 
              className="w-full h-full opacity-65 text-cosmic-white/20"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Simplistic stylized dot matrix mapping of continental shapes */}
              {/* North America */}
              <ellipse cx="200" cy="180" rx="90" ry="50" fill="currentColor" opacity="0.15" />
              <ellipse cx="250" cy="220" rx="70" ry="40" fill="currentColor" opacity="0.15" />
              {/* South America */}
              <ellipse cx="320" cy="380" rx="50" ry="80" fill="currentColor" opacity="0.15" />
              {/* Europe */}
              <ellipse cx="480" cy="160" rx="60" ry="40" fill="currentColor" opacity="0.15" />
              {/* Africa */}
              <ellipse cx="500" cy="300" rx="75" ry="95" fill="currentColor" opacity="0.15" />
              {/* Asia */}
              <ellipse cx="680" cy="180" rx="110" ry="70" fill="currentColor" opacity="0.15" />
              <ellipse cx="730" cy="240" rx="90" ry="55" fill="currentColor" opacity="0.15" />
              {/* Oceania */}
              <ellipse cx="800" cy="380" rx="50" ry="40" fill="currentColor" opacity="0.15" />

              {/* Grid Lines */}
              <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4,4" />
              <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4,4" />

              {/* Hub Indicators */}
              {HUBS.map((hub) => {
                const isSelected = selectedHub.id === hub.id;
                return (
                  <g key={hub.id} className="cursor-pointer" onClick={() => setSelectedHub(hub)}>
                    {/* Ring 1 (Pulse) */}
                    <circle 
                      cx={hub.cx} 
                      cy={hub.cy} 
                      r={isSelected ? "18" : "10"} 
                      fill="none" 
                      stroke={isSelected ? "#FF7A1A" : "#00B8FF"} 
                      strokeWidth="1.5" 
                      className="animate-ping origin-center" 
                      style={{ transformOrigin: `${hub.cx} ${hub.cy}`, animationDuration: isSelected ? '1.5s' : '3s' }}
                    />
                    {/* Ring 2 (Static boundary) */}
                    <circle 
                      cx={hub.cx} 
                      cy={hub.cy} 
                      r={isSelected ? "8" : "4.5"} 
                      fill={isSelected ? "#FF7A1A" : "#00B8FF"} 
                      className="transition-all duration-300" 
                    />
                    {/* Outer hover sensor area */}
                    <circle 
                      cx={hub.cx} 
                      cy={hub.cy} 
                      r="25" 
                      fill="transparent" 
                      onMouseEnter={() => setSelectedHub(hub)}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Quick Helper Floating Labels */}
            <div className="absolute bottom-4 right-4 flex gap-4 text-[10px] font-mono text-cosmic-white/40">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-electric-blue" />
                Active Deployments
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-orange-energy animate-pulse" />
                Sovereign Core Hubs
              </div>
            </div>

          </div>

          {/* Hub Profile Panel (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8 rounded-2xl glass-premium border border-slate-200/80 dark:border-white/5 h-full min-h-[380px] relative overflow-hidden">
            
            {/* Holographic Tech Borders */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF7A1A]/5 rounded-full blur-2xl" />
            
            <div className="space-y-6">
              
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-orange-energy uppercase tracking-widest">
                  <MapPin className="w-3.5 h-3.5" /> {selectedHub.location}
                </div>
                <h3 className="text-2xl font-display font-medium text-cosmic-white">
                  {selectedHub.name}
                </h3>
                <div className="flex items-center gap-4 text-xs font-mono text-cosmic-white/40">
                  <span>GPS: {selectedHub.coords}</span>
                  <span>•</span>
                  <span className="text-electric-blue">{selectedHub.devices}</span>
                </div>
              </div>

              {/* Industries lists */}
              <div className="space-y-4 pt-2 border-t border-slate-200/80 dark:border-white/5">
                <h4 className="text-[10px] font-mono text-slate-400 dark:text-cosmic-white/30 tracking-widest uppercase">
                  LOCALIZED APPLICATIONS
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {selectedHub.industries.map((ind, idx) => {
                    const Icon = ind.icon;
                    return (
                      <div key={idx} className="flex gap-3.5 items-start">
                        <div className="p-2 rounded bg-slate-100 dark:bg-white/5 text-orange-energy border border-slate-200 dark:border-white/5 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <h5 className="text-xs font-bold font-mono text-cosmic-white">{ind.name}</h5>
                          <p className="text-xs text-cosmic-white/60 leading-relaxed font-sans">{ind.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* CTA action */}
            <div className="mt-8 pt-4 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-mono text-cosmic-white/30">M87 CORE TELEMETRY SECURED</span>
              <button 
                onClick={() => alert(`Connecting directly to the sovereign cloud node at ${selectedHub.location}...`)}
                className="text-xs font-mono text-orange-energy hover:text-orange-energy/80 flex items-center gap-1.5 font-bold transition-colors cursor-pointer"
              >
                Inquire Hub Capabilities →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
