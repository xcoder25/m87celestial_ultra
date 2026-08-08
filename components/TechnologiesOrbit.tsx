'use client';

import { useEffect, useState } from 'react';
import { 
  Cpu, 
  Database, 
  Radio, 
  Satellite, 
  Compass, 
  Layers, 
  Network, 
  ShieldCheck, 
  Eye, 
  Flame, 
  Binary,
  GitBranch
} from 'lucide-react';

interface TechNode {
  name: string;
  icon: any;
  ring: 1 | 2 | 3; // Inner, Middle, Outer
  angleOffset: number; // starting angle in radians
  speedMultiplier: number;
}

const TECHS: TechNode[] = [
  // Ring 1 (Inner - AI Foundations)
  { name: 'AI Core', icon: Cpu, ring: 1, angleOffset: 0, speedMultiplier: 1.0 },
  { name: 'Machine Learning', icon: Database, ring: 1, angleOffset: Math.PI * 0.66, speedMultiplier: 1.0 },
  { name: 'Edge AI Inference', icon: Network, ring: 1, angleOffset: Math.PI * 1.33, speedMultiplier: 1.0 },
  
  // Ring 2 (Middle - Unified Telemetry & Comms)
  { name: 'IoT Systems', icon: Radio, ring: 2, angleOffset: 0, speedMultiplier: 0.65 },
  { name: 'LoRaWAN', icon: Network, ring: 2, angleOffset: Math.PI * 0.5, speedMultiplier: 0.65 },
  { name: '5G Infrastructure', icon: GitBranch, ring: 2, angleOffset: Math.PI, speedMultiplier: 0.65 },
  { name: 'Sovereign Cloud', icon: Layers, ring: 2, angleOffset: Math.PI * 1.5, speedMultiplier: 0.65 },

  // Ring 3 (Outer - Spatial Visualization & Security)
  { name: 'Computer Vision', icon: Eye, ring: 3, angleOffset: 0, speedMultiplier: 0.4 },
  { name: 'Satellite Telemetry', icon: Satellite, ring: 3, angleOffset: Math.PI * 0.4, speedMultiplier: 0.4 },
  { name: 'GIS Platform', icon: Compass, ring: 3, angleOffset: Math.PI * 0.8, speedMultiplier: 0.4 },
  { name: 'Digital Twins', icon: Layers, ring: 3, angleOffset: Math.PI * 1.2, speedMultiplier: 0.4 },
  { name: 'Blockchain Trust', icon: Binary, ring: 3, angleOffset: Math.PI * 1.6, speedMultiplier: 0.4 },
];

export default function TechnologiesOrbit() {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    let animationId: number;
    const animate = () => {
      setRotationAngle(prev => prev + 0.0035); // Slow, high-integrity continuous spin
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section id="technologies" className="py-28 relative overflow-hidden bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-orange-energy/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* Left Column: Descriptive Text (5 cols equivalent) */}
        <div className="lg:w-5/12 space-y-6 text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
            <Cpu className="w-3.5 h-3.5" /> CORE STACK
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white leading-tight">
            Our Comprehensive <br />
            <span className="text-orange-energy font-bold">Ecosystem of Innovation</span>
          </h2>
          <div className="h-[2px] w-24 bg-orange-energy" />
          <p className="text-cosmic-white/70 text-sm md:text-base leading-relaxed font-sans">
            M87 Intelligence structures its products around twelve foundational technologies. These systems integrate seamlessly, transmitting data from hyper-local ultrasonic nodes through 5G slices, up to satellite Synthetic Aperture Radar (SAR) constellations, all compiled securely within our private edge cloud digital twin replicas.
          </p>
          
          <div className="pt-4 grid grid-cols-2 gap-4 font-mono text-xs text-cosmic-white/60">
            <div className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 space-y-1 shadow-sm">
              <div className="text-orange-energy font-bold uppercase">SECURE LINK</div>
              <div>End-to-End Encryption</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 space-y-1 shadow-sm">
              <div className="text-electric-blue font-bold uppercase">ZERO TRUST</div>
              <div>Decentralized Validation</div>
            </div>
          </div>
        </div>

        {/* Right Column: Physical Orbital Ring Visual (7 cols equivalent) */}
        <div className="lg:w-7/12 flex items-center justify-center relative w-full h-[380px] md:h-[460px] select-none">
          
          {/* 1. Event Horizon Center core (Simulated Black Hole Core) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-slate-100 dark:bg-slate-900 border-2 border-orange-energy/30 flex flex-col items-center justify-center shadow-[0_0_80px_rgba(255,122,26,0.25),inset_0_0_15px_#FF7A1A] z-20">
            <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-[#050505] shadow-[0_0_20px_rgba(255,122,26,0.3)] flex items-center justify-center">
              <span className="text-[10px] font-mono tracking-widest text-orange-energy uppercase font-bold animate-pulse">M87</span>
            </div>
            {/* Spinning mini accretion ring */}
            <div className="absolute inset-2.5 rounded-full border border-dashed border-orange-energy/20 animate-[spin_12s_linear_infinite]" />
          </div>

          {/* 2. Concentric Orbit Lines */}
          {/* Ring 1 (Inner - R: 95px) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[190px] h-[190px] rounded-full border border-slate-300/60 dark:border-white/[0.03] pointer-events-none" />
          {/* Ring 2 (Middle - R: 165px) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[330px] h-[330px] rounded-full border border-slate-300/60 dark:border-white/[0.03] pointer-events-none" />
          {/* Ring 3 (Outer - R: 235px) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[470px] h-[470px] rounded-full border border-slate-300/60 dark:border-white/[0.02] pointer-events-none" />

          {/* 3. Orbiting Nodes (Projected using trigonometry coordinates) */}
          {mounted && TECHS.map((tech) => {
            // Determine ring radius
            const radius = tech.ring === 1 ? 95 : tech.ring === 2 ? 165 : 235;
            
            // Speed of rotation varies based on ring distance
            const currentAngle = tech.angleOffset + rotationAngle * tech.speedMultiplier;
            
            // X & Y offsets from center
            const x = Math.cos(currentAngle) * radius;
            const y = Math.sin(currentAngle) * radius * 0.75; // Squash slightly for 3D isometric perspective!

            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="absolute p-2 md:p-3 rounded-full bg-white/90 dark:bg-[#111111]/95 backdrop-blur-md border border-slate-200 dark:border-white/5 flex items-center gap-2 hover:border-orange-energy/45 hover:bg-orange-energy/10 hover:shadow-[0_0_15px_rgba(255,122,26,0.25)] hover:scale-105 transition-all duration-300 cursor-pointer z-30 shadow-sm"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  // Dynamic size based on ring depth
                  fontSize: tech.ring === 1 ? '10px' : '11px',
                }}
              >
                <div className="p-1 rounded bg-slate-100 dark:bg-white/5 text-orange-energy">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] font-mono tracking-wider uppercase font-bold text-cosmic-white pr-1 select-none whitespace-nowrap hidden sm:inline">
                  {tech.name}
                </span>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
