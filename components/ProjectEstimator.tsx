'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, 
  Bot, 
  Globe, 
  Smartphone, 
  Cpu, 
  ShieldCheck, 
  Check, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  Layers, 
  Server,
  Zap,
  CheckCircle2
} from 'lucide-react';

interface TechOption {
  id: string;
  name: string;
  category: string;
  icon: any;
  baseWeeks: number;
  description: string;
}

const TECH_OPTIONS: TechOption[] = [
  {
    id: 'ai-agents',
    name: 'Custom AI & Multi-Agent System',
    category: 'Intelligence',
    icon: Bot,
    baseWeeks: 3,
    description: 'Fine-tuned LLM, LangGraph autonomous workflows & RAG vector search'
  },
  {
    id: 'web-platform',
    name: 'Next.js 15 Web Platform / SaaS',
    category: 'Full-Stack',
    icon: Globe,
    baseWeeks: 4,
    description: 'Ultra-fast React 19 web app with real-time sync, auth & Stripe integration'
  },
  {
    id: 'mobile-app',
    name: 'Native Mobile App (iOS & Android)',
    category: 'Mobile',
    icon: Smartphone,
    baseWeeks: 4,
    description: '120fps fluid mobile app with on-device AI & offline-first SQLite sync'
  },
  {
    id: 'iot-mesh',
    name: 'IoT Mesh & Smart Hardware Telemetry',
    category: 'Infrastructure',
    icon: Cpu,
    baseWeeks: 4,
    description: 'Sensor mesh, 3D digital twin map & real-time telemetry streaming'
  },
  {
    id: 'airgapped-security',
    name: 'Air-Gapped & Sovereign Security Tier',
    category: 'Security',
    icon: ShieldCheck,
    baseWeeks: 2,
    description: '100% on-premises deployment, zero data egress, defense-grade encryption'
  }
];

