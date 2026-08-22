'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth, onSafeAuthStateChanged, isFirebaseConfigured, clearLocalAdminSession } from '@/lib/firebase';
import {
  subscribeContactSubmissions,
  markSubmissionRead,
  deleteSubmission,
} from '@/lib/firestore';
import type { ContactSubmission } from '@/lib/firestore';
import { Inbox, Trash2, Mail, Loader2, ShieldCheck } from 'lucide-react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

const DEMO_MESSAGES: ContactSubmission[] = [
  {
    id: 'demo_1',
    name: 'Governor Technical Delegation',
    email: 'special.adviser@state.gov.ng',
    agency: 'State Ministry of Science & Tech',
    systemInterest: 'FloodSense IoT Radar System',
    message: 'We are requesting an on-site technical demonstration of the FloodSense telemetry nodes for our coastal drainage basins.',
    timestamp: '2026-08-21T10:14:00Z',
    isRead: false,
  },
  {
    id: 'demo_2',
    name: 'Engr. Tariq Al-Nuaimi',
    email: 'tariq.nuaimi@adnoc-infra.ae',
    agency: 'Gulf Critical Infrastructure Authority',
    systemInterest: 'Air-Gapped Sovereign Hosting & AI Copilots',
    message: 'Interested in sovereign hosting architecture specifications for edge pipeline surveillance in Abu Dhabi.',
    timestamp: '2026-08-20T16:30:00Z',
    isRead: true,
  }
];

