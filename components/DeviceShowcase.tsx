'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, 
  Monitor, 
  Terminal, 
  Sparkles, 
  Bot, 
  TrendingUp, 
  ShieldCheck, 
  Activity, 
  Wifi, 
  Battery, 
  Cpu, 
  ArrowUpRight, 
  Fingerprint, 
  Layers, 
  Zap, 
  CloudRain,
  Eye,
  CheckCircle2,
  Sliders,
  Send
} from 'lucide-react';

export default function DeviceShowcase() {
  const [activeDevice, setActiveDevice] = useState<'mobile' | 'desktop' | 'terminal'>('mobile');
  const [mobileTab, setMobileTab] = useState<'ai-chat' | 'fintech' | 'sensors'>('ai-chat');
  const [inputMessage, setInputMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'user', text: 'Analyze Q3 regional sensor anomalies and forecast alert risks.' },
    { sender: 'ai', text: 'Processing 42,000 edge nodes. Detected 2 high-risk water table variances in District 4. Recommended action: Pre-alert drainage dispatch.' }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    setInputMessage('');
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev, 
        { 
          sender: 'ai', 
          text: `Neural Agent executed analysis for "${userText}". Model confidence: 99.4%. Live pipeline synced with sovereign cluster.` 
        }
      ]);
    }, 600);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#080812] border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-orange-energy/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-widest uppercase">
            <Layers className="w-3.5 h-3.5" />
            Cross-Platform Engineering
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
            Built for Every Screen, Device &amp; Edge
          </h2>
          <p className="text-sm md:text-base text-cosmic-white/70">
            From fluid iOS &amp; Android native apps to high-velocity Next.js enterprise web platforms and industrial edge telemetry systems.
          </p>

          {/* Device Switcher Tabs */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-md shadow-sm mt-4">
            <button
              onClick={() => setActiveDevice('mobile')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeDevice === 'mobile'
                  ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-md shadow-orange-energy/20'
                  : 'text-cosmic-white/70 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <Smartphone className="w-4 h-4" /> Native Mobile App (iOS/Android)
            </button>

            <button
              onClick={() => setActiveDevice('desktop')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeDevice === 'desktop'
                  ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-md shadow-orange-energy/20'
                  : 'text-cosmic-white/70 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <Monitor className="w-4 h-4" /> Enterprise Web SaaS Platform
            </button>

            <button
              onClick={() => setActiveDevice('terminal')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeDevice === 'terminal'
                  ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-md shadow-orange-energy/20'
                  : 'text-cosmic-white/70 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <Terminal className="w-4 h-4" /> Edge Hardware &amp; Telemetry
            </button>
          </div>
        </div>

        {/* Dynamic Device Container */}
        <div className="flex justify-center items-center pt-4">
          <AnimatePresence mode="wait">
            
            {/* DEVICE 1: MOBILE APP FRAME (iPhone 16 Pro Style) */}
            {activeDevice === 'mobile' && (
              <motion.div
                key="mobile"
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full max-w-sm"
              >
                {/* Smartphone Device Shell */}
                <div className="relative mx-auto rounded-[48px] bg-slate-900 dark:bg-[#0d0d16] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4)] border-4 border-slate-700/80 dark:border-slate-800">
                  
                  {/* Dynamic Island / Speaker Notch */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-30 flex items-center justify-between px-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
                  </div>

                  {/* Inner Phone Screen Content */}
                  <div className="relative rounded-[36px] bg-[#090b10] text-slate-100 overflow-hidden flex flex-col h-[640px] border border-white/5">
                    
                    {/* Status Bar */}
                    <div className="pt-3 px-6 flex justify-between items-center text-[10px] font-mono text-slate-400 select-none">
                      <span>9:41</span>
                      <div className="flex items-center gap-1.5">
                        <Wifi className="w-3 h-3" />
                        <span className="font-bold text-[9px]">5G</span>
                        <Battery className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* App Header */}
                    <div className="px-5 pt-5 pb-3 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-orange-energy/20 border border-orange-energy/40 flex items-center justify-center text-orange-energy font-bold text-xs">
                          M
                        </div>
                        <div>
                          <div className="text-xs font-bold font-display tracking-tight text-white">M87 Mobile OS</div>
                          <div className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Edge AI Active
                          </div>
                        </div>
                      </div>

                      <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400">
                        <Fingerprint className="w-4 h-4 text-orange-energy" />
                      </div>
                    </div>

                    {/* Mobile Screen Tab Switcher */}
                    <div className="px-4 py-2 bg-white/[0.02] border-b border-white/5 flex gap-1 justify-around text-[10px] font-mono uppercase">
                      <button
                        onClick={() => setMobileTab('ai-chat')}
                        className={`py-1 px-2.5 rounded-lg transition-all ${
                          mobileTab === 'ai-chat' ? 'bg-orange-energy text-slate-950 font-bold' : 'text-slate-400'
                        }`}
                      >
                        AI Copilot
                      </button>
                      <button
                        onClick={() => setMobileTab('fintech')}
                        className={`py-1 px-2.5 rounded-lg transition-all ${
                          mobileTab === 'fintech' ? 'bg-orange-energy text-slate-950 font-bold' : 'text-slate-400'
                        }`}
                      >
                        Telemetry
                      </button>
                      <button
                        onClick={() => setMobileTab('sensors')}
                        className={`py-1 px-2.5 rounded-lg transition-all ${
                          mobileTab === 'sensors' ? 'bg-orange-energy text-slate-950 font-bold' : 'text-slate-400'
                        }`}
                      >
                        Sensors
                      </button>
                    </div>

                    {/* Mobile App Body Content */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-none">
                      
                      {mobileTab === 'ai-chat' && (
                        <div className="space-y-3">
                          {chatMessages.map((msg, i) => (
                            <div
                              key={i}
                              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                            >
                              <div
                                className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                                  msg.sender === 'user'
                                    ? 'bg-orange-energy text-slate-950 font-medium rounded-br-none'
                                    : 'bg-white/10 text-slate-200 border border-white/10 rounded-bl-none'
                                }`}
                              >
                                {msg.text}
                              </div>
                              <span className="text-[9px] font-mono text-slate-500 mt-1">
                                {msg.sender === 'user' ? 'Sent' : 'M87 On-Device Model // 14ms'}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {mobileTab === 'fintech' && (
                        <div className="space-y-3">
                          <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-energy/20 to-purple-500/10 border border-orange-energy/30 space-y-2">
                            <span className="text-[10px] font-mono text-slate-400 uppercase">Live Pipeline Volume</span>
                            <div className="text-2xl font-bold font-display text-white">$4,892,150.00</div>
                            <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                              <TrendingUp className="w-3 h-3" /> +18.4% automated efficiency this week
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
                            <div className="text-xs font-mono text-slate-300 font-bold">Fast Transactions</div>
                            <div className="space-y-1.5 text-[11px] font-mono text-slate-400">
                              <div className="flex justify-between py-1 border-b border-white/5">
                                <span>Edge Consensus Sync</span>
                                <span className="text-emerald-400 font-bold">0.02s</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-white/5">
                                <span>Zero-Knowledge Proof</span>
                                <span className="text-emerald-400 font-bold">Verified</span>
                              </div>
                              <div className="flex justify-between py-1">
                                <span>Air-Gapped Vault State</span>
                                <span className="text-cyan-400 font-bold">Secured</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {mobileTab === 'sensors' && (
                        <div className="space-y-2.5">
                          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                                <CloudRain className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white font-display">Lekki Hydro Radar</div>
                                <div className="text-[10px] font-mono text-slate-400">Normal • 14.2cm</div>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold">99.8% OK</span>
                          </div>

                          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-lg bg-orange-energy/20 text-orange-energy">
                                <Eye className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white font-display">Abu Dhabi Gate Cam</div>
                                <div className="text-[10px] font-mono text-slate-400">60 FPS • Edge Neural</div>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold">LIVE</span>
                          </div>

                          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                                <Cpu className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white font-display">Sovereign Node 04</div>
                                <div className="text-[10px] font-mono text-slate-400">Latency: 11ms</div>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold">ONLINE</span>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Mobile Input Field for Live Interaction */}
                    <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-white/10 flex items-center gap-2">
                      <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Ask on-device AI agent..."
                        className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-energy font-mono"
                      />
                      <button
                        type="submit"
                        className="p-2 rounded-xl bg-orange-energy text-slate-950 hover:bg-orange-energy/90 transition-colors cursor-pointer shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>

                    {/* iPhone Home Indicator Bar */}
                    <div className="pb-2 pt-1 flex justify-center bg-slate-900">
                      <div className="w-24 h-1 rounded-full bg-slate-600" />
                    </div>

                  </div>

                </div>
              </motion.div>
            )}

            {/* DEVICE 2: ENTERPRISE DESKTOP WEB SAAS */}
            {activeDevice === 'desktop' && (
              <motion.div
                key="desktop"
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full max-w-5xl"
              >
                <div className="rounded-3xl bg-[#090c15] border border-slate-800 text-slate-100 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden">
                  
                  {/* Browser Window Bar */}
                  <div className="px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>

                    <div className="px-4 py-1 rounded-full bg-black/40 border border-white/5 text-xs font-mono text-slate-400 flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      https://app.m87intelligence.com/enterprise/command-center
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live Cluster
                    </div>
                  </div>

                  {/* Dashboard Layout */}
                  <div className="grid grid-cols-12 min-h-[480px]">
                    
                    {/* Left Sidebar */}
                    <div className="col-span-3 border-r border-slate-800 p-5 space-y-6 bg-black/20">
                      <div className="flex items-center gap-2 text-sm font-bold font-display text-white">
                        <div className="w-6 h-6 rounded-lg bg-orange-energy flex items-center justify-center text-slate-950 font-mono text-xs">
                          M
                        </div>
                        M87 Cloud OS
                      </div>

                      <div className="space-y-1 text-xs font-mono">
                        <div className="px-3 py-2 rounded-lg bg-orange-energy/15 text-orange-energy font-bold flex items-center justify-between">
                          <span>Autonomous Agents</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-energy text-slate-950">12 Live</span>
                        </div>
                        <div className="px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between">
                          <span>Web Performance</span>
                          <span className="text-[10px] text-emerald-400 font-bold">99.9%</span>
                        </div>
                        <div className="px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between">
                          <span>Mobile API Sync</span>
                          <span className="text-[10px] text-blue-400 font-bold">14ms</span>
                        </div>
                        <div className="px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between">
                          <span>Security Vault</span>
                          <span className="text-[10px] text-emerald-400 font-bold">Air-Gapped</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">Cluster Load</span>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-orange-energy h-full w-[42%]" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">42% GPU utilization</span>
                      </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="col-span-9 p-6 space-y-6">
                      
                      {/* Top Metrics Row */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-slate-800 space-y-1">
                          <span className="text-[10px] font-mono text-slate-400 uppercase">Edge Inference Volume</span>
                          <div className="text-2xl font-bold font-display text-white">1,842,900</div>
                          <span className="text-[10px] font-mono text-emerald-400">+24.5% vs yesterday</span>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-slate-800 space-y-1">
                          <span className="text-[10px] font-mono text-slate-400 uppercase">Global TTFB Latency</span>
                          <div className="text-2xl font-bold font-display text-orange-energy">18.4ms</div>
                          <span className="text-[10px] font-mono text-cyan-400">300+ Edge POPs</span>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-slate-800 space-y-1">
                          <span className="text-[10px] font-mono text-slate-400 uppercase">Threat Mitigations</span>
                          <div className="text-2xl font-bold font-display text-emerald-400">100% Blocked</div>
                          <span className="text-[10px] font-mono text-slate-400">Zero intrusions</span>
                        </div>
                      </div>

                      {/* Interactive Web SaaS Data Visualizer */}
                      <div className="p-5 rounded-2xl bg-white/[0.02] border border-slate-800 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-slate-300 font-bold uppercase tracking-wider">
                            Active AI Pipeline Throughput (Real-Time Next.js Stream)
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400">Live SSE Stream</span>
                        </div>

                        <div className="h-32 flex items-end gap-2 pt-4">
                          {[45, 60, 75, 50, 90, 85, 95, 70, 80, 100, 92, 88, 96, 84, 98, 90, 100, 86, 94, 99].map((height, idx) => (
                            <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                              <div
                                style={{ height: `${height}%` }}
                                className="w-full bg-gradient-to-t from-orange-energy/40 to-orange-energy rounded-t group-hover:from-orange-energy group-hover:to-amber-300 transition-all duration-300"
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              </motion.div>
            )}

            {/* DEVICE 3: EDGE HARDWARE TERMINAL */}
            {activeDevice === 'terminal' && (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full max-w-4xl"
              >
                <div className="rounded-3xl bg-[#040608] border border-emerald-500/30 text-emerald-400 font-mono text-xs shadow-[0_25px_60px_-15px_rgba(16,185,129,0.15)] overflow-hidden">
                  
                  <div className="px-5 py-3.5 bg-emerald-950/40 border-b border-emerald-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs text-emerald-300 uppercase tracking-widest font-bold">
                        M87-EDGE-TELEMETRY // AIR-GAPPED HARDWARE KERNEL v4.2
                      </span>
                    </div>

                    <span className="text-[10px] text-emerald-500">AES-256-GCM ACTIVE</span>
                  </div>

                  <div className="p-6 space-y-2 max-h-[380px] overflow-y-auto leading-relaxed">
                    <p className="text-emerald-500">[02:23:41.104] KERNEL_INIT: LoRaWAN Mesh Array Connected across 1,200 sq km</p>
                    <p className="text-emerald-400">[02:23:41.118] SENSOR_PING: Node #0981 (Lagos Lagoon Buoy 4) - Water: 14.8cm, Salinity: 32ppm, Latency: 9ms</p>
                    <p className="text-emerald-400">[02:23:41.132] SENSOR_PING: Node #0982 (Abu Dhabi Gate Radar 1) - Flow: 420 vehicles/hr, Neural Cam: 60FPS</p>
                    <p className="text-amber-300">[02:23:41.189] AI_PREDICT: Storm front delta detected at 14.8km distance. Predicting runoff peak in 38m.</p>
                    <p className="text-emerald-300">[02:23:41.220] DISPATCH_RELAY: Automated alert dispatched to Municipal Flood Command Center.</p>
                    <p className="text-emerald-500">[02:23:41.280] CLOUD_REPLICATE: Encrypted diff transmitted to central sovereign ledger. Zero data leaks.</p>
                    <p className="text-emerald-200 animate-pulse">[02:23:41.300] ALL EDGE CHANNELS OPTIMAL. LISTENING ON PORT 8088...</p>
                  </div>

                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
