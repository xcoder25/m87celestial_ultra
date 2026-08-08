'use client';

import { useState, useEffect } from 'react';
import { 
  Lock, 
  Terminal, 
  Eye, 
  Dribbble, // Using as a drone rotor shape
  Compass, 
  Activity, 
  Sparkles,
  Layers,
  Cpu
} from 'lucide-react';

interface ResearchProject {
  code: string;
  name: string;
  classification: string;
  description: string;
  tech: string;
  icon: any;
  status: string;
}

const LAB_PROJECTS: ResearchProject[] = [
  {
    code: 'HEL-01',
    name: 'Sovereign UAV Lattice',
    classification: 'RESTRICTED / DEFENSE-GRADE',
    description: 'High-altitude autonomous camera systems mapping topography, using on-device neural chips to trace localized storm channels in real time without cellular dependency.',
    tech: 'Edge Tensor Chips • Jetson Orin • UAV Swarm Mesh',
    icon: Compass,
    status: 'DEPLOYED / TRIAL-A',
  },
  {
    code: 'SAR-09',
    name: 'Satellite Elevation Mapping',
    classification: 'RESTRICTED SECURITY PROTOCOL',
    description: 'Processing Synthetic Aperture Radar (SAR) signals from commercial satellite fleets to map sub-centimeter ground elevation subsidence and predict structural failure.',
    tech: 'Satellite Radar • Sentinel API • PyTorch Geospatial',
    icon: Layers,
    status: 'ACTIVE RUN',
  },
  {
    code: 'ROB-12',
    name: 'Tactical Edge Robotics',
    classification: 'RESTRICTED INDUSTRIAL',
    description: 'Autonomous micro-crawlers and robotic arm architectures designed to inspect deep drainage channels, clear blockage points, and log chemical profiles.',
    tech: 'ROSTwo • LiDAR SLAM • Ultrasonic Transducers',
    icon: Cpu,
    status: 'FIELD PROTOTYPE',
  },
  {
    code: 'TWN-04',
    name: 'Temporal Fluid Solver',
    classification: 'MUNICIPAL ACCESS ONLY',
    description: 'Simulating complex hydraulic fluid flows across complex architectural assets using Navier-Stokes calculations integrated into 3D city models.',
    tech: 'WebGL • WebAssembly • Navier-Stokes Solvers',
    icon: Activity,
    status: 'BETA RELEASE',
  },
];

