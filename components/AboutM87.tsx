'use client';

import { 
  CheckCircle2, 
  Cpu, 
  Database, 
  TrendingUp, 
  ShieldCheck, 
  Layers 
} from 'lucide-react';

export default function AboutM87() {
  const stats = [
    {
      value: '140+',
      label: 'AI Models Deployed',
      detail: 'Sovereign deep learning & computer vision models running on secure, enterprise-grade edge servers.',
      icon: Cpu,
    },
    {
      value: '42,000+',
      label: 'IoT Devices Managed',
      detail: 'Ultrasonic drainage trackers, smart flow gates, microclimate trackers, & LoraWAN telemetry.',
      icon: Database,
    },
    {
      value: '$4.8B+',
      label: 'Infrastructure Monitored',
      detail: 'Critical national resources, smart transit channels, highways, and heavy municipal assets.',
      icon: Layers,
    },
    {
      value: '99.4%',
      label: 'Prediction Accuracy',
      detail: 'Advanced Bayesian neural models trained specifically on localized geospatial terrain profiles.',
      icon: TrendingUp,
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-space-black border-t border-white/5">
      
      {/* Cinematic subtle light glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Massive Typography Manifesto */}
        <div className="max-w-4xl mb-20 text-left space-y-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5" /> Corporate Manifesto
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tight text-cosmic-white leading-[1.1] md:leading-[1.15]">
            We engineer <span className="text-orange-energy font-bold">intelligent systems</span> that transform governments, cities, industries, and infrastructure.
          </h2>
          <div className="h-[2px] w-32 bg-orange-energy" />
          <p className="text-cosmic-white/60 text-lg md:text-xl font-sans max-w-3xl leading-relaxed">
            M87 Intelligence does not build standard consumer tools. We architect high-integrity computational platforms that solve acute physical challenges—from predictive urban flooding and harbor supply logistics to satellite geospatial terrain modeling.
          </p>
        </div>

        {/* Animated statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx}
                className="group p-6 rounded-2xl glass-premium border border-white/5 flex flex-col justify-between transition-all duration-300 hover:border-orange-energy/30 hover:bg-[#111111]/80 hover:shadow-[0_10px_30px_rgba(255,122,26,0.1)] hover:-translate-y-1 relative"
              >
                {/* Tech Corner indicator */}
                <div className="absolute top-3 right-3 text-white/10 group-hover:text-orange-energy/30 font-mono text-[10px] select-none">
                  [NODE-0{idx + 1}]
                </div>

                <div className="space-y-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 inline-block text-orange-energy group-hover:bg-orange-energy/10 group-hover:border-orange-energy/20 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-display font-bold text-cosmic-white tracking-tight mb-1 group-hover:text-orange-energy transition-colors">
                      {stat.value}
                    </div>
                    <div className="text-sm font-mono text-cosmic-white/80 font-semibold tracking-wider uppercase mb-2">
                      {stat.label}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-cosmic-white/50 leading-relaxed font-sans pt-4 border-t border-white/5">
                  {stat.detail}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
