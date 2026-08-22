'use client';

import { useState, useEffect } from 'react';
import { 
  Building2, 
  Mail, 
  Phone, 
  Download, 
  Calendar, 
  ShieldCheck, 
  Sparkles,
  MapPin,
  CheckCircle2,
  FileDown,
  Bot,
  Globe,
  Smartphone,
  Cpu
} from 'lucide-react';
import { subscribeSiteConfig, DEFAULT_SITE_CONFIG } from '@/lib/firestore';
import type { SiteConfig } from '@/lib/firestore';

interface ContactNode {
  city: string;
  region: string;
  address: string;
  phone: string;
  coords: string;
}

export default function ContactSection() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  const officeNodes: ContactNode[] = [
    {
      city: 'Lagos',
      region: 'West Africa Office',
      address: siteConfig.lagosAddress || DEFAULT_SITE_CONFIG.lagosAddress,
      phone: siteConfig.phone || DEFAULT_SITE_CONFIG.phone,
      coords: '6.4281° N, 3.4219° E',
    },
    {
      city: 'Abu Dhabi',
      region: 'Gulf & Energy Node',
      address: siteConfig.abuDhabiAddress || DEFAULT_SITE_CONFIG.abuDhabiAddress,
      phone: '+971 (2) 612-8700',
      coords: '24.5025° N, 54.3881° E',
    },
    {
      city: 'London',
      region: 'European Operations Node',
      address: 'One Canada Square, Canary Wharf, London, UK',
      phone: '+44 (20) 7183-8700',
      coords: '51.5048° N, 0.0195° W',
    }
  ];

  const [selectedOffice, setSelectedOffice] = useState<ContactNode>(officeNodes[0]);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const unsub = subscribeSiteConfig((cfg) => {
      setSiteConfig(cfg);
      setSelectedOffice(prev => ({
        ...prev,
        address: prev.city === 'Lagos' ? (cfg.lagosAddress || prev.address) : prev.city === 'Abu Dhabi' ? (cfg.abuDhabiAddress || prev.address) : prev.address,
        phone: prev.city === 'Lagos' ? (cfg.phone || prev.phone) : prev.phone,
      }));
    });
    return () => unsub();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    org: '',
    email: '',
    interest: 'ai_apps',
    timeline: 'accelerated',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Save to Firestore contact_submissions collection
    try {
      const { saveContactSubmission } = await import('@/lib/firestore');
      await saveContactSubmission({
        name: formData.name,
        email: formData.email,
        agency: formData.org || 'Independent / Partner',
        systemInterest: `${formData.interest} [Timeline: ${formData.timeline}]`,
        message: formData.notes || 'No extra notes provided.',
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        isRead: false,
      });
    } catch (err) {
      console.error('Failed to save contact submission to Firestore:', err);
    }

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', org: '', email: '', interest: 'ai_apps', timeline: 'accelerated', notes: '' });
    }, 4000);
  };

  const triggerDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      if (siteConfig.whitepaperUrl) {
        window.open(siteConfig.whitepaperUrl, '_blank');
      } else {
        alert('Downloading default: ' + (siteConfig.whitepaperTitle || 'M87_Celestial_Technology_Architecture_2026.pdf'));
      }
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono mb-4 tracking-wider uppercase">
            <Building2 className="w-3.5 h-3.5" /> SECURE EXECUTIVE CHANNEL
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white mb-4">
            Initiate Engineering Engagement
          </h2>
          <p className="text-cosmic-white/70 max-w-2xl mx-auto font-sans text-base md:text-lg">
            Connect directly with M87 principal engineers to scope custom AI models, high-velocity web platforms, mobile apps, or sovereign hardware deployments.
          </p>
        </div>

        {/* Form and Office Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Contact Form (7 cols) */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 shadow-lg flex flex-col justify-between relative overflow-hidden">
            
            <div className="space-y-6">
              
              <div className="flex items-center gap-2 text-xs font-mono text-orange-energy uppercase tracking-widest border-b border-slate-200/80 dark:border-white/5 pb-4 font-bold">
                <Calendar className="w-4 h-4 text-orange-energy" /> 
                Schedule an Engineering Briefing
              </div>

              {formSubmitted ? (
                <div className="p-8 rounded-2xl bg-orange-energy/5 border border-orange-energy/30 flex flex-col items-center text-center space-y-4 animate-[fadeIn_0.4s_ease-out]">
                  <div className="p-4 rounded-full bg-orange-energy/10 border border-orange-energy/30 text-orange-energy">
                    <CheckCircle2 className="w-10 h-10 animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-display font-bold text-cosmic-white">BRIEFING REQUEST CONFIRMED</h4>
                    <p className="text-sm text-cosmic-white/70 leading-relaxed max-w-sm">
                      Our lead systems architect will review your project specification and reach out within 4 business hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Full Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Dr. Olufemi Martins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all font-mono"
                      />
                    </div>
                    {/* Organization */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Company / Organization</label>
                      <input 
                        type="text" 
                        placeholder="Global Technologies Group"
                        value={formData.org}
                        onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Official Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="executive@organization.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all font-mono"
                    />
                  </div>

                  {/* Area of Interest */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Primary Platform Domain</label>
                      <select 
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all cursor-pointer font-sans"
                      >
                        <option value="ai_apps" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Autonomous AI Apps &amp; Multi-Agent Systems</option>
                        <option value="web_platforms" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Next.js 15 Web Platform / SaaS</option>
                        <option value="mobile_apps" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Native Mobile Apps (iOS &amp; Android)</option>
                        <option value="iot_smart_cities" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">IoT Mesh &amp; Spatial Digital Twins</option>
                        <option value="floodsense" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">FloodSense™ Flash Flood AI</option>
                        <option value="airgapped_defense" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Air-Gapped Sovereign Security</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Target Timeline Pacing</label>
                      <select 
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all cursor-pointer font-sans"
                      >
                        <option value="accelerated" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Accelerated Sprint (4-6 Weeks)</option>
                        <option value="standard" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Standard Roadmap (8-12 Weeks)</option>
                        <option value="enterprise" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Multi-Phase Enterprise Scope</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Project Architecture Brief</label>
                    <textarea 
                      rows={4}
                      placeholder="Outline your target system requirements, users, scale, or deployment constraints..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all font-sans"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-orange-energy text-white dark:text-space-black text-xs font-mono uppercase font-bold tracking-wider hover:bg-orange-energy/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-energy/20"
                  >
                    <ShieldCheck className="w-4 h-4" /> Submit Architecture Briefing Request
                  </button>

                </form>
              )}

            </div>

          </div>

          {/* Column 2: Global Nodes & Tech Briefing Deck (5 cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Global Node Switcher */}
            <div className="p-8 rounded-3xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 shadow-lg space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-orange-energy font-bold flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Global Sovereign Nodes
                </span>
                <span className="text-[10px] font-mono text-emerald-500 font-bold">[ALL NODES ONLINE]</span>
              </div>

              {/* Node Buttons */}
              <div className="grid grid-cols-3 gap-2">
                {officeNodes.map((node) => (
                  <button
                    key={node.city}
                    onClick={() => setSelectedOffice(node)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      selectedOffice.city === node.city
                        ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-md'
                        : 'bg-slate-100/70 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-cosmic-white/70 hover:text-cosmic-white'
                    }`}
                  >
                    {node.city}
                  </button>
                ))}
              </div>

              {/* Selected Node Details */}
              <div className="p-5 rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold font-display text-cosmic-white">{selectedOffice.region}</span>
                  <span className="text-[10px] font-mono text-orange-energy">{selectedOffice.coords}</span>
                </div>
                <p className="text-xs text-cosmic-white/70 font-sans">{selectedOffice.address}</p>
                <div className="text-xs font-mono text-cosmic-white font-bold flex items-center gap-2 pt-1 border-t border-slate-200 dark:border-white/5">
                  <Phone className="w-3.5 h-3.5 text-orange-energy" /> {selectedOffice.phone}
                </div>
              </div>

            </div>

            {/* Capability Deck Download Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-orange-energy/15 via-purple-500/10 to-transparent border border-orange-energy/30 backdrop-blur-xl shadow-lg space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-orange-energy uppercase tracking-wider font-bold">
                  [ENTERPRISE DOSSIER]
                </span>
                <h4 className="text-lg font-bold font-display text-cosmic-white">
                  {siteConfig.whitepaperTitle || 'M87 Engineering Architecture Whitepaper 2026'}
                </h4>
                <p className="text-xs text-cosmic-white/70">
                  Comprehensive 48-page technical dossier covering LLM pipelines, Next.js edge caching benchmarks, and FloodSense sensor telemetry specs.
                </p>
              </div>

              <button
                onClick={triggerDownload}
                disabled={isDownloading}
                className="w-full py-3.5 rounded-2xl bg-white dark:bg-white/10 hover:bg-orange-energy dark:hover:bg-orange-energy hover:text-white dark:hover:text-space-black border border-slate-300 dark:border-white/20 text-cosmic-white text-xs font-mono uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {isDownloading ? (
                  <>
                    <span className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
                    Generating Secure PDF...
                  </>
                ) : (
                  <>
                    <FileDown className="w-4 h-4 text-orange-energy" />
                    Download Technical Dossier (PDF)
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