export default function InnovationLab() {
  const [activeLog, setActiveLog] = useState<string>('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveLog(
        `[${new Date().toISOString().slice(0,10)} 18:48:00] -- Node-01 Authorized.\n[M87-SAR] Satellite synchronization confirmed. Sentinel-1 connection established.\n[M87-UAV] Commencing high-altitude drone coordinate sweep.\n[M87-AI] Sovereign inference model loaded: Weight size 4.8GB.\n[M87-FLOW] Localized drainage vector threshold: NOMINAL.`
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);


  const runDiagnostic = () => {
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const logs = [
      `[${timestamp}] -- Commencing system-wide neural chip telemetry sweep...`,
      `[${timestamp}] -- LoraWAN hub check: 42,401 nodes responding successfully.`,
      `[${timestamp}] -- SAR Radar overlap: 99.4% elevation precision model matching.`,
      `[${timestamp}] -- Alert cell broadcast API testing: SECURE link active.`,
      `[${timestamp}] -- System status: OPTIMAL. Uptime: 99.998% across sovereign instances.`
    ];
    setActiveLog(prev => prev + '\n' + logs.join('\n'));
  };

  return (
    <section id="innovation-lab" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Cybernetic Grid backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none" />
      
      {/* Red/Orange alert lighting pulse */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-orange-energy/5 rounded-full blur-[120px] pointer-events-none animate-slow-pulse" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Lab Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono tracking-wider uppercase">
              <Lock className="w-3.5 h-3.5" /> SECURE RESEARCH FACILITY [LEVEL 4]
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
              M87 Innovation Lab
            </h2>
          </div>
          <p className="text-cosmic-white/50 max-w-md font-sans text-sm md:text-base">
            Where advanced computing meets edge hardware. Our lab designs sovereign AI chips, robotic telemetry, and high-resolution terrain modeling protocols.
          </p>
        </div>

        {/* Big Central Manifesto Quote - Tesla/SpaceX style */}
        <div className="my-20 py-16 border-y border-slate-200/80 dark:border-white/5 relative overflow-hidden text-center bg-white/60 dark:bg-white/[0.01] rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-energy/[0.02] to-transparent" />
          <span className="text-orange-energy text-xs font-mono tracking-[0.4em] uppercase block mb-4">
            OUR CORE DISCIPLINE
          </span>
          <blockquote className="text-4xl md:text-7xl font-display font-medium tracking-tight text-cosmic-white leading-tight max-w-4xl mx-auto px-4">
            &ldquo;We don&apos;t build software. <br />
            We build <span className="text-orange-energy font-extrabold relative glow-orange">intelligence</span>.&rdquo;
          </blockquote>
          <span className="text-cosmic-white/40 text-xs font-mono block mt-6">
            M87 EXECUTIVE BOARD • SOVEREIGN TECH INITIATIVE
          </span>
        </div>

        {/* Classified Projects Matrix and Live Lab Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Projects Matrix (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {LAB_PROJECTS.map((proj) => {
              const Icon = proj.icon;
              return (
                <div 
                  key={proj.code}
                  className="p-6 rounded-2xl bg-white/80 dark:bg-[#111111]/40 border border-slate-200/90 dark:border-white/5 flex flex-col justify-between hover:border-red-500/30 hover:shadow-[0_10px_30px_rgba(239,68,68,0.1)] transition-all duration-300 relative group"
                >
                  <div className="absolute top-4 right-4 font-mono text-[9px] text-red-500 font-bold tracking-wider">
                    {proj.code}
                  </div>

                  <div className="space-y-4">
                    <div className="text-[9px] font-mono tracking-widest text-cosmic-white/60">
                      {proj.classification}
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-slate-100 dark:bg-white/5 text-orange-energy border border-slate-200 dark:border-white/5 group-hover:bg-red-500/10 group-hover:border-red-500/20 group-hover:text-red-500 transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-display font-bold text-cosmic-white">
                        {proj.name}
                      </h3>
                    </div>

                    <p className="text-xs text-cosmic-white/70 leading-relaxed font-sans">
                      {proj.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-cosmic-white/50">STACK: {proj.tech}</span>
                    <span className="text-orange-energy font-bold">{proj.status}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Holographic Diagnostic Terminal (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/5 shadow-sm flex flex-col justify-between h-full min-h-[400px] font-mono">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-orange-energy" />
                  <span className="text-xs font-bold text-cosmic-white">SECURE DIRECT NODE SHELL</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[10px] text-cosmic-white/60">RESTRICTED CONNECT</span>
                </div>
              </div>

              {/* Terminal Logs View */}
              <div className="bg-slate-900 dark:bg-black/60 p-4 rounded-xl border border-slate-800 dark:border-white/5 text-xs text-green-400 overflow-y-auto h-[220px] leading-relaxed select-none whitespace-pre-wrap font-mono shadow-inner">
                {activeLog}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="text-[10px] text-cosmic-white/60 leading-normal">
                WARNING: All commands executed on this shell are logged locally. Unauthorized diagnostics trigger automated local cell-broadcast alerts.
              </div>
              <button 
                onClick={runDiagnostic}
                className="w-full py-3 rounded-xl bg-orange-energy text-white dark:text-space-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-orange-energy/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-energy/10"
              >
                <Sparkles className="w-3.5 h-3.5" /> Initialize System Diagnostic
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
