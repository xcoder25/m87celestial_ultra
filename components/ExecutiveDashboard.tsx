'use client';

import { useState, useEffect } from 'react';
import { 
  Tv, 
  Activity, 
  Cpu, 
  AlertTriangle, 
  TrendingUp, 
  Server, 
  Play, 
  Pause, 
  RefreshCw,
  Search,
  CheckCircle,
  Database
} from 'lucide-react';

interface LogMessage {
  time: string;
  source: string;
  message: string;
  type: 'nominal' | 'alert' | 'action';
}

export default function ExecutiveDashboard() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [deviceUptime, setDeviceUptime] = useState(99.992);
  const [alertsCount, setAlertsCount] = useState(0);
  const [liveThroughput, setLiveThroughput] = useState(1485); // L/s
  const [telemetryLogs, setTelemetryLogs] = useState<LogMessage[]>([
    { time: '18:48:02', source: 'SYS-CORE', message: 'Sovereign private cloud nodes synchronized.', type: 'nominal' },
    { time: '18:48:10', source: 'FLD-SEN-12', message: 'Water displacement telemetry matching model slope.', type: 'nominal' },
    { time: '18:48:18', source: 'CV-TRAFFIC', message: 'Apapa Lane-B obstruction localized. Tow dispatched.', type: 'action' },
    { time: '18:48:22', source: 'GRID-ABUJA', message: 'Thermal core sub-station re-route successful.', type: 'nominal' }
  ]);

  // Generate live coordinate data for the chart path
  const [chartData, setChartData] = useState<number[]>([40, 45, 38, 55, 62, 48, 70, 75, 68, 85, 92, 88]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // Rotate chart data (keep 12 points)
      setChartData(prev => {
        const next = [...prev.slice(1)];
        // Add random walk with boundaries
        const last = prev[prev.length - 1];
        const change = (Math.random() - 0.48) * 12;
        const value = Math.max(20, Math.min(100, Math.round(last + change)));
        next.push(value);
        return next;
      });

      // Fluctuate throughput
      setLiveThroughput(prev => Math.round(prev + (Math.random() - 0.5) * 45));

      // Fluctuate uptime
      setDeviceUptime(prev => {
        const change = (Math.random() - 0.5) * 0.002;
        return Math.max(99.985, Math.min(100, prev + change));
      });

      // Occasional random log entry
      if (Math.random() > 0.6) {
        const sources = ['FLD-LEKKI', 'CV-PORT', 'GRID-SUB', 'SOV-CLOUD', 'CELL-API'];
        const msgs = [
          'Precipitation gradient curve optimized (+1.2%).',
          'Automated vessel berth collision corridor cleared.',
          'Sovereign cluster self-healing backup verified.',
          'Cell Broadcast API warning packet successfully dispatched.',
          'Edge video stream frame drops stabilized (<0.02%).'
        ];
        const types: ('nominal' | 'alert' | 'action')[] = ['nominal', 'action', 'alert'];
        const randSource = sources[Math.floor(Math.random() * sources.length)];
        const randMsg = msgs[Math.floor(Math.random() * msgs.length)];
        const randType = types[Math.floor(Math.random() * types.length)];
        
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];

        if (randType === 'alert') {
          setAlertsCount(prev => prev + 1);
        }

        setTelemetryLogs(prev => {
          const next = [
            { time: timeStr, source: randSource, message: randMsg, type: randType },
            ...prev.slice(0, 5) // Keep last 6 logs
          ];
          return next;
        });
      }

    }, 2000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Convert raw values into an SVG path
  const generateSvgPath = () => {
    const width = 500;
    const height = 140;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    const points = chartData.map((val, idx) => {
      const x = padding + (idx / (chartData.length - 1)) * chartWidth;
      // Invert Y because SVG coordinates are top-down
      const y = padding + chartHeight - (val / 100) * chartHeight;
      return `${x},${y}`;
    });

    return `M ${points.join(' L ')}`;
  };

  // Convert raw values to area SVG path (with solid orange fill)
  const generateSvgAreaPath = () => {
    const width = 500;
    const height = 140;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    const points = chartData.map((val, idx) => {
      const x = padding + (idx / (chartData.length - 1)) * chartWidth;
      const y = padding + chartHeight - (val / 100) * chartHeight;
      return `${x},${y}`;
    });

    // Start bottom-left, draw line, close path at bottom-right
    return `M ${padding},${height - padding} L ${points.join(' L ')} L ${width - padding},${height - padding} Z`;
  };

  return (
    <section id="executive-dashboard" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none animate-slow-pulse" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono mb-4 tracking-wider uppercase">
            <Tv className="w-3.5 h-3.5" /> REAL-TIME MONITORING
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white mb-4">
            Executive Command Suite
          </h2>
          <p className="text-cosmic-white/60 max-w-2xl mx-auto font-sans text-base md:text-lg">
            This high-integrity GIS &amp; IoT cockpit allows municipal directors and corporate executives to track system warnings, evaluate sensor health, and trigger manual remote override valves.
          </p>
        </div>

        {/* Curved Floating Monitor Simulation (Glassmorphism + Subtle Glow) */}
        <div className="relative max-w-5xl mx-auto p-4 md:p-6 rounded-3xl bg-white/90 dark:bg-[#0c0c16]/90 backdrop-blur-2xl border border-slate-200/90 dark:border-white/10 shadow-[0_15px_40px_rgba(79,70,229,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_80px_rgba(255,122,26,0.05)] overflow-hidden">
          
          {/* Subtle horizontal curved light flare reflection on top */}
          <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-orange-energy/35 to-transparent" />
          
          {/* Interactive Screen Dashboard Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center border-b border-slate-200/80 dark:border-white/5 pb-4 mb-6 gap-4 font-mono">
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-white/5 rounded border border-slate-200 dark:border-white/10 text-xs font-bold text-cosmic-white/80">
                <Database className="w-3.5 h-3.5 text-orange-energy animate-pulse" />
                SOVEREIGN DATABASE CONNECTED
              </div>
              <div className="text-[10px] text-cosmic-white/50 uppercase tracking-widest hidden md:block">
                REF_ID: M87-OS-V4.2.1-LIVE
              </div>
            </div>

            {/* Simulated Live status and controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-cosmic-white/70">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse inline-block" />
                LIVE STREAMING
              </div>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1.5 rounded bg-slate-100 dark:bg-white/5 hover:bg-orange-energy hover:text-white dark:hover:text-space-black transition-all cursor-pointer text-cosmic-white border border-slate-200 dark:border-white/10"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>

          </div>

          {/* Interactive Dashboard Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Live SVG Telemetry Chart (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between p-5 rounded-2xl bg-slate-100/90 dark:bg-black/40 border border-slate-200/80 dark:border-white/5 relative overflow-hidden">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xs font-mono text-cosmic-white/40 uppercase tracking-widest mb-1">
                      HYDRAULIC THROUGHPUT &amp; CAPACITY SENSORS
                    </h3>
                    <div className="text-2xl font-bold font-display text-cosmic-white">
                      {liveThroughput.toLocaleString()} <span className="text-xs text-cosmic-white/40 font-mono">L/s Flow Stream</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-green-400">
                    <TrendingUp className="w-4 h-4" />
                    +1.4% (5m)
                  </div>
                </div>

                {/* Animated Line Chart SVG */}
                <div className="relative h-[160px] w-full flex items-center justify-center bg-black/25 rounded-xl border border-white/[0.02] p-2 overflow-hidden">
                  
                  {/* Grid Lines Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-10">
                    <div className="h-[1px] w-full bg-cosmic-white" />
                    <div className="h-[1px] w-full bg-cosmic-white" />
                    <div className="h-[1px] w-full bg-cosmic-white" />
                    <div className="h-[1px] w-full bg-cosmic-white" />
                  </div>

                  <svg viewBox="0 0 500 140" className="w-full h-full text-orange-energy">
                    {/* Linear gradient definitions */}
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#FF7A1A" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Gradient Area */}
                    <path d={generateSvgAreaPath()} fill="url(#areaGrad)" />

                    {/* Active Line */}
                    <path 
                      d={generateSvgPath()} 
                      fill="none" 
                      stroke="#FF7A1A" 
                      strokeWidth="2.5" 
                      strokeLinecap="round"
                    />

                    {/* Pulsing endpoint marker */}
                    <circle 
                      cx={generateSvgPath().split(',').slice(-2)[0].split(' ').slice(-1)[0]}
                      cy={generateSvgPath().split(',').slice(-1)[0]}
                      r="5"
                      fill="#FFBF69"
                      className="animate-ping"
                    />
                  </svg>
                </div>
              </div>

              {/* Summary Stats Footer inside charts */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4 mt-6 font-mono text-xs">
                <div>
                  <div className="text-cosmic-white/40 text-[9px] uppercase tracking-widest mb-1">SOVEREIGN CORE LOAD</div>
                  <div className="text-cosmic-white font-bold">12.4% CPU</div>
                </div>
                <div>
                  <div className="text-cosmic-white/40 text-[9px] uppercase tracking-widest mb-1">SENSORS ON-GRID</div>
                  <div className="text-cosmic-white font-bold">42,401 ONLINE</div>
                </div>
                <div>
                  <div className="text-cosmic-white/40 text-[9px] uppercase tracking-widest mb-1">LATENCY RATIO</div>
                  <div className="text-green-400 font-bold">12ms CORE</div>
                </div>
              </div>

            </div>

            {/* Live Logs feed / Active warnings (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-black/40 border border-white/5 font-mono">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h3 className="text-xs text-cosmic-white/40 uppercase tracking-widest">
                    ACTIVE TELEMETRY LOG
                  </h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-orange-energy">
                    <Activity className="w-3 h-3 text-orange-energy animate-pulse" />
                    STREAM_LINK_SECURE
                  </div>
                </div>

                {/* Simulated Log output list */}
                <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                  {telemetryLogs.map((log, index) => (
                    <div 
                      key={index}
                      className="p-2.5 rounded bg-white/[0.02] border border-white/[0.05] flex justify-between items-start text-[11px] gap-2.5 leading-normal select-none"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-cosmic-white/30 font-bold">{log.time}</span>
                          <span className={`px-1 rounded text-[8px] font-bold ${
                            log.type === 'alert' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                            log.type === 'action' ? 'bg-orange-energy/10 text-orange-energy border border-orange-energy/20' :
                            'bg-white/5 text-cosmic-white/60'
                          }`}>
                            {log.source}
                          </span>
                        </div>
                        <p className="text-cosmic-white/70 font-sans">{log.message}</p>
                      </div>
                      
                      {/* Stat indicator */}
                      <div>
                        {log.type === 'alert' ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                        ) : log.type === 'action' ? (
                          <RefreshCw className="w-3.5 h-3.5 text-orange-energy animate-spin" style={{ animationDuration: '4s' }} />
                        ) : (
                          <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simulated Diagnostic Dashboard Controller */}
              <div className="mt-6 pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                  <div className="text-cosmic-white/40 mb-0.5 text-[9px] uppercase tracking-widest">SOVEREIGN CLOUD UPTIME</div>
                  <div className="text-sm font-bold text-cosmic-white">{deviceUptime.toFixed(3)}%</div>
                </div>
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                  <div className="text-cosmic-white/40 mb-0.5 text-[9px] uppercase tracking-widest font-bold text-red-400">MODEL RE-CALIBRATIONS</div>
                  <div className="text-sm font-bold text-red-400">{alertsCount} ISSUES LOCKED</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
