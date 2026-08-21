'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  Globe, 
  Smartphone, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Code, 
  Layers, 
  ShieldCheck, 
  Zap, 
  Database,
  Cloud,
  Terminal,
  ExternalLink
} from 'lucide-react';

interface ServiceCategory {
  id: string;
  title: string;
  shortTitle: string;
  icon: any;
  badge: string;
  headline: string;
  description: string;
  keyCapabilities: string[];
  technologies: string[];
  deliverables: string[];
  stats: { label: string; value: string }[];
}

const CATEGORIES: ServiceCategory[] = [
  {
    id: 'ai-apps',
    title: 'AI Applications & Multi-Agent Systems',
    shortTitle: 'AI Apps & Agents',
    icon: Bot,
    badge: 'Frontier Intelligence',
    headline: 'Engineering Autonomous LLM Agents & Custom Neural Models',
    description: 'We design, train, fine-tune, and deploy bespoke AI applications. From multi-agent reasoning workflows and retrieval-augmented generation (RAG) to real-time computer vision and predictive edge intelligence.',
    keyCapabilities: [
      'Autonomous Multi-Agent Collaboration & Tool Calling',
      'Enterprise RAG & Hybrid Vector Search Pipelines',
      'Fine-Tuned LLMs & Quantized Edge Inference (vLLM/Ollama)',
      'Real-Time Computer Vision & Object Tracking',
      'Speech-to-Speech & Multi-Modal Conversational AI',
      'Air-Gapped & SOC-2 Compliant Privacy Firewalls'
    ],
    technologies: ['PyTorch', 'LangGraph', 'Gemini Pro / Claude 3.5', 'Qdrant / Milvus', 'FastAPI', 'TensorRT-LLM', 'HuggingFace'],
    deliverables: ['Custom AI Copilot Web/Mobile Apps', 'Automated Enterprise Workflow Agents', 'Domain-Specific Fine-Tuned Models', 'Vectorized Knowledge Repositories'],
    stats: [
      { label: 'Latency', value: '< 90ms' },
      { label: 'Accuracy', value: '99.4%' },
      { label: 'Security', value: 'Air-Gapped' }
    ]
  },
  {
    id: 'web-platforms',
    title: 'High-Velocity Web Platforms & SaaS',
    shortTitle: 'Web Platforms',
    icon: Globe,
    badge: 'High-Performance Web',
    headline: 'Ultra-Fast, Scalable Web Applications & Enterprise Cloud SaaS',
    description: 'We construct world-class web applications utilizing Next.js 15, React 19, and distributed cloud architectures. Engineered for instant page transitions, high concurrency, and intuitive luxury design.',
    keyCapabilities: [
      'Next.js 15 App Router & React 19 Server Components',
      'Sub-50ms Edge Rendering & Global CDN Caching',
      'Multi-Tenant SaaS Architectures with Stripe/Crypto Invoicing',
      'Interactive 3D WebGL, Three.js & Canvas Visualizations',
      'Real-Time WebSockets & Collaborative Live State Sync',
      'Distributed Microservices & GraphQL/REST APIs'
    ],
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL / Prisma', 'Redis', 'Docker'],
    deliverables: ['Enterprise SaaS Applications', 'Interactive Analytics Dashboards', 'Customer Portals & Admin Backends', 'High-Converting Web Experiences'],
    stats: [
      { label: 'Lighthouse', value: '99/100' },
      { label: 'Edge TTFB', value: '< 25ms' },
      { label: 'Uptime', value: '99.99%' }
    ]
  },
  {
    id: 'mobile-apps',
    title: 'Next-Gen Mobile Applications (iOS & Android)',
    shortTitle: 'Mobile Apps',
    icon: Smartphone,
    badge: 'Native & Cross-Platform',
    headline: '120fps Native iOS, Android & Cross-Platform Mobile Solutions',
    description: 'We build fluid, ultra-responsive mobile applications featuring on-device AI inference, offline-first syncing, biometric security, and seamless hardware IoT integration.',
    keyCapabilities: [
      'Native iOS (Swift / SwiftUI) & Android (Kotlin / Jetpack Compose)',
      'Cross-Platform Development (React Native / Expo & Flutter)',
      'On-Device Edge Neural Processing (Apple CoreML & TensorFlow Lite)',
      'Offline-First Local SQLite & Conflict-Free CRDT Syncing',
      'Biometric Authentication & Hardware KeyStore Security',
      'Bluetooth BLE, NFC & Hardware Sensor Companion Sync'
    ],
    technologies: ['React Native', 'SwiftUI', 'Kotlin', 'Flutter', 'CoreML', 'WatermelonDB', 'Expo EAS', 'WebRTC'],
    deliverables: ['App Store & Play Store Submissions', 'Consumer AI Mobile Apps', 'Enterprise Field Mobility Tools', 'IoT & Hardware Companion Apps'],
    stats: [
      { label: 'Frame Rate', value: '120 FPS' },
      { label: 'Crash Rate', value: '< 0.01%' },
      { label: 'Sync', value: 'Offline-First' }
    ]
  },
  {
    id: 'iot-smart-cities',
    title: 'Smart Infrastructure, IoT & Spatial Digital Twins',
    shortTitle: 'IoT & Smart Cities',
    icon: Cpu,
    badge: 'Mission Critical',
    headline: 'Connected Sensor Meshes, FloodSense™ & 3D Geospatial Twins',
    description: 'Industrial IoT networks that connect municipal hardware, smart cameras, and environmental telemetry into real-time 3D digital twins with 45-minute hazard forecasting.',
    keyCapabilities: [
      'FloodSense™ Flash Flood Predictive Early Warning AI',
      'SafeCity™ Multi-Camera Computer Vision & Traffic Optimization',
      'Real-Time 3D Geospatial Digital Twin Virtualization',
      'Low-Power LoRaWAN & 5G Edge Sensor Mesh Deployments',
      'Air-Gapped Sovereign Cloud Hosting & Defense Integration',
      'Smart Waste Logistics & Municipal Energy Telemetry'
    ],
    technologies: ['C++ / Rust', 'MQTT / gRPC', 'Three.js / WebGL', 'LoRaWAN', 'TimescaleDB', 'Kubernetes', 'Sentinel-1 Radar'],
    deliverables: ['Municipal Sensor Arrays', '3D Digital Twin Command Hubs', 'Predictive Disaster Early Warning', 'Defense-Grade Telemetry Portals'],
    stats: [
      { label: 'Warning Lead', value: '45 Mins' },
      { label: 'Capacity', value: '100K+ Nodes' },
      { label: 'Reliability', value: '100% On-Prem' }
    ]
  }
];

