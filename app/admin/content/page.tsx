'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth, onSafeAuthStateChanged, isFirebaseConfigured, clearLocalAdminSession } from '@/lib/firebase';
import { getSiteConfig, saveSiteConfig, uploadBrandAsset, DEFAULT_SITE_CONFIG } from '@/lib/firestore';
import type { SiteConfig } from '@/lib/firestore';
import { 
  Settings, 
  Save, 
  Check, 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  Loader2, 
  ShieldCheck, 
  Upload, 
  ImageIcon, 
  FileText, 
  Trash2, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

export default function AdminContentPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState('');
  const [authLoading, setAuthLoading] = useState(true);
  const [configLoading, setConfigLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  // Logo upload state
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [logoProgress, setLogoProgress] = useState<number>(0);
  const logoInputRef = useRef<HTMLInputElement>(null);

  // Whitepaper/Brochure file upload state
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docProgress, setDocProgress] = useState<number>(0);
  const docInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setAuthLoading(false);
      setConfigLoading(false);
    }, 1200);

    const unsub = onSafeAuthStateChanged(async (u) => {
      clearTimeout(safetyTimer);
      if (!u) {
        if (isFirebaseConfigured) {
          router.push('/admin');
          return;
        }
      }
      setUserEmail(u?.email ?? 'admin@m87celestial.com');
      setAuthLoading(false);
      // Load config from Firestore
      const fetched = await getSiteConfig();
      setConfig(fetched);
      if (fetched.logoUrl) setLogoPreview(fetched.logoUrl);
      setConfigLoading(false);
    });

    return () => {
      clearTimeout(safetyTimer);
      unsub();
    };
  }, [router]);

  const handleLogout = async () => {
    clearLocalAdminSession();
    try {
      if (auth) await signOut(auth);
    } catch {}
    router.push('/admin');
  };

  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleRemoveLogo = () => {
    setLogoFile(null);
    setLogoPreview('');
    setConfig(c => ({ ...c, logoUrl: '' }));
  };

  const handleDocSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocFile(file);
    if (!config.whitepaperTitle) {
      setConfig(c => ({ ...c, whitepaperTitle: file.name.replace(/\.[^/.]+$/, '') }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    let updatedConfig = { ...config };

    try {
      // 1. Upload new Logo if chosen
      if (logoFile) {
        setLogoProgress(10);
        const url = await uploadBrandAsset('logo', logoFile, setLogoProgress);
        updatedConfig.logoUrl = url;
      }

      // 2. Upload new Whitepaper document if chosen
      if (docFile) {
        setDocProgress(10);
        const docUrl = await uploadBrandAsset('whitepaper', docFile, setDocProgress);
        updatedConfig.whitepaperUrl = docUrl;
      }

      // 3. Save to Firestore
      await saveSiteConfig(updatedConfig);
      setConfig(updatedConfig);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to save config to Firestore:', err);
    } finally {
      setSaving(false);
      setLogoProgress(0);
      setDocProgress(0);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black flex flex-col items-center justify-center gap-4 transition-colors">
        <div className="w-10 h-10 rounded-2xl bg-orange-energy/10 border border-orange-energy/30 flex items-center justify-center text-orange-energy animate-pulse">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="text-xs font-mono text-cosmic-white/60">
          Loading Settings Console…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex transition-colors">
      <AdminSidebar onLogout={handleLogout} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader userEmail={userEmail} />
        <main className="flex-1 p-8 overflow-y-auto space-y-8">

          <div className="bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 p-6 rounded-2xl backdrop-blur-xl">
            <h1 className="text-2xl font-display font-bold">Company Content &amp; Media Assets</h1>
            <p className="text-xs text-cosmic-white/60 font-sans mt-1">
              Stored in Firestore <code className="text-orange-energy font-mono">site_config/main</code> document. Uploads and updates reflect in real-time.
            </p>
          </div>

          {savedSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-mono flex items-center gap-2">
              <Check className="w-4 h-4" /> Brand assets and company settings saved to Firestore successfully!
            </div>
          )}

          {configLoading ? (
            <div className="flex items-center gap-2 text-xs font-mono text-cosmic-white/50 p-8">
              <Loader2 className="w-4 h-4 animate-spin" /> Loading config from Firestore…
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-8 font-mono text-xs">

              {/* Brand Assets & Media Uploads */}
              <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-orange-energy flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <ImageIcon className="w-4 h-4" /> Brand Media &amp; Document Uploads
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Brand Logo Upload */}
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-cosmic-white/80 font-bold block uppercase text-[10px]">Official Brand Logo</label>
                      {(logoPreview || config.logoUrl) && (
                        <button
                          type="button"
                          onClick={handleRemoveLogo}
                          className="text-[10px] text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
                        {logoPreview || config.logoUrl ? (
                          <img src={logoPreview || config.logoUrl} alt="Logo" className="w-full h-full object-contain p-1" />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-cosmic-white/30" />
                        )}
                      </div>
                      <div className="flex-1 space-y-1.5">
                        <button
                          type="button"
                          onClick={() => logoInputRef.current?.click()}
                          className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-orange-energy hover:text-white transition-colors flex items-center gap-2 cursor-pointer text-cosmic-white font-bold text-[11px]"
                        >
                          <Upload className="w-3.5 h-3.5" /> Upload Logo File
                        </button>
                        <input
                          type="file"
                          ref={logoInputRef}
                          onChange={handleLogoSelect}
                          accept="image/*"
                          className="hidden"
                        />
                        <p className="text-[10px] text-cosmic-white/50">PNG, SVG, WebP, or JPEG logo.</p>
                      </div>
                    </div>

                    <div className="space-y-1 pt-1">
                      <label className="text-[9px] text-cosmic-white/50 block uppercase">Or Enter Direct Logo URL</label>
                      <input
                        type="url"
                        value={config.logoUrl || ''}
                        onChange={e => {
                          setConfig(c => ({ ...c, logoUrl: e.target.value }));
                          setLogoPreview(e.target.value);
                        }}
                        placeholder="https://..."
                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-3 text-cosmic-white text-xs"
                      />
                    </div>

                    {logoProgress > 0 && (
                      <div className="w-full space-y-1">
                        <div className="flex justify-between text-[10px] text-orange-energy">
                          <span>Uploading logo...</span>
                          <span>{logoProgress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-white/10 h-1 rounded-full overflow-hidden">
                          <div className="bg-orange-energy h-full transition-all duration-300" style={{ width: `${logoProgress}%` }}></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Architecture Whitepaper Upload */}
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-cosmic-white/80 font-bold block uppercase text-[10px]">Architecture Whitepaper / Brochure</label>
                      {config.whitepaperUrl && (
                        <a
                          href={config.whitepaperUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-orange-energy hover:underline flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" /> Test Download
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-orange-energy/10 border border-orange-energy/20 flex items-center justify-center shrink-0 text-orange-energy">
                        <FileText className="w-7 h-7" />
                      </div>
                      <div className="flex-1 space-y-1.5">
                        <button
                          type="button"
                          onClick={() => docInputRef.current?.click()}
                          className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-orange-energy hover:text-white transition-colors flex items-center gap-2 cursor-pointer text-cosmic-white font-bold text-[11px]"
                        >
                          <Upload className="w-3.5 h-3.5" /> Upload Document File
                        </button>
                        <input
                          type="file"
                          ref={docInputRef}
                          onChange={handleDocSelect}
                          accept=".pdf,.doc,.docx,.png,.webp,.jpg"
                          className="hidden"
                        />
                        <p className="text-[10px] text-cosmic-white/50">{docFile ? docFile.name : 'PDF, Word, or presentation deck.'}</p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-1">
                      <div>
                        <label className="text-[9px] text-cosmic-white/50 block uppercase">Document Title</label>
                        <input
                          type="text"
                          value={config.whitepaperTitle || ''}
                          onChange={e => setConfig(c => ({ ...c, whitepaperTitle: e.target.value }))}
                          placeholder="M87 Engineering Architecture Whitepaper 2026"
                          className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-3 text-cosmic-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-cosmic-white/50 block uppercase">Or Direct Document URL</label>
                        <input
                          type="url"
                          value={config.whitepaperUrl || ''}
                          onChange={e => setConfig(c => ({ ...c, whitepaperUrl: e.target.value }))}
                          placeholder="https://..."
                          className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-3 text-cosmic-white text-xs"
                        />
                      </div>
                    </div>

                    {docProgress > 0 && (
                      <div className="w-full space-y-1">
                        <div className="flex justify-between text-[10px] text-orange-energy">
                          <span>Uploading document...</span>
                          <span>{docProgress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-white/10 h-1 rounded-full overflow-hidden">
                          <div className="bg-orange-energy h-full transition-all duration-300" style={{ width: `${docProgress}%` }}></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Branding & Mission Texts */}
              <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-orange-energy flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <Sparkles className="w-4 h-4" /> Platform Hero &amp; Mission Statement
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Hero Badge Label</label>
                    <input 
                      type="text" 
                      value={config.heroBadgeText || ''} 
                      onChange={e => setConfig(c => ({...c, heroBadgeText: e.target.value}))} 
                      placeholder="SOVEREIGN INTELLIGENCE PLATFORM 2026"
                      className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Company Mission Manifesto</label>
                    <textarea 
                      value={config.companyMission || ''} 
                      onChange={e => setConfig(c => ({...c, companyMission: e.target.value}))} 
                      rows={2} 
                      placeholder="We architect Frontier AI, High-Velocity Web & Mobile Ecosystems..."
                      className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" 
                    />
                  </div>
                </div>
              </div>

              {/* Contact Channels */}
              <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-orange-energy flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <Phone className="w-4 h-4" /> Primary Contact Channels
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Support Phone</label>
                    <input type="text" value={config.phone} onChange={e => setConfig(c => ({...c, phone: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Official Email</label>
                    <input type="email" value={config.email} onChange={e => setConfig(c => ({...c, email: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">WhatsApp (digits only)</label>
                    <input type="text" value={config.whatsappNumber} onChange={e => setConfig(c => ({...c, whatsappNumber: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" />
                  </div>
                </div>
              </div>

              {/* HQ Addresses */}
              <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-orange-energy flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <MapPin className="w-4 h-4" /> Regional Headquarters Addresses
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">West Africa Node (Lagos)</label>
                    <input type="text" value={config.lagosAddress} onChange={e => setConfig(c => ({...c, lagosAddress: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Gulf &amp; Energy Node (Abu Dhabi)</label>
                    <input type="text" value={config.abuDhabiAddress} onChange={e => setConfig(c => ({...c, abuDhabiAddress: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" />
                  </div>
                </div>
              </div>

              {/* Announcement */}
              <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-orange-energy flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <Globe className="w-4 h-4" /> Live Operational Announcement
                </h2>
                <textarea value={config.announcement} onChange={e => setConfig(c => ({...c, announcement: e.target.value}))} rows={2} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" />
              </div>

              <div className="flex justify-end">
                <button type="submit" disabled={saving} className="px-6 py-3.5 rounded-xl bg-orange-energy text-white dark:text-space-black font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-energy/20 disabled:opacity-60">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {saving ? 'Syncing to Firestore…' : 'Save All Brand & Site Settings'}
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}

