'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth, onSafeAuthStateChanged, isFirebaseConfigured } from '@/lib/firebase';
import { getSiteConfig, saveSiteConfig, DEFAULT_SITE_CONFIG } from '@/lib/firestore';
import type { SiteConfig } from '@/lib/firestore';
import { Settings, Save, Check, Phone, Mail, MapPin, Globe, Loader2 } from 'lucide-react';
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

  useEffect(() => {
    const unsub = onSafeAuthStateChanged(async (u) => {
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
      setConfigLoading(false);
    });
    return () => unsub();
  }, [router]);

  const handleLogout = async () => { await signOut(auth); router.push('/admin'); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteConfig(config);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to save config:', err);
    } finally {
      setSaving(false);
    }
  };

  if (authLoading) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex transition-colors">
      <AdminSidebar onLogout={handleLogout} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader userEmail={userEmail} />
        <main className="flex-1 p-8 overflow-y-auto space-y-8">

          <div className="bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 p-6 rounded-2xl backdrop-blur-xl">
            <h1 className="text-2xl font-display font-bold">Company Content &amp; Settings</h1>
            <p className="text-xs text-cosmic-white/60 font-sans mt-1">
              Stored in Firestore <code className="text-orange-energy">site_config/main</code> document. Changes take effect immediately.
            </p>
          </div>

          {savedSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-mono flex items-center gap-2">
              <Check className="w-4 h-4" /> Settings saved to Firestore successfully!
            </div>
          )}

          {configLoading ? (
            <div className="flex items-center gap-2 text-xs font-mono text-cosmic-white/50 p-8">
              <Loader2 className="w-4 h-4 animate-spin" /> Loading config from Firestore…
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-8 font-mono text-xs">

              {/* Contact Channels */}
              <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-orange-energy flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <Phone className="w-4 h-4" /> Primary Contact Channels
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Support Phone</label>
                    <input type="text" value={config.phone} onChange={e => setConfig(c => ({...c, phone: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Official Email</label>
                    <input type="email" value={config.email} onChange={e => setConfig(c => ({...c, email: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">WhatsApp (digits only)</label>
                    <input type="text" value={config.whatsappNumber} onChange={e => setConfig(c => ({...c, whatsappNumber: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy" />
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
                    <input type="text" value={config.lagosAddress} onChange={e => setConfig(c => ({...c, lagosAddress: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-cosmic-white/70 block uppercase text-[10px]">Gulf &amp; Energy Node (Abu Dhabi)</label>
                    <input type="text" value={config.abuDhabiAddress} onChange={e => setConfig(c => ({...c, abuDhabiAddress: e.target.value}))} required className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy" />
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
                  {saving ? 'Saving to Firestore…' : 'Save All Settings'}
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
