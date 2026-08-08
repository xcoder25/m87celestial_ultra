'use client';

import { 
  CloudRain, 
  Eye, 
  Cpu, 
  Trash2, 
  Wind, 
  ShieldCheck, 
  Bot,
  Activity,
  ArrowRight
} from 'lucide-react';

interface Solution {
  title: string;
  id: string;
  icon: any;
  tagline: string;
  description: string;
  tag: string;
}

const SOLUTIONS: Solution[] = [
  {
    title: 'FloodSense™',
    id: 'floodsense',
    icon: CloudRain,
    tagline: 'Predictive Flash Flood AI',
    description: 'Uses real-time water sensors, satellite mapping, and weather forecasts to predict and warn about urban flooding 45 minutes before it starts.',
    tag: 'Infrastructure',
  },
  {
    title: 'SafeCity™ AI',
    id: 'safecity',
    icon: ShieldCheck,
    tagline: 'Municipal Multi-Sensor Protection',
    description: 'Tracks safety sensors in real-time, finds where issues are happening instantly, and automatically alerts emergency services like fire, safety, and police.',
    tag: 'Public Safety',
  },
  {
    title: 'CityVision™',
    id: 'cityvision',
    icon: Eye,
    tagline: 'Smart Camera Core',
    description: 'Uses smart camera technology to monitor traffic, spot road blockages, identify safety issues, and see how crowds are moving.',
    tag: 'Computer Vision',
  },
  {
    title: 'Smart Waste™',
    id: 'smartwaste',
    icon: Trash2,
    tagline: 'Smart Fill Logistics',
    description: 'Checks waste levels using sensors, and automatically plans the best trash pickup routes to save time and resources.',
    tag: 'Logistics',
  },
  {
    title: 'Environmental Intel',
    id: 'envintel',
    icon: Wind,
    tagline: 'Atmospheric & Climate Telemetry',
    description: 'Uses weather stations to track air quality, carbon levels, soil moisture, and water salt levels to help cities prepare for climate changes.',
    tag: 'Ecology',
  },
  {
    title: 'Digital Twin Platform',
    id: 'digitaltwin',
    icon: Activity, // Substituting Map3d if it is not in the older lucide pack
    tagline: '3D Real-time Virtualization',
    description: 'Creates detailed, 3D digital models of cities, airports, and industrial areas that show live data from real-world sensors.',
    tag: 'Simulation',
  },
  {
    title: 'AI Surveillance',
    id: 'aisurv',
    icon: Cpu,
    tagline: 'Intelligent Boundary Guard',
    description: 'Uses smart cameras and heat sensors to monitor borders, pipelines, and train tracks to detect unusual activity automatically.',
    tag: 'Security',
  },
  {
    title: 'Enterprise AI Core',
    id: 'enterpriseai',
    icon: Bot,
    tagline: 'Secure Enterprise Computing',
    description: 'Provides secure AI assistants to help search and analyze large amounts of documents, logs, and map data with complete privacy.',
    tag: 'Secure AI',
  },
];

export default function Solutions() {
  return (
    <section id="solutions-list" className="py-24 relative overflow-hidden bg-slate-100/60 dark:bg-[#0c0c16]/40 border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Background glowing particles */}
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-orange-energy/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-[300px] h-[300px] bg-electric-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
              [SYSTEM PORTFOLIO]
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
              Our Core Services
            </h2>
          </div>
          <p className="text-cosmic-white/70 max-w-md font-sans text-sm md:text-base">
            M87 develops high-reliability software designed to run securely, ensuring absolute performance, scale, and complete data ownership.
          </p>
        </div>

        {/* 8-Card Floating Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOLUTIONS.map((sol) => {
            const Icon = sol.icon;
            return (
              <div 
                key={sol.id}
                className="group p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 flex flex-col justify-between h-[360px] cursor-pointer transition-all duration-500 hover:border-orange-energy/40 shadow-[0_10px_30px_-10px_rgba(79,70,229,0.08)] dark:shadow-none hover:shadow-[0_20px_40px_-10px_rgba(79,70,229,0.18)] dark:hover:shadow-[0_15px_40px_rgba(255,122,26,0.12)] hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Accent border glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-energy/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="space-y-4">
                  {/* Category Pill */}
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-widest text-cosmic-white/60 uppercase">
                      {sol.tag}
                    </span>
                    <span className="text-[10px] font-mono text-orange-energy/60 group-hover:text-orange-energy transition-colors font-bold">
                      [ACTIVE]
                    </span>
                  </div>

                  {/* Icon with 3D Rotate slightly on Hover */}
                  <div className="p-3.5 bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 rounded-2xl inline-block text-orange-energy group-hover:text-white group-hover:bg-orange-energy group-hover:border-orange-energy group-hover:scale-110 transition-all duration-500">
                    <Icon className="w-6 h-6 transition-transform duration-500 group-hover:rotate-12" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-display font-bold text-cosmic-white group-hover:text-orange-energy transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs font-mono text-cosmic-white/60">
                      {sol.tagline}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-cosmic-white/80 leading-relaxed font-sans line-clamp-3">
                    {sol.description}
                  </p>
                  
                  {/* Action Link */}
                  <div className="flex items-center gap-1 text-[10px] font-mono text-orange-energy font-bold tracking-wider uppercase pt-4 border-t border-slate-200/80 dark:border-white/5 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-3 h-3" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
