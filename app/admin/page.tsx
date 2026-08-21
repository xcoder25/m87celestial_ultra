'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { auth, onSafeAuthStateChanged, isFirebaseConfigured } from '@/lib/firebase';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  KeyRound, 
  Users, 
  Inbox, 
  Settings, 
  Activity, 
  ArrowRight, 
  Server, 
  AlertCircle 
} from 'lucide-react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    // Listen to Firebase Auth state safely
    const unsubscribe = onSafeAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setErrorMsg('');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err: any) {
      const code = err?.code || '';
      if (code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setErrorMsg('Invalid email or password. Access denied.');
      } else if (code === 'auth/too-many-requests') {
        setErrorMsg('Too many failed attempts. Try again later.');
      } else {
        setErrorMsg('Authentication failed. Check your Firebase configuration.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black flex items-center justify-center">
        <div className="text-xs font-mono text-cosmic-white/50 animate-pulse">
          Authenticating session…
        </div>
      </div>
    );
  }

  // Login gate
  if (!user) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex items-center justify-center p-6 selection:bg-orange-energy selection:text-white transition-colors">
        <div className="w-full max-w-md bg-white/90 dark:bg-space-black/80 backdrop-blur-2xl border border-slate-200 dark:border-white/10 p-8 rounded-3xl shadow-2xl space-y-8">
          
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-orange-energy/10 border border-orange-energy/30 mx-auto flex items-center justify-center text-orange-energy shadow-lg">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-display font-bold">M87 Admin Terminal</h1>
            <p className="text-xs font-mono text-cosmic-white/60">
              RESTRICTED ACCESS · FIREBASE AUTHENTICATED
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="text-cosmic-white/70 block uppercase tracking-wider text-[10px]">Admin Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-cosmic-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@m87celestial.com"
                  required
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-cosmic-white focus:outline-none focus:border-orange-energy transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-cosmic-white/70 block uppercase tracking-wider text-[10px]">Security Key</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-cosmic-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-cosmic-white focus:outline-none focus:border-orange-energy transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3.5 rounded-xl bg-orange-energy text-white dark:text-space-black font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-energy/20 mt-6 disabled:opacity-60"
            >
              <Lock className="w-4 h-4" />
              {signingIn ? 'Authenticating…' : 'Authenticate Session'}
            </button>
          </form>

          <div className="text-center font-mono text-[10px] text-cosmic-white/40 border-t border-slate-200 dark:border-white/5 pt-4">
            Powered by Firebase Authentication — Sovereign Grade
          </div>
        </div>
      </div>
    );
  }

  // Admin Console
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex transition-colors">
      <AdminSidebar onLogout={handleLogout} />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader userEmail={user.email ?? ''} />

        <main className="flex-1 p-8 overflow-y-auto space-y-8">
          {/* Welcome Banner */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 p-6 rounded-2xl backdrop-blur-xl">
            <div>
              <h1 className="text-2xl font-display font-bold">System Command Console</h1>
              <p className="text-xs text-cosmic-white/60 font-sans mt-1">
                Connected to Firebase · Signed in as <span className="text-orange-energy font-mono">{user.email}</span>
              </p>
            </div>
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono font-bold hover:bg-orange-energy hover:text-white transition-colors shrink-0"
            >
              Launch Public Portal ↗
            </Link>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between text-orange-energy">
                <Users className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase bg-orange-energy/10 px-2 py-0.5 rounded">Live</span>
              </div>
              <div>
                <span className="text-3xl font-display font-bold text-cosmic-white">Team</span>
                <p className="text-xs text-cosmic-white/60 mt-1">Firestore — team_members</p>
              </div>
              <Link href="/admin/team" className="text-xs font-mono text-orange-energy flex items-center gap-1 font-bold pt-2 hover:underline">
                Manage Roster <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between text-blue-500">
                <Inbox className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase bg-blue-500/10 px-2 py-0.5 rounded">Live</span>
              </div>
              <div>
                <span className="text-3xl font-display font-bold text-cosmic-white">Inbox</span>
                <p className="text-xs text-cosmic-white/60 mt-1">Firestore — contact_submissions</p>
              </div>
              <Link href="/admin/messages" className="text-xs font-mono text-blue-500 flex items-center gap-1 font-bold pt-2 hover:underline">
                View Inquiries <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between text-emerald-500">
                <Server className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase bg-emerald-500/10 px-2 py-0.5 rounded">Online</span>
              </div>
              <div>
                <span className="text-3xl font-display font-bold text-cosmic-white">99.99%</span>
                <p className="text-xs text-cosmic-white/60 mt-1">Cluster SLA Uptime</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-500 block pt-2">All Firebase Nodes Active</span>
            </div>

            <div className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between text-purple-500">
                <Activity className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase bg-purple-500/10 px-2 py-0.5 rounded">Auth</span>
              </div>
              <div>
                <span className="text-3xl font-display font-bold text-cosmic-white">Secure</span>
                <p className="text-xs text-cosmic-white/60 mt-1">Firebase Auth Session</p>
              </div>
              <span className="text-[10px] font-mono text-purple-500 block pt-2">JWT Token Active</span>
            </div>
          </div>

          {/* Quick Action Hub */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/admin/team" className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 hover:border-orange-energy/50 transition-all space-y-3 group">
              <div className="p-3 bg-orange-energy/10 text-orange-energy rounded-xl w-fit group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display group-hover:text-orange-energy transition-colors">Team Roster Manager</h3>
              <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">Add, edit, or remove executive team members. Changes sync to Firestore instantly.</p>
              <div className="flex items-center gap-1 text-xs font-mono text-orange-energy font-bold uppercase pt-2">Open Team Manager <ArrowRight className="w-3.5 h-3.5" /></div>
            </Link>

            <Link href="/admin/content" className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 hover:border-orange-energy/50 transition-all space-y-3 group">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl w-fit group-hover:scale-110 transition-transform">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display group-hover:text-orange-energy transition-colors">Content &amp; Settings</h3>
              <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">Update headquarters phone, email, WhatsApp link, and company metadata in Firestore.</p>
              <div className="flex items-center gap-1 text-xs font-mono text-blue-500 font-bold uppercase pt-2">Configure Settings <ArrowRight className="w-3.5 h-3.5" /></div>
            </Link>

            <Link href="/admin/messages" className="p-6 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 hover:border-orange-energy/50 transition-all space-y-3 group">
              <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl w-fit group-hover:scale-110 transition-transform">
                <Inbox className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display group-hover:text-orange-energy transition-colors">Messages Inbox</h3>
              <p className="text-xs text-cosmic-white/70 font-sans leading-relaxed">Real-time stream of contact submissions stored in Firestore contact_submissions collection.</p>
              <div className="flex items-center gap-1 text-xs font-mono text-purple-500 font-bold uppercase pt-2">Open Inbox <ArrowRight className="w-3.5 h-3.5" /></div>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
