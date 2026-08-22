'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth, onSafeAuthStateChanged, isFirebaseConfigured, clearLocalAdminSession } from '@/lib/firebase';
import {
  addTeamMember,
  updateTeamMember,
  deleteTeamMember,
  deleteTeamPhoto,
  subscribeTeamMembers,
  uploadTeamPhoto,
} from '@/lib/firestore';
import { INITIAL_TEAM_MEMBERS } from '@/components/TeamSection';
import type { TeamMember } from '@/components/TeamSection';
import {
  Users,
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  RotateCcw,
  Check,
  Loader2,
  Upload,
  ImageIcon,
  ShieldCheck
} from 'lucide-react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

const COLOR_OPTIONS = [
  { label: 'Orange', value: 'orange', class: 'from-orange-500/20 to-purple-600/20 border-orange-500/30 text-orange-500' },
  { label: 'Blue', value: 'blue', class: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-500' },
  { label: 'Amber', value: 'amber', class: 'from-amber-500/20 to-orange-600/20 border-amber-500/30 text-amber-500' },
  { label: 'Emerald', value: 'emerald', class: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30 text-emerald-500' },
  { label: 'Rose', value: 'rose', class: 'from-rose-500/20 to-pink-600/20 border-rose-500/30 text-rose-500' },
  { label: 'Indigo', value: 'indigo', class: 'from-indigo-500/20 to-violet-600/20 border-indigo-500/30 text-indigo-500' },
];

function blankForm() {
  return { name: '', role: '', bio: '', initials: '', color: 'orange', email: '', linkedin: '', twitter: '', photoUrl: '' };
}

export default function AdminTeamPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState('');
  const [authLoading, setAuthLoading] = useState(true);

  const [members, setMembers] = useState<TeamMember[]>(INITIAL_TEAM_MEMBERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [form, setForm] = useState(blankForm());
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setAuthLoading(false);
    }, 1200);

    const unsub = onSafeAuthStateChanged((u) => {
      clearTimeout(safetyTimer);
      if (!u) {
        if (isFirebaseConfigured) {
          router.push('/admin');
          return;
        }
      }
      setUserEmail(u?.email ?? 'admin@m87celestial.com');
      setAuthLoading(false);
    });

    return () => {
      clearTimeout(safetyTimer);
      unsub();
    };
  }, [router]);

  // Real-time Firestore subscription with local default fallback
  useEffect(() => {
    if (authLoading) return;
    const unsub = subscribeTeamMembers((data) => {
      if (data && data.length > 0) {
        setMembers(data);
      } else {
        setMembers(INITIAL_TEAM_MEMBERS);
      }
    });
    return () => unsub();
  }, [authLoading]);

  const handleLogout = async () => {
    clearLocalAdminSession();
    try {
      if (auth) await signOut(auth);
    } catch { }
    router.push('/admin');
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(blankForm());
    setPhotoFile(null);
    setPhotoPreview('');
    setUploadProgress(0);
    setIsModalOpen(true);
  };

  const openEdit = (m: TeamMember) => {
    setEditingId(m.id);
    const found = COLOR_OPTIONS.find(c => m.avatarBg.includes(c.value));
    setForm({
      name: m.name, role: m.role, bio: m.bio,
      initials: m.initials, color: found?.value ?? 'orange',
      email: m.email ?? '', linkedin: m.linkedin ?? '', twitter: m.twitter ?? '',
      photoUrl: m.photoUrl ?? '',
    });
    setPhotoFile(null);
    setPhotoPreview(m.photoUrl ?? '');
    setUploadProgress(0);
    setIsModalOpen(true);
  };

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleRemovePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview('');
    setForm(f => ({ ...f, photoUrl: '' }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const colorObj = COLOR_OPTIONS.find(c => c.value === form.color) ?? COLOR_OPTIONS[0];
    let activePhotoUrl = form.photoUrl || '';

    // If a new photo file was chosen, upload it
    if (photoFile) {
      try {
        setUploadProgress(10);
        activePhotoUrl = await uploadTeamPhoto(editingId || `new_${Date.now()}`, photoFile, setUploadProgress);
      } catch (err) {
        console.warn('Photo upload fallback:', err);
      }
    }

    const data: Partial<TeamMember> = {
      name: form.name,
      role: form.role,
      bio: form.bio,
      initials: (form.initials || form.name.slice(0, 2)).toUpperCase().slice(0, 2),
      avatarBg: colorObj.class,
      email: form.email,
      linkedin: form.linkedin,
      twitter: form.twitter,
      photoUrl: activePhotoUrl,
    };

    try {
      if (editingId) {
        await updateTeamMember(editingId, data);
        setMembers(prev => prev.map(m => m.id === editingId ? { ...m, ...data } : m));
      } else {
        const docId = await addTeamMember({ ...data, order: members.length } as any);
        setMembers(prev => [...prev, { id: docId, ...data } as TeamMember]);
      }
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to save team member:', err);
    } finally {
      setSaving(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this team member from Firestore?')) return;
    await deleteTeamPhoto(id).catch(() => { });
    await deleteTeamMember(id);
  };

  const handleResetDefault = async () => {
    if (!confirm('This will add default team members to Firestore. Continue?')) return;
    setSaving(true);
    for (const m of INITIAL_TEAM_MEMBERS) {
      const { id, ...rest } = m;
      await addTeamMember({ ...rest, order: rest.order ?? 0 });
    }
    setSaving(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black flex flex-col items-center justify-center gap-4 transition-colors">
        <div className="w-10 h-10 rounded-2xl bg-orange-energy/10 border border-orange-energy/30 flex items-center justify-center text-orange-energy animate-pulse">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="text-xs font-mono text-cosmic-white/60">
          Loading Team Console…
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

          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 p-6 rounded-2xl backdrop-blur-xl">
            <div>
              <h1 className="text-2xl font-display font-bold">Team Roster Manager</h1>
              <p className="text-xs text-cosmic-white/60 font-sans mt-1">Synced to Firestore <code className="text-orange-energy">team_members</code> collection in real-time.</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={handleResetDefault} disabled={saving} className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-mono font-bold text-cosmic-white/70 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50">
                <RotateCcw className="w-3.5 h-3.5" /> Seed Defaults
              </button>
              <button onClick={openAdd} className="px-4 py-2.5 rounded-xl bg-orange-energy text-white dark:text-space-black text-xs font-mono font-bold hover:bg-orange-energy/90 transition-all flex items-center gap-2 shadow-lg shadow-orange-energy/20 cursor-pointer">
                <Plus className="w-4 h-4" /> Add Member
              </button>
            </div>
          </div>

          {savedSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-mono flex items-center gap-2">
              <Check className="w-4 h-4" /> Team roster saved to Firestore — changes are live on the public site.
            </div>
          )}

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((m) => (
              <div key={m.id} className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-14 h-14 rounded-2xl overflow-hidden bg-gradient-to-br ${m.avatarBg} border flex items-center justify-center font-display font-bold text-lg shadow-inner`}>
                      {m.photoUrl ? (
                        <img src={m.photoUrl} alt={m.name} className="w-full h-full object-cover" />
                      ) : (
                        m.initials
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => openEdit(m)} className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-orange-energy hover:text-white text-cosmic-white/70 transition-colors cursor-pointer"><Edit3 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => handleDelete(m.id)} className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-colors cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-cosmic-white">{m.name}</h3>
                    <p className="text-xs font-mono text-orange-energy font-medium mt-0.5">{m.role}</p>
                    <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed mt-2 line-clamp-3">{m.bio}</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-200 dark:border-white/5 font-mono text-[10px] text-cosmic-white/50 truncate">{m.email}</div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-space-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-white dark:bg-space-black border border-slate-200 dark:border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <h2 className="text-xl font-display font-bold">{editingId ? 'Edit Member' : 'Add New Member'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-xl text-cosmic-white/40 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <label className="text-cosmic-white/70 block uppercase text-[10px]">Full Name *</label>
                  <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="e.g. Rotimi Adeyemi" className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-cosmic-white/70 block uppercase text-[10px]">Initials</label>
                  <input type="text" maxLength={2} value={form.initials} onChange={e => setForm(f => ({ ...f, initials: e.target.value }))} placeholder="RA" className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white uppercase focus:outline-none focus:border-orange-energy" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-cosmic-white/70 block uppercase text-[10px]">Avatar Color</label>
                  <select value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} className="w-full bg-slate-50 dark:bg-space-black border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy">
                    {COLOR_OPTIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-cosmic-white/70 block uppercase text-[10px]">Role / Title *</label>
                <input type="text" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} required placeholder="e.g. Chief Executive Officer" className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy" />
              </div>
              <div className="space-y-1.5">
                <label className="text-cosmic-white/70 block uppercase text-[10px]">Short Biography *</label>
                <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} required rows={3} placeholder="Brief background and area of focus..." className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2.5 px-3.5 text-cosmic-white focus:outline-none focus:border-orange-energy font-sans text-xs" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-cosmic-white/70 block uppercase text-[9px]">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@m87.com" className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-3 text-cosmic-white text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-cosmic-white/70 block uppercase text-[9px]">LinkedIn</label>
                  <input type="url" value={form.linkedin} onChange={e => setForm(f => ({ ...f, linkedin: e.target.value }))} placeholder="https://..." className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-3 text-cosmic-white text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-cosmic-white/70 block uppercase text-[9px]">Twitter / X</label>
                  <input type="url" value={form.twitter} onChange={e => setForm(f => ({ ...f, twitter: e.target.value }))} placeholder="https://..." className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-3 text-cosmic-white text-xs" />
                </div>
              </div>

              {/* Photo Upload Section */}
              <div className="space-y-3 border-t border-slate-200 dark:border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <label className="text-cosmic-white/70 block uppercase text-[10px]">Profile Picture (Firestore / Storage)</label>
                  {(photoPreview || form.photoUrl) && (
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="text-[10px] text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Remove Photo
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-cosmic-white/30" />
                    )}
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[11px] hover:bg-slate-200 dark:hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer text-cosmic-white font-bold"
                    >
                      <Upload className="w-3.5 h-3.5" /> Upload Photo File
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handlePhotoSelect}
                      accept="image/*"
                      className="hidden"
                    />
                    <p className="text-[10px] text-cosmic-white/50">Square JPEG/PNG/WebP. Uploads and saves into Firestore instantly.</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-cosmic-white/50 block uppercase">Or Enter Direct Image URL</label>
                  <input
                    type="url"
                    value={form.photoUrl}
                    onChange={e => {
                      setForm(f => ({ ...f, photoUrl: e.target.value }));
                      setPhotoPreview(e.target.value);
                    }}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 px-3 text-cosmic-white text-xs font-mono"
                  />
                </div>

                {uploadProgress > 0 && (
                  <div className="w-full space-y-1 mt-2">
                    <div className="flex justify-between text-[10px] font-mono text-orange-energy">
                      <span>Syncing asset to Firebase Storage &amp; Firestore...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-energy h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-cosmic-white/70 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer">Cancel</button>
                <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-orange-energy text-white dark:text-space-black font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-energy/20 disabled:opacity-60">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {saving ? 'Saving…' : 'Save to Firestore'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