export default function AdminMessagesPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState('');
  const [authLoading, setAuthLoading] = useState(true);
  const [messages, setMessages] = useState<ContactSubmission[]>(DEMO_MESSAGES);
  const [selectedMsg, setSelectedMsg] = useState<ContactSubmission | null>(DEMO_MESSAGES[0]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);

  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setAuthLoading(false);
      setLoadingMsgs(false);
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

  // Real-time subscription after auth resolves
  useEffect(() => {
    if (authLoading) return;
    const unsub = subscribeContactSubmissions((subs) => {
      if (subs && subs.length > 0) {
        setMessages(subs);
        if (!selectedMsg) setSelectedMsg(subs[0]);
      } else {
        setMessages(DEMO_MESSAGES);
        if (!selectedMsg) setSelectedMsg(DEMO_MESSAGES[0]);
      }
      setLoadingMsgs(false);
    });
    return () => unsub();
  }, [authLoading, selectedMsg]);

  const handleLogout = async () => {
    clearLocalAdminSession();
    try {
      if (auth) await signOut(auth);
    } catch {}
    router.push('/admin');
  };

  const handleSelect = async (msg: ContactSubmission) => {
    setSelectedMsg(msg);
    if (!msg.isRead) {
      await markSubmissionRead(msg.id);
      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, isRead: true } : m));
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Delete this message from Firestore?')) return;
    await deleteSubmission(id);
    setMessages(prev => prev.filter(m => m.id !== id));
    if (selectedMsg?.id === id) setSelectedMsg(null);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black flex flex-col items-center justify-center gap-4 transition-colors">
        <div className="w-10 h-10 rounded-2xl bg-orange-energy/10 border border-orange-energy/30 flex items-center justify-center text-orange-energy animate-pulse">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="text-xs font-mono text-cosmic-white/60">
          Loading Inquiries Inbox…
        </div>
      </div>
    );
  }

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-space-black text-cosmic-white flex transition-colors">
      <AdminSidebar onLogout={handleLogout} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader userEmail={userEmail} />
        <main className="flex-1 p-8 overflow-y-auto space-y-8">

          <div className="bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 p-6 rounded-2xl backdrop-blur-xl flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-display font-bold">Government &amp; Enterprise Inquiries</h1>
              <p className="text-xs text-cosmic-white/60 font-sans mt-1">
                Real-time Firestore stream from <code className="text-orange-energy">contact_submissions</code>
                {unreadCount > 0 && <span className="ml-2 px-2 py-0.5 rounded-full bg-orange-energy text-white text-[10px] font-bold">{unreadCount} new</span>}
              </p>
            </div>
          </div>

          {loadingMsgs ? (
            <div className="flex items-center gap-2 text-xs font-mono text-cosmic-white/50 p-8">
              <Loader2 className="w-4 h-4 animate-spin" /> Loading messages from Firestore…
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* List */}
              <div className="lg:col-span-5 space-y-3">
                {messages.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 text-center text-xs font-mono text-cosmic-white/50">
                    No submissions yet. Messages from the contact form will appear here in real-time.
                  </div>
                ) : messages.map((msg) => {
                  const isSelected = selectedMsg?.id === msg.id;
                  return (
                    <div
                      key={msg.id}
                      onClick={() => handleSelect(msg)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected ? 'bg-orange-energy/10 border-orange-energy shadow-md'
                          : msg.isRead ? 'bg-white/80 dark:bg-space-black/60 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                          : 'bg-orange-energy/5 border-orange-energy/40'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-orange-energy uppercase tracking-wider truncate">{msg.agency || 'Inquiry'}</span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-cosmic-white/40">{msg.timestamp?.slice(0, 10)}</span>
                          <button onClick={(e) => handleDelete(msg.id, e)} className="text-red-500 hover:text-red-400 p-1 rounded cursor-pointer" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                      <h4 className={`text-sm font-display font-bold text-cosmic-white mt-1 ${!msg.isRead ? 'font-extrabold' : ''}`}>{msg.name}</h4>
                      <p className="text-xs text-cosmic-white/70 font-sans line-clamp-2 mt-1 leading-relaxed">{msg.message}</p>
                    </div>
                  );
                })}
              </div>

              {/* Detail */}
              <div className="lg:col-span-7">
                {selectedMsg ? (
                  <div className="p-6 md:p-8 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 space-y-6">
                    <div className="flex items-start justify-between border-b border-slate-200 dark:border-white/10 pb-4">
                      <div>
                        <span className="text-[10px] font-mono text-orange-energy uppercase tracking-widest block">INQUIRY DETAILS · FIRESTORE</span>
                        <h2 className="text-xl font-display font-bold text-cosmic-white mt-1">{selectedMsg.name}</h2>
                        <p className="text-xs font-mono text-cosmic-white/60">{selectedMsg.agency}</p>
                      </div>
                      <a href={`mailto:${selectedMsg.email}?subject=RE:%20M87%20Intelligence%20Inquiry`} className="px-4 py-2 rounded-xl bg-orange-energy text-white dark:text-space-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-orange-energy/90 transition-all flex items-center gap-2 cursor-pointer shadow-md shrink-0">
                        <Mail className="w-3.5 h-3.5" /> Reply
                      </a>
                    </div>
                    <div className="grid grid-cols-2 gap-4 font-mono text-xs text-cosmic-white/70 bg-slate-50 dark:bg-white/5 p-4 rounded-xl border border-slate-200 dark:border-white/5">
                      <div>
                        <span className="text-[9px] uppercase block text-cosmic-white/40">Email</span>
                        <span className="text-cosmic-white font-bold">{selectedMsg.email}</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase block text-cosmic-white/40">System Interest</span>
                        <span className="text-orange-energy font-bold">{selectedMsg.systemInterest}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase text-cosmic-white/40 tracking-wider">Message:</span>
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 font-sans text-xs md:text-sm text-cosmic-white/90 leading-relaxed whitespace-pre-wrap">{selectedMsg.message}</div>
                    </div>
                  </div>
                ) : (
                  <div className="p-12 rounded-2xl bg-white/80 dark:bg-space-black/60 border border-slate-200 dark:border-white/10 text-center font-mono text-xs text-cosmic-white/50 flex flex-col items-center justify-center min-h-[300px]">
                    <Inbox className="w-8 h-8 text-cosmic-white/20 mb-3" />
                    Select an inquiry from the list to read details.
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
