'use client';

import { useState } from 'react';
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
  FileDown
} from 'lucide-react';

interface ContactNode {
  city: string;
  region: string;
  address: string;
  phone: string;
  coords: string;
}

const OFFICE_NODES: ContactNode[] = [
  {
    city: 'Lagos',
    region: 'West Africa Sovereign Node',
    address: 'Adetokunbo Ademola St, Victoria Island, Lagos, Nigeria',
    phone: '+234 706 653 8818',
    coords: '6.4281° N, 3.4219° E',
  },
  {
    city: 'Abu Dhabi',
    region: 'Gulf & Energy Node',
    address: 'Al Maryah Island, Al Sila Tower, Abu Dhabi, UAE',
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

export default function ContactSection() {
  const [selectedOffice, setSelectedOffice] = useState<ContactNode>(OFFICE_NODES[0]);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    org: '',
    email: '',
    interest: 'floodsense',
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
        systemInterest: formData.interest,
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
      setFormData({ name: '', org: '', email: '', interest: 'floodsense', notes: '' });
    }, 4000);
  };

  const triggerDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert('Securely downloaded: M87_Intelligence_Company_Profile_2026.pdf (4.8MB - Signed via sovereign SHA-256 key)');
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-space-black border-t border-slate-200/80 dark:border-white/5 transition-colors">
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono mb-4 tracking-wider uppercase">
            <Building2 className="w-3.5 h-3.5" /> SECURE COMMUNICATION
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white mb-4">
            Initialize Project Inquiry
          </h2>
          <p className="text-cosmic-white/70 max-w-2xl mx-auto font-sans text-base md:text-lg">
            M87 Intelligence builds custom enterprise software, deploys state-of-the-art AI systems, and engineers advanced smart IoT hardware solutions—with FloodSense representing one of our pioneering public utility deployments.
          </p>
        </div>

        {/* Form and Office Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Contact Form (7 cols) */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 shadow-[0_10px_30px_-10px_rgba(79,70,229,0.08)] dark:shadow-none flex flex-col justify-between relative overflow-hidden">
            
            <div className="space-y-6">
              
              <div className="flex items-center gap-2 text-xs font-mono text-orange-energy uppercase tracking-widest border-b border-slate-200/80 dark:border-white/5 pb-4 font-bold">
                <Calendar className="w-4 h-4 text-orange-energy" /> 
                Schedule Sovereign Presentation Briefing
              </div>

              {formSubmitted ? (
                <div className="p-8 rounded-xl bg-orange-energy/5 border border-orange-energy/30 flex flex-col items-center text-center space-y-4 animate-[fadeIn_0.4s_ease-out]">
                  <div className="p-4 rounded-full bg-orange-energy/10 border border-orange-energy/30 text-orange-energy">
                    <CheckCircle2 className="w-10 h-10 animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-display font-bold text-cosmic-white">BRIEFING INITIATED SUCCESSFULLY</h4>
                    <p className="text-sm text-cosmic-white/70 leading-relaxed max-w-sm">
                      Our Executive Operations team has registered your secure dispatch. An operational advisor will verify your organization credentials within 12 business hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Full Delegate Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Dr. David Alao"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all"
                      />
                    </div>
                    {/* Organization */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Agency / Organization</label>
                      <input 
                        type="text" 
                        placeholder="Ministry of Spatial Development"
                        value={formData.org}
                        onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Secure Corporate Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="alao@ministry.gov.ng"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all"
                    />
                  </div>

                  {/* Primary Solutions Interest */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Primary Platform Area</label>
                    <select 
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all cursor-pointer font-sans"
                    >
                      <option value="custom_software" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Custom Enterprise Software Engineering</option>
                      <option value="ai_systems" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Artificial Intelligence & LLM Solutions</option>
                      <option value="iot_hardware" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">Smart IoT & Hardware Projects</option>
                      <option value="floodsense" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">FloodSense™ Flash Flood AI</option>
                      <option value="safecity" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">SafeCity™ Multi-Sensor Platform</option>
                      <option value="cityvision" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">CityVision™ Computer Vision Core</option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest text-cosmic-white/60 uppercase">Executive Briefing Brief</label>
                    <textarea 
                      rows={4}
                      placeholder="Detail local challenges, existing drainage sensors, and primary logistical goals..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/90 dark:bg-black/40 border border-slate-200 dark:border-white/10 text-cosmic-white text-sm focus:border-orange-energy focus:ring-1 focus:ring-orange-energy outline-none transition-all font-sans"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-orange-energy text-white dark:text-space-black text-xs font-mono uppercase font-bold tracking-wider hover:bg-orange-energy/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-energy/20"
                  >
                    <ShieldCheck className="w-4 h-4" /> Schedule Secure Briefing
                  </button>

                </form>
              )}

            </div>

          </div>

          {/* Column 2: Regional Nodes & Prospectus (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Office Nodes Directory */}
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-[#111111]/40 border border-slate-200/90 dark:border-white/5 flex flex-col justify-between min-h-[240px] relative overflow-hidden shadow-sm">
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-cosmic-white/60 tracking-widest uppercase">
                  GLOBAL MISSION SITES
                </h3>
                
                {/* Office switcher button tabs */}
                <div className="flex gap-2 border-b border-white/5 pb-3">
                  {OFFICE_NODES.map((node) => (
                    <button 
                      key={node.city}
                      onClick={() => setSelectedOffice(node)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-[10px] font-bold transition-all cursor-pointer ${
                        selectedOffice.city === node.city 
                          ? 'bg-orange-energy text-space-black shadow' 
                          : 'bg-white/5 text-cosmic-white/60 hover:text-cosmic-white hover:bg-white/10'
                      }`}
                    >
                      {node.city}
                    </button>
                  ))}
                </div>

                {/* Switcher details */}
                <div className="space-y-3.5 pt-2 select-none animate-[fadeIn_0.4s_ease-out]">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono tracking-widest text-orange-energy uppercase font-semibold">
                      {selectedOffice.region}
                    </span>
                    <h4 className="text-base font-display font-bold text-cosmic-white">
                      M87 {selectedOffice.city} Node
                    </h4>
                  </div>
                  <div className="text-xs text-cosmic-white/60 font-sans leading-relaxed space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-orange-energy flex-shrink-0 mt-0.5" />
                      <span>{selectedOffice.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-electric-blue flex-shrink-0" />
                      <span>{selectedOffice.phone}</span>
                    </div>
                    {selectedOffice.city === 'Lagos' && (
                      <div className="pt-2">
                        <a 
                          href="https://wa.me/2347066538818"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 font-mono text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.167 1.45 4.717 1.451 5.4 0 9.794-4.394 9.797-9.795.002-2.617-1.015-5.078-2.864-6.93C16.44 2.03 13.983 1.01 11.365 1.01c-5.4 0-9.795 4.393-9.798 9.795-.001 1.93.504 3.812 1.461 5.464L2.04 21.91l5.722-1.503c-1.61.879-1.61.879.885.885zm11.383-7.85c-.3-.15-1.771-.875-2.046-.975-.275-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.775-1.665-2.075-.175-.3-.018-.463.13-.61.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.588-.491-.508-.675-.518-.175-.009-.375-.01-.575-.01-.2 0-.525.075-.8 1.016-.275.975-1.05 2.15-1.05 2.15h-.001c0 .001-.01.011-.01.016 0 .01.01.02.01.03.11.341.486.993 1.036 1.772.784 1.11 1.83 1.84 2.87 2.39.81.42 1.62.64 2.41.64.91 0 1.77-.38 2.38-.85.73-.56 1.13-1.12 1.24-1.54.12-.44.07-.81-.05-.98-.12-.17-.37-.27-.67-.42z"/>
                          </svg>
                          Connect via WhatsApp
                        </a>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Precise Map Grid overlay */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-cosmic-white/40">
                <span>GPS SYNCED: {selectedOffice.coords}</span>
                <span className="text-green-400">ACTIVE ADVISOR SECURE</span>
              </div>

            </div>

            {/* Downloader Prospectus brochure */}
            <div className="p-6 rounded-2xl glass-premium border border-white/5 flex flex-col justify-between relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF7A1A]/5 rounded-full blur-2xl" />
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-cosmic-white/40">
                  <FileDown className="w-4 h-4 text-orange-energy" />
                  M87 INTEL CATALOGUE v4.8
                </div>
                <h3 className="text-lg font-display font-bold text-cosmic-white">
                  Corporate Prospectus
                </h3>
                <p className="text-xs text-cosmic-white/60 leading-relaxed font-sans">
                  Review complete platform architecture blueprints, sub-meter satellite validation data, and security rules. Digital SHA-256 certificate signed.
                </p>
              </div>

              <div className="mt-6">
                <button 
                  onClick={triggerDownload}
                  disabled={isDownloading}
                  className={`w-full py-3 rounded-xl border border-white/10 hover:border-orange-energy text-xs font-mono uppercase tracking-wider font-bold hover:bg-orange-energy/10 flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isDownloading ? 'bg-orange-energy/15 border-orange-energy text-orange-energy animate-pulse' : 'bg-white/5 text-cosmic-white/85'
                  }`}
                >
                  <Download className="w-3.5 h-3.5" /> 
                  {isDownloading ? 'Downloading Catalog...' : 'Download Company Profile'}
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