export default function ProjectEstimator() {
  const [selectedTechs, setSelectedTechs] = useState<string[]>(['ai-agents', 'web-platform']);
  const [scale, setScale] = useState<'mvp' | 'growth' | 'enterprise'>('growth');
  const [timelineSpeed, setTimelineSpeed] = useState<'standard' | 'accelerated'>('accelerated');
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const toggleTech = (id: string) => {
    if (selectedTechs.includes(id)) {
      if (selectedTechs.length > 1) {
        setSelectedTechs(selectedTechs.filter(t => t !== id));
      }
    } else {
      setSelectedTechs([...selectedTechs, id]);
    }
  };

  // Compute estimated timeline
  const baseTotalWeeks = selectedTechs.reduce((acc, currId) => {
    const opt = TECH_OPTIONS.find(o => o.id === currId);
    return acc + (opt ? opt.baseWeeks : 2);
  }, 0);

  const scaleMultiplier = scale === 'mvp' ? 0.75 : scale === 'growth' ? 1.0 : 1.4;
  const speedMultiplier = timelineSpeed === 'accelerated' ? 0.75 : 1.0;
  const totalWeeks = Math.max(3, Math.round(baseTotalWeeks * scaleMultiplier * speedMultiplier));

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section id="estimator" className="py-24 relative overflow-hidden bg-slate-900/5 dark:bg-[#070710] border-t border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[400px] bg-orange-energy/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-widest uppercase">
            <Calculator className="w-3.5 h-3.5" />
            Interactive Scope &amp; Architecture Builder
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
            Estimate Your System Architecture
          </h2>
          <p className="text-sm md:text-base text-cosmic-white/70">
            Select your target technological stack to calculate sprint delivery schedules and generate an architectural blueprint.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Stack & Scale Configuration (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Select Platforms */}
            <div className="p-6 md:p-8 rounded-3xl bg-white/80 dark:bg-space-black/70 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-orange-energy font-bold">
                  [STEP 1: SELECT PLATFORMS &amp; CAPABILITIES]
                </span>
                <span className="text-xs font-mono text-cosmic-white/60">
                  {selectedTechs.length} Selected
                </span>
              </div>

              <div className="space-y-3">
                {TECH_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const isChecked = selectedTechs.includes(opt.id);
                  return (
                    <div
                      key={opt.id}
                      onClick={() => toggleTech(opt.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                        isChecked
                          ? 'bg-orange-energy/10 border-orange-energy/50 dark:bg-orange-energy/15 shadow-sm'
                          : 'bg-slate-100/50 dark:bg-white/[0.02] border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20'
                      }`}
                    >
                      <div className={`p-2.5 rounded-xl mt-0.5 shrink-0 ${isChecked ? 'bg-orange-energy text-white dark:text-space-black' : 'bg-slate-200 dark:bg-white/5 text-cosmic-white/60'}`}>
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold font-display text-cosmic-white">{opt.name}</h4>
                          <span className="text-[10px] font-mono text-orange-energy uppercase tracking-wider">{opt.category}</span>
                        </div>
                        <p className="text-xs text-cosmic-white/70 font-sans">{opt.description}</p>
                      </div>

                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 transition-colors ${
                        isChecked ? 'bg-orange-energy border-orange-energy text-white dark:text-space-black' : 'border-slate-300 dark:border-white/20'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Deployment Scale & Delivery Speed */}
            <div className="p-6 md:p-8 rounded-3xl bg-white/80 dark:bg-space-black/70 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg space-y-6">
              
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-orange-energy font-bold">
                  [STEP 2: TARGET SCALE]
                </span>
                
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'mvp', title: 'Targeted MVP', desc: 'Fast core prototype' },
                    { id: 'growth', title: 'Scale Platform', desc: 'Multi-tenant high traffic' },
                    { id: 'enterprise', title: 'Sovereign Hub', desc: 'Defense & enterprise grade' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setScale(item.id as any)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        scale === item.id
                          ? 'bg-orange-energy text-white dark:text-space-black border-orange-energy font-bold shadow-md'
                          : 'bg-slate-100/50 dark:bg-white/[0.02] border-slate-200 dark:border-white/5 text-cosmic-white/70 hover:text-cosmic-white'
                      }`}
                    >
                      <div className="text-xs font-mono font-bold uppercase">{item.title}</div>
                      <div className={`text-[10px] mt-1 ${scale === item.id ? 'opacity-90' : 'text-cosmic-white/50'}`}>
                        {item.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-white/5">
                <span className="text-xs font-mono uppercase tracking-wider text-orange-energy font-bold">
                  [STEP 3: SPRINT PACING]
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setTimelineSpeed('accelerated')}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      timelineSpeed === 'accelerated'
                        ? 'bg-orange-energy text-white dark:text-space-black border-orange-energy font-bold'
                        : 'bg-slate-100/50 dark:bg-white/[0.02] border-slate-200 dark:border-white/5 text-cosmic-white/70'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono font-bold">Accelerated Sprint</div>
                      <div className="text-[10px] opacity-80">Dedicated parallel teams</div>
                    </div>
                    <Zap className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setTimelineSpeed('standard')}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      timelineSpeed === 'standard'
                        ? 'bg-orange-energy text-white dark:text-space-black border-orange-energy font-bold'
                        : 'bg-slate-100/50 dark:bg-white/[0.02] border-slate-200 dark:border-white/5 text-cosmic-white/70'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono font-bold">Standard Roadmap</div>
                      <div className="text-[10px] opacity-80">Sequential milestone delivery</div>
                    </div>
                    <Clock className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Calculated Blueprint Summary & Action (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            <div className="p-8 rounded-3xl bg-white/80 dark:bg-space-black/70 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-orange-energy uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Architecture Estimate
                </span>
                <span className="text-[10px] font-mono text-emerald-500 font-bold">[READY TO SCOPE]</span>
              </div>

              {/* Delivery Timeline Big Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-orange-energy/15 to-purple-500/10 border border-orange-energy/30 space-y-2">
                <span className="text-[10px] font-mono text-cosmic-white/60 uppercase">Estimated Delivery Timeline</span>
                <div className="text-4xl font-bold font-display text-cosmic-white flex items-baseline gap-2">
                  <span>~{totalWeeks} Weeks</span>
                  <span className="text-xs font-mono text-orange-energy">({Math.round(totalWeeks / 4 * 10) / 10} Months)</span>
                </div>
                <p className="text-xs text-cosmic-white/70 font-sans">
                  Includes full UI/UX design, core engineering, security hardening, cloud deployment &amp; App Store / Play Store rollout.
                </p>
              </div>

              {/* Included Stack Items */}
              <div className="space-y-2.5">
                <span className="text-xs font-mono text-cosmic-white/60 uppercase tracking-wider font-bold">
                  Included Architecture Components:
                </span>
                <div className="space-y-2">
                  {selectedTechs.map((techId) => {
                    const item = TECH_OPTIONS.find(t => t.id === techId);
                    if (!item) return null;
                    return (
                      <div key={techId} className="flex items-center justify-between text-xs font-mono p-2 rounded-xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                        <span className="text-cosmic-white font-medium">{item.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Instant Proposal Form */}
              {submitted ? (
                <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <div className="text-sm font-bold font-display text-cosmic-white">Blueprint Request Received</div>
                  <p className="text-xs text-cosmic-white/70">
                    Our lead architect will contact {email} within 4 hours with a comprehensive engineering specification.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleProposalSubmit} className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-cosmic-white/60 uppercase">
                      Email to receive full specification &amp; quote:
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="executive@organization.com"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-xs font-mono text-cosmic-white focus:outline-none focus:border-orange-energy"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all shadow-lg shadow-orange-energy/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Receive Architectural Blueprint <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

            </div>

            {/* Direct Consultation Link */}
            <div className="p-4 text-center">
              <a
                href="/contact"
                className="text-xs font-mono text-orange-energy hover:underline uppercase tracking-wider"
              >
                Or schedule a private briefing with our engineering leadership →
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
