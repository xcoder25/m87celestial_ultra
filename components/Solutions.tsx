'use client';

import { useState } from 'react';
import { 
  Bot,
  Globe,
  Smartphone,
  Cpu,
  CloudRain, 
  Eye, 
  Trash2, 
  Wind, 
  ShieldCheck, 
  Activity,
  ArrowRight,
  Sparkles,
  Zap,
  Layers,
  Server
} from 'lucide-react';

interface Solution {
  title: string;
  id: string;
  category: 'ai' | 'web' | 'mobile' | 'iot';
  icon: any;
  tagline: string;
  description: string;
  tag: string;
  stack: string[];
  metric: string;
}

const SOLUTIONS: Solution[] = [
  {
    title: 'Autonomous AI Agents',
    id: 'ai-agents-platform',
    category: 'ai',
    icon: Bot,
    tagline: 'Multi-Agent Workflow Orchestration',
    description: 'Custom AI copilot networks that execute multi-step research, automated data extraction, code generation, and complex task decomposition with sub-second latency.',
    tag: 'Artificial Intelligence',
    stack: ['LangGraph', 'PyTorch', 'Vector RAG', 'FastAPI'],
    metric: '< 85ms Reasoning'
  },
  {
    title: 'FloodSense™ AI',
    id: 'floodsense',
    category: 'iot',
    icon: CloudRain,
    tagline: 'Predictive Flash Flood Early Warning',
    description: 'Uses real-time water radar sensors, satellite hydrological models, and weather forecasts to predict and warn about urban flooding 45 minutes before impact.',
    tag: 'Smart Infrastructure',
    stack: ['Sentinel-1 Radar', 'LoRaWAN', 'Hydrology AI'],
    metric: '45-Min Lead Time'
  },
  {
    title: 'High-Velocity SaaS Web',
    id: 'high-velocity-saas',
    category: 'web',
    icon: Globe,
    tagline: 'Next.js 15 Enterprise Cloud Platforms',
    description: 'Ultra-fast web platforms engineered with React 19 Server Components, real-time WebSockets, multi-tenant billing, and sub-30ms global edge distribution.',
    tag: 'Web Engineering',
    stack: ['Next.js 15', 'React 19', 'PostgreSQL', 'Tailwind'],
    metric: '99.999% Uptime'
  },
  {
    title: '120fps Native Mobile Apps',
    id: 'native-mobile-apps',
    category: 'mobile',
    icon: Smartphone,
    tagline: 'iOS Swift & Android Native with Edge AI',
    description: 'Bespoke native and cross-platform mobile apps featuring on-device Apple CoreML/TensorFlow Lite neural processing, offline-first SQLite sync, and biometric authentication.',
    tag: 'Mobile Ecosystem',
    stack: ['Swift', 'Kotlin', 'React Native', 'CoreML'],
    metric: '120 FPS Fluid'
  },
  {
    title: 'CityVision™ AI',
    id: 'cityvision',
    category: 'ai',
    icon: Eye,
    tagline: 'Municipal Computer Vision Core',
    description: 'Smart camera neural networks to monitor traffic congestion, identify perimeter breaches, track crowd densities, and enhance urban safety automatically.',
    tag: 'Computer Vision',
    stack: ['YOLOv10', 'TensorRT', 'Edge GPUs', 'RTSP'],
    metric: '60 FPS Stream'
  },
  {
    title: 'Spatial 3D Digital Twins',
    id: 'digitaltwin',
    category: 'iot',
    icon: Activity,
    tagline: 'Real-Time 3D Holographic Virtualization',
    description: 'High-fidelity 3D digital replicas of metropolitan areas, airports, seaports, and industrial plants rendered in real-time with live IoT sensor streaming.',
    tag: 'Spatial Virtualization',
    stack: ['Three.js', 'WebGL', 'Cesium', 'TimescaleDB'],
    metric: '< 15ms Telemetry'
  },
  {
    title: 'Air-Gapped Sovereign AI',
    id: 'sovereign-ai',
    category: 'ai',
    icon: ShieldCheck,
    tagline: 'Zero-Egress On-Premises LLMs',
    description: 'Custom fine-tuned generative AI instances running 100% on local bare-metal clusters, guaranteeing zero external data egress for defense, finance, and healthcare.',
    tag: 'Sovereign Security',
    stack: ['Bare-Metal GPUs', 'vLLM', 'Encrypted Enclave'],
    metric: '100% Air-Gapped'
  },
  {
    title: 'Smart Waste & Fleet Logistics',
    id: 'smartwaste',
    category: 'iot',
    icon: Trash2,
    tagline: 'Dynamic Sensor-Driven Routing',
    description: 'Automated telemetry that monitors municipal waste levels and vehicle telematics, synthesizing optimal multi-vehicle dispatch routes to minimize emissions.',
    tag: 'Logistics',
    stack: ['MQTT Sensors', 'Routing Graph AI', 'Fleet Telemetry'],
    metric: '32% Fuel Savings'
  },
];

export default function Solutions() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'ai' | 'web' | 'mobile' | 'iot'>('all');

  const filteredSolutions = selectedFilter === 'all' 
    ? SOLUTIONS 
    : SOLUTIONS.filter(s => s.category === selectedFilter);

  return (
    <section id="solutions-list" className="py-24 relative overflow-hidden bg-slate-100/60 dark:bg-[#0c0c16]/40 border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Background glowing particles */}
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-orange-energy/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Comprehensive Engineering Catalog
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
              Our Core Systems &amp; Solutions
            </h2>
            <p className="text-cosmic-white/70 font-sans text-sm md:text-base">
              Explore M87&apos;s modular product suites across frontier AI, high-velocity web platforms, mobile ecosystems, and smart urban sensor grids.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-md">
            {[
              { id: 'all', label: 'All Systems' },
              { id: 'ai', label: 'AI & Agents' },
              { id: 'web', label: 'Web Platforms' },
              { id: 'mobile', label: 'Mobile Apps' },
              { id: 'iot', label: 'IoT & Smart Cities' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  selectedFilter === tab.id
                    ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-md shadow-orange-energy/20'
                    : 'text-cosmic-white/70 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8-Card Floating Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSolutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div 
                key={sol.id}
                className="group p-6 rounded-3xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 flex flex-col justify-between h-[390px] cursor-pointer transition-all duration-500 hover:border-orange-energy/50 shadow-md hover:shadow-xl dark:shadow-none hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Accent border glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-energy/10 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="space-y-4">
                  {/* Category Pill & Status */}
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-widest text-orange-energy uppercase font-bold">
                      {sol.tag}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold border border-emerald-500/20">
                      {sol.metric}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="p-3.5 bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 rounded-2xl inline-block text-orange-energy group-hover:text-white group-hover:bg-orange-energy group-hover:border-orange-energy group-hover:scale-110 transition-all duration-500">
                    <Icon className="w-6 h-6 transition-transform duration-500 group-hover:rotate-6" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-display font-bold text-cosmic-white group-hover:text-orange-energy transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs font-mono text-cosmic-white/60">
                      {sol.tagline}
                    </p>
                  </div>

                  <p className="text-xs text-cosmic-white/75 font-sans leading-relaxed line-clamp-3">
                    {sol.description}
                  </p>
                </div>

                {/* Tech Stack Footer */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/5 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {sol.stack.slice(0, 3).map((item, idx) => (
                      <span key={idx} className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-slate-200/60 dark:bg-white/5 text-cosmic-white/80">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-orange-energy group-hover:translate-x-1 transition-transform">
                    <span className="font-bold">Explore Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
