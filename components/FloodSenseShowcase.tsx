'use client';

import { useState, useEffect } from 'react';
import { 
  CloudRain, 
  Droplets, 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  ShieldCheck, 
  Waves,
  MapPin,
  Cpu,
  Smartphone,
  Sparkles
} from 'lucide-react';

type SimState = 'nominal' | 'flooding' | 'mitigated';

export default function FloodSenseShowcase() {
  const [simState, setSimState] = useState<SimState>('nominal');
  const [precipitation, setPrecipitation] = useState(1.8); // mm/h
  const [outflowRate, setOutflowRate] = useState(15); // m³/s
  const [capacityRatio, setCapacityRatio] = useState(12); // % filled
  const [secToChange, setSecToChange] = useState(0);

  // Animate simulation metrics based on state
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (simState === 'nominal') {
      interval = setInterval(() => {
        setPrecipitation(prev => Math.max(0.5, prev + (Math.random() - 0.5) * 0.2));
        setOutflowRate(prev => Math.max(10, Math.min(20, prev + (Math.random() - 0.5) * 0.5)));
        setCapacityRatio(prev => Math.max(8, Math.min(15, prev + (Math.random() - 0.5) * 0.3)));
      }, 1000);
    } else if (simState === 'flooding') {
      interval = setInterval(() => {
        setPrecipitation(prev => Math.min(120, prev + 12)); // Surge rain
        setCapacityRatio(prev => {
          const next = prev + 6.5;
          if (next >= 94) return 94; // Cap at 94% warning
          return next;
        });
        setOutflowRate(prev => Math.max(2, prev - 1.2)); // Simulating drainage congestion
      }, 1000);
    } else if (simState === 'mitigated') {
      interval = setInterval(() => {
        setPrecipitation(prev => Math.max(15, prev - 10)); // Rain decreases/subsides
        setOutflowRate(prev => Math.min(180, prev + 25)); // AI gates open wide
        setCapacityRatio(prev => {
          const next = prev - 8.5;
          if (next <= 22) {
            setSimState('nominal');
            return 22;
          }
          return next;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [simState]);

  const triggerFlooding = () => {
    setSimState('flooding');
  };

  const triggerMitigation = () => {
    setSimState('mitigated');
  };

  return (
    <section id="solutions" className="py-24 relative overflow-hidden bg-white dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-orange-energy/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono mb-4 tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" /> Core Technology
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white mb-4">
            FloodSense™ Showcase
          </h2>
          <p className="text-cosmic-white/70 max-w-2xl mx-auto font-sans text-base md:text-lg">
            Africa&apos;s most advanced geospatial AI &amp; IoT flash flood forecasting platform, protecting megacities and critical infrastructure through predictive drainage automation.
          </p>
        </div>

        {/* Live Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Interactive Drainage Matrix (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 shadow-[0_10px_30px_-10px_rgba(79,70,229,0.08)] dark:shadow-none relative overflow-hidden">
            
            {/* Holographic Header */}
            <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/5 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  simState === 'nominal' ? 'bg-green-500 animate-pulse' : 
                  simState === 'flooding' ? 'bg-red-500 animate-ping' : 
                  'bg-orange-energy animate-pulse'
                }`} />
                <div>
                  <h3 className="text-sm font-mono tracking-wider uppercase text-cosmic-white/90 font-bold">
                    Live Drainage Network Grid
                  </h3>
                  <p className="text-xs text-cosmic-white/60 font-mono">
                    ZONE-04 METROPOLITAN DIGITAL TWIN
                  </p>
                </div>
              </div>
              <div className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-cosmic-white">
                {simState === 'nominal' && 'SYSTEM READY'}
                {simState === 'flooding' && 'SURGE DETECTED'}
                {simState === 'mitigated' && 'AI MITIGATION ACTIVE'}
              </div>
            </div>

            {/* Simulated Map / Node Canvas */}
            <div className="relative h-[280px] md:h-[340px] bg-slate-100/90 dark:bg-black/40 rounded-xl border border-slate-200 dark:border-white/5 overflow-hidden flex items-center justify-center">
              
              {/* Star grid background */}
              <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:16px_16px] opacity-45" />

              {/* Rain animation if flooding */}
              {simState === 'flooding' && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden bg-sky-950/10">
                  <div className="absolute inset-0 animate-pulse flex flex-wrap gap-4 p-4 opacity-75">
                    {Array.from({ length: 15 }).map((_, i) => (
                      <div key={i} className="w-[1px] h-12 bg-gradient-to-b from-transparent to-electric-blue/40 rounded-full animate-[bounce_1.5s_infinite]" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                </div>
              )}

              {/* City Node Overlay */}
              <div className="relative w-full h-full p-6 flex flex-col justify-between">
                
                {/* Node 1 (Upland Inflows) */}
                <div className="flex justify-between items-center">
                  <div className="glass-premium px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2 text-xs font-mono">
                    <MapPin className="w-3.5 h-3.5 text-orange-energy" />
                    <div>
                      <div className="text-cosmic-white/60">Inflow-01 (North Ridge)</div>
                      <div className={simState === 'flooding' ? 'text-red-400 font-bold' : 'text-green-400'}>
                        {simState === 'flooding' ? '840 L/s' : '12 L/s'}
                      </div>
                    </div>
                  </div>

                  <div className="glass-premium px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2 text-xs font-mono">
                    <MapPin className="w-3.5 h-3.5 text-orange-energy" />
                    <div>
                      <div className="text-cosmic-white/60">Canal Outfall (Lekki Bypass)</div>
                      <div className={simState === 'flooding' ? 'text-red-400 font-bold' : 'text-green-400'}>
                        {simState === 'flooding' ? 'CAPACITY EXCEEDED' : 'NOMINAL FLOW'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Animated Flow Lines (Connecting Channels) */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <svg className="w-full h-full absolute inset-0" xmlns="http://www.w3.org/2000/svg">
                    {/* Path 1 */}
                    <path d="M 120 70 Q 250 120 400 70" fill="none" stroke={simState === 'flooding' ? '#FF7A1A' : '#00B8FF'} strokeWidth="2" strokeDasharray="6, 6" className={simState === 'flooding' ? 'animate-[dash_0.5s_linear_infinite]' : 'animate-[dash_2s_linear_infinite]'} />
                    {/* Path 2 */}
                    <path d="M 120 70 Q 220 200 350 250" fill="none" stroke={simState === 'flooding' ? '#FF7A1A' : '#00B8FF'} strokeWidth="2" strokeDasharray="6, 6" className={simState === 'flooding' ? 'animate-[dash_0.4s_linear_infinite]' : 'animate-[dash_2.5s_linear_infinite]'} />
                    {/* Path 3 */}
                    <path d="M 400 70 Q 300 180 350 250" fill="none" stroke={simState === 'flooding' ? '#FF7A1A' : '#00B8FF'} strokeWidth="2" strokeDasharray="6, 6" className={simState === 'flooding' ? 'animate-[dash_0.3s_linear_infinite]' : 'animate-[dash_3s_linear_infinite]'} />
                  </svg>
                </div>

                {/* Central AI Processor Node */}
                <div className="self-center glass-premium p-4 rounded-xl border border-orange-energy/30 max-w-xs text-center z-20 glow-orange">
                  <div className="bg-orange-energy/10 p-2 rounded-lg inline-block mb-2">
                    <Cpu className="w-5 h-5 text-orange-energy" />
                  </div>
                  <h4 className="text-xs font-mono tracking-widest text-orange-energy uppercase mb-1">FloodSense Core v4</h4>
                  <p className="text-[10px] text-cosmic-white/50 leading-relaxed font-mono">
                    Analyzing geospatial terrain &amp; sensor metrics to trigger smart outflow sluices.
                  </p>
                </div>

                {/* Node 2 (Downstream Outflows) */}
                <div className="flex justify-between items-end">
                  <div className="glass-premium px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2 text-xs font-mono">
                    <Activity className="w-3.5 h-3.5 text-electric-blue" />
                    <div>
                      <div className="text-cosmic-white/60">Sub-surface Reservoir</div>
                      <div className="text-electric-blue">{Math.round(capacityRatio)}% filled</div>
                    </div>
                  </div>

                  <div className="glass-premium px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2 text-xs font-mono">
                    <Waves className="w-3.5 h-3.5 text-electric-blue" />
                    <div>
                      <div className="text-cosmic-white/60">AI Outflow Gates</div>
                      <div className="text-green-400">
                        {simState === 'nominal' && 'CLOSED - 15% OPEN'}
                        {simState === 'flooding' && 'OVERWHELMED - GATE LOCK'}
                        {simState === 'mitigated' && 'ACTIVE OVERRIDE - 100% OPEN'}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Interactive Sluice Controller */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-xl">
              <div className="text-center sm:text-left">
                <div className="text-xs font-mono text-cosmic-white/60 mb-0.5">SIMULATOR CONTROLLER</div>
                <div className="text-sm font-sans text-cosmic-white/80">Toggle severe climate and mitigation runs:</div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={triggerFlooding}
                  disabled={simState === 'flooding' || simState === 'mitigated'}
                  className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all ${
                    simState === 'flooding' 
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                      : 'bg-white/5 text-cosmic-white hover:bg-red-500/20 hover:text-red-400 border border-white/10'
                  }`}
                >
                  Trigger 100-Year Storm
                </button>
                <button 
                  onClick={triggerMitigation}
                  disabled={simState !== 'flooding'}
                  className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all flex items-center gap-2 ${
                    simState === 'mitigated' 
                      ? 'bg-orange-energy/20 text-orange-energy border border-orange-energy/30 animate-pulse' 
                      : simState === 'flooding'
                        ? 'bg-orange-energy text-space-black hover:bg-orange-energy/90 cursor-pointer shadow-lg shadow-orange-energy/25'
                        : 'bg-white/5 text-cosmic-white/30 border border-white/10 cursor-not-allowed'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" /> Deploy AI Sluices
                </button>
              </div>
            </div>

          </div>

          {/* Column 2: Dashboard Feed & Alert (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Telemetry Metrics Panel */}
            <div className="p-6 rounded-2xl glass-premium border border-white/5 flex flex-col gap-4">
              <h3 className="text-xs font-mono tracking-widest text-cosmic-white/40 uppercase">
                SENSOR TELEMETRY DATA
              </h3>
              
              {/* Metric 1 */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded bg-white/5">
                    <CloudRain className="w-4 h-4 text-electric-blue" />
                  </div>
                  <span className="text-sm text-cosmic-white/70 font-mono">Precipitation Rate</span>
                </div>
                <div className="text-right font-mono">
                  <div className={`text-lg font-bold ${simState === 'flooding' ? 'text-red-400' : 'text-cosmic-white'}`}>
                    {precipitation.toFixed(1)} <span className="text-xs text-cosmic-white/40">mm/h</span>
                  </div>
                </div>
              </div>

              {/* Metric 2 */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded bg-white/5">
                    <Waves className="w-4 h-4 text-orange-energy" />
                  </div>
                  <span className="text-sm text-cosmic-white/70 font-mono">Drainage Fill Margin</span>
                </div>
                <div className="text-right font-mono">
                  <div className={`text-lg font-bold ${capacityRatio > 80 ? 'text-red-400' : 'text-cosmic-white'}`}>
                    {Math.round(capacityRatio)}% <span className="text-xs text-cosmic-white/40">filled</span>
                  </div>
                </div>
              </div>

              {/* Metric 3 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded bg-white/5">
                    <Activity className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-sm text-cosmic-white/70 font-mono">Smart Outflow Rate</span>
                </div>
                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-cosmic-white">
                    {Math.round(outflowRate)} <span className="text-xs text-cosmic-white/40">m³/s</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Smart Citizen App Notification */}
            <div className="p-6 rounded-2xl glass-premium border border-white/5 flex flex-col gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-energy/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 text-xs font-mono text-cosmic-white/40">
                <Smartphone className="w-4 h-4 text-orange-energy" />
                CITIZEN EARLY WARNING SYSTEM (CELL BROADCAST API)
              </div>

              {/* Live iPhone Alert Mockup */}
              <div className="bg-black/50 p-4 rounded-xl border border-white/10 flex gap-3.5 items-start">
                <div className="p-2.5 rounded-full bg-orange-energy/10 border border-orange-energy/30 text-orange-energy flex-shrink-0 animate-bounce">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-orange-energy font-bold uppercase tracking-wider">FLOOD WARNING</span>
                    <span className="text-[10px] text-cosmic-white/30 font-mono">NOW</span>
                  </div>
                  <h4 className="text-xs font-bold text-cosmic-white">M87 FloodSense Notification</h4>
                  <p className="text-[11px] text-cosmic-white/60 leading-relaxed">
                    Severe drainage overflow predicted in <span className="text-orange-energy font-medium">Lekki Phase 1 Sector-C</span> in 45 minutes. AI Smart sluice gates deploying. Stay indoors and avoid underpasses.
                  </p>
                </div>
              </div>

              {/* Citizen App Stats */}
              <div className="grid grid-cols-2 gap-4 mt-2 font-mono text-xs">
                <div className="p-3 rounded bg-white/[0.02] border border-white/5">
                  <div className="text-cosmic-white/40 mb-1 text-[10px] tracking-wider uppercase">Lead Time</div>
                  <div className="text-sm font-bold text-cosmic-white">45 MINS ADVANCE</div>
                </div>
                <div className="p-3 rounded bg-white/[0.02] border border-white/5">
                  <div className="text-cosmic-white/40 mb-1 text-[10px] tracking-wider uppercase">Dispatch Target</div>
                  <div className="text-sm font-bold text-cosmic-white">3.4M CITIZENS</div>
                </div>
              </div>

            </div>

            {/* AI Sovereign Cloud Certification */}
            <div className="p-5 rounded-2xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/10 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-orange-energy/15 text-orange-energy flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-mono font-bold tracking-wider text-orange-energy uppercase">Sovereign State Security</h4>
                <p className="text-xs text-cosmic-white/60 leading-relaxed font-sans">
                  Deployed locally on high-security enterprise edge clouds to ensure complete data sovereignty and uptime during nationwide infrastructure disruptions.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