export default function ServicesMatrix() {
  const [activeTab, setActiveTab] = useState<string>('ai-apps');

  const selectedService = CATEGORIES.find(c => c.id === activeTab) || CATEGORIES[0];
  const Icon = selectedService.icon;

  return (
    <section id="services-matrix" className="py-24 relative overflow-hidden bg-slate-100/60 dark:bg-[#090a12]/50 border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-widest uppercase">
              <Code className="w-3.5 h-3.5" />
              Core Technological Pillars
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
              What We Build &amp; Engineer
            </h2>
            <p className="text-sm md:text-base text-cosmic-white/70">
              M87 provides end-to-end engineering excellence across cutting-edge artificial intelligence, high-performance web systems, native mobile platforms, and sovereign IoT hardware.
            </p>
          </div>

          <a
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-orange-energy hover:underline"
          >
            Explore Complete Portfolio <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Pillars Navigation Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-2 rounded-3xl bg-white/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 backdrop-blur-xl shadow-md">
          {CATEGORIES.map((cat) => {
            const CatIcon = cat.icon;
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`p-4 rounded-2xl text-left transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-lg shadow-orange-energy/20 scale-[1.02]'
                    : 'text-cosmic-white/70 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <CatIcon className={`w-5 h-5 ${isSelected ? 'text-white dark:text-space-black' : 'text-orange-energy'}`} />
                  <span className={`text-[9px] font-mono uppercase tracking-widest ${isSelected ? 'opacity-90' : 'text-cosmic-white/40'}`}>
                    {cat.badge}
                  </span>
                </div>
                <div className="text-sm font-display font-bold">
                  {cat.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Deep-Dive Active Category Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedService.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Box: Overview, Capabilities & Tech Stack (7 Cols) */}
            <div className="lg:col-span-7 p-8 rounded-3xl bg-white/80 dark:bg-space-black/70 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg space-y-8">
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-orange-energy/10 text-orange-energy border border-orange-energy/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-orange-energy uppercase tracking-widest font-bold">
                      {selectedService.badge}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-cosmic-white">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <h4 className="text-base font-semibold text-cosmic-white/90">
                  {selectedService.headline}
                </h4>

                <p className="text-sm text-cosmic-white/75 font-sans leading-relaxed">
                  {selectedService.description}
                </p>
              </div>

              {/* Key Capabilities Bullet Points */}
              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-white/5">
                <h5 className="text-xs font-mono uppercase tracking-wider text-cosmic-white/60 font-bold">
                  Key Engineering Capabilities:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.keyCapabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs font-sans text-cosmic-white/85">
                      <CheckCircle2 className="w-4 h-4 text-orange-energy shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-white/5">
                <h5 className="text-xs font-mono uppercase tracking-wider text-cosmic-white/60 font-bold">
                  Technologies &amp; Frameworks:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {selectedService.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl bg-slate-200/70 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-xs font-mono text-cosmic-white font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Box: Deliverables, Performance Stats & Project Launcher (5 Cols) */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              
              {/* Deliverables Card */}
              <div className="p-8 rounded-3xl bg-white/80 dark:bg-space-black/70 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg space-y-6">
                
                <h4 className="text-xs font-mono uppercase tracking-wider text-cosmic-white/60 font-bold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-energy" /> Turnkey Deliverables
                </h4>

                <div className="space-y-3">
                  {selectedService.deliverables.map((del, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 flex items-center justify-between"
                    >
                      <span className="text-xs font-mono text-cosmic-white font-medium">{del}</span>
                      <span className="text-[10px] font-mono text-emerald-500 font-bold">[PRODUCTION]</span>
                    </div>
                  ))}
                </div>

                {/* Performance Highlights */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {selectedService.stats.map((st, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-slate-100/70 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 text-center space-y-1">
                      <div className="text-lg font-bold font-mono text-orange-energy">{st.value}</div>
                      <div className="text-[9px] font-mono uppercase text-cosmic-white/60">{st.label}</div>
                    </div>
                  ))}
                </div>

              </div>

              {/* Consultation Callout Banner */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-orange-energy/20 to-transparent border border-orange-energy/30 backdrop-blur-xl space-y-3">
                <h4 className="text-sm font-bold font-display text-cosmic-white">
                  Have a project in mind for {selectedService.shortTitle}?
                </h4>
                <p className="text-xs text-cosmic-white/70">
                  Speak directly with our principal engineers to scope your architecture, deliverables, and timeline.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all shadow-md"
                >
                  Schedule Engineering Consult <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
