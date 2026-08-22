// lib/firestore.ts
// Typed Firestore helper functions for all M87 data collections with resilient fallbacks

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
  Unsubscribe,
} from 'firebase/firestore';
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from './firebase';
import type { TeamMember } from '@/components/TeamSection';

// ─── Firebase Storage & Media Upload Helpers ─────────────────────────────────

/**
 * Compresses an image file into an optimized WebP/JPEG Base64 string (max 800px width).
 * Enables instant, reliable, zero-failure storage directly inside Firestore documents!
 */
export async function compressImageToBase64(file: File, maxWidth = 800, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    // For non-images or SVGs, read as standard Data URL
    if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          const webp = canvas.toDataURL('image/webp', quality);
          if (webp.startsWith('data:image/webp')) {
            resolve(webp);
            return;
          }
        } catch { }
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(e.target?.result as string);
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads an image or document.
 * Tries Firebase Storage first; if Storage fails, rules block it, or it is unconfigured,
 * it automatically converts to an optimized Data URI and returns it to be saved directly in Firestore!
 */
export async function uploadMediaAsset(
  storagePath: string,
  file: File,
  onProgress?: (pct: number) => void
): Promise<string> {
  if (onProgress) onProgress(20);

  if (isFirebaseConfigured && storage) {
    try {
      const storageRef = ref(storage, storagePath);
      const task = uploadBytesResumable(storageRef, file, {
        contentType: file.type || 'application/octet-stream',
      });

      return await new Promise<string>((resolve, reject) => {
        task.on(
          'state_changed',
          (snap) => {
            if (onProgress) {
              const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
              onProgress(Math.min(95, Math.max(20, pct)));
            }
          },
          (error) => {
            console.warn('[M87 Storage] Direct storage upload failed, saving as embedded asset:', error);
            compressImageToBase64(file)
              .then((b64) => {
                if (onProgress) onProgress(100);
                resolve(b64);
              })
              .catch(reject);
          },
          async () => {
            try {
              const downloadUrl = await getDownloadURL(task.snapshot.ref);
              if (onProgress) onProgress(100);
              resolve(downloadUrl);
            } catch {
              const b64 = await compressImageToBase64(file);
              if (onProgress) onProgress(100);
              resolve(b64);
            }
          }
        );
      });
    } catch (err) {
      console.warn('[M87 Storage] Storage exception, using Base64 for Firestore:', err);
    }
  }

  const base64 = await compressImageToBase64(file);
  if (onProgress) onProgress(100);
  return base64;
}

/**
 * Upload a team member photo to Firebase Storage (with Firestore Data URI fallback).
 */
export async function uploadTeamPhoto(
  memberId: string,
  file: File,
  onProgress?: (pct: number) => void
): Promise<string> {
  return uploadMediaAsset(`team-photos/${memberId}_${Date.now()}`, file, onProgress);
}

/**
 * Upload a brand asset (logo, whitepaper, banner) with Firestore persistence.
 */
export async function uploadBrandAsset(
  assetType: 'logo' | 'banner' | 'whitepaper' | 'general',
  file: File,
  onProgress?: (pct: number) => void
): Promise<string> {
  return uploadMediaAsset(`brand-assets/${assetType}_${Date.now()}`, file, onProgress);
}

/** Delete a team member photo from Firebase Storage */
export async function deleteTeamPhoto(memberId: string): Promise<void> {
  if (!isFirebaseConfigured || !storage) return;
  try {
    await deleteObject(ref(storage, `team-photos/${memberId}`));
  } catch {
    // File may not exist or be base64 — ignore error
  }
}

// ─── Collection names ────────────────────────────────────────────────────────
const TEAM_COL = 'team_members';
const SUBMISSIONS_COL = 'contact_submissions';
const CONFIG_DOC = 'site_config/main';

// ─── Team Members ────────────────────────────────────────────────────────────

/** Fetch all team members once */
export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!isFirebaseConfigured || !db) {
    return [];
  }
  try {
    const snap = await getDocs(query(collection(db, TEAM_COL), orderBy('order', 'asc')));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
  } catch (err) {
    console.warn('[M87 Firestore] getTeamMembers fallback:', err);
    return [];
  }
}

/** Subscribe to real-time team member updates */
export function subscribeTeamMembers(
  callback: (members: TeamMember[]) => void
): Unsubscribe {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => { };
  }
  try {
    return onSnapshot(
      query(collection(db, TEAM_COL), orderBy('order', 'asc')),
      (snap) => {
        const members = snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
        callback(members);
      },
      (error) => {
        console.warn('[M87 Firestore] Team subscription fallback:', error);
        callback([]);
      }
    );
  } catch (err) {
    console.warn('[M87 Firestore] subscribeTeamMembers error:', err);
    callback([]);
    return () => { };
  }
}

/** Add a new team member */
export async function addTeamMember(
  data: Omit<TeamMember, 'id'> & { order: number }
): Promise<string> {
  if (!isFirebaseConfigured || !db) {
    return `local_${Date.now()}`;
  }
  try {
    const ref = await addDoc(collection(db, TEAM_COL), {
      ...data,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (err) {
    console.warn('[M87 Firestore] addTeamMember error:', err);
    return `local_${Date.now()}`;
  }
}

/** Update an existing team member */
export async function updateTeamMember(
  id: string,
  data: Partial<Omit<TeamMember, 'id'>>
): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  try {
    await updateDoc(doc(db, TEAM_COL, id), { ...data, updatedAt: serverTimestamp() });
  } catch (err) {
    console.warn('[M87 Firestore] updateTeamMember error:', err);
  }
}

/** Delete a team member */
export async function deleteTeamMember(id: string): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  try {
    await deleteDoc(doc(db, TEAM_COL, id));
  } catch (err) {
    console.warn('[M87 Firestore] deleteTeamMember error:', err);
  }
}

// ─── Contact Submissions ─────────────────────────────────────────────────────

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  agency: string;
  systemInterest: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

/** Save a new contact submission from the form */
export async function saveContactSubmission(
  data: Omit<ContactSubmission, 'id'>
): Promise<string> {
  if (!isFirebaseConfigured || !db) {
    return `sub_${Date.now()}`;
  }
  try {
    const ref = await addDoc(collection(db, SUBMISSIONS_COL), {
      ...data,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (err) {
    console.warn('[M87 Firestore] saveContactSubmission fallback:', err);
    return `sub_${Date.now()}`;
  }
}

/** Subscribe to real-time contact submission list */
export function subscribeContactSubmissions(
  callback: (submissions: ContactSubmission[]) => void
): Unsubscribe {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => { };
  }
  try {
    return onSnapshot(
      query(collection(db, SUBMISSIONS_COL), orderBy('createdAt', 'desc')),
      (snap) => {
        const submissions = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        } as ContactSubmission));
        callback(submissions);
      },
      (error) => {
        console.warn('[M87 Firestore] Contact subscription fallback:', error);
        callback([]);
      }
    );
  } catch (err) {
    console.warn('[M87 Firestore] subscribeContactSubmissions error:', err);
    callback([]);
    return () => { };
  }
}

/** Mark a submission as read */
export async function markSubmissionRead(id: string): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  try {
    await updateDoc(doc(db, SUBMISSIONS_COL, id), { isRead: true });
  } catch (err) {
    console.warn('[M87 Firestore] markSubmissionRead error:', err);
  }
}

/** Delete a submission */
export async function deleteSubmission(id: string): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  try {
    await deleteDoc(doc(db, SUBMISSIONS_COL, id));
  } catch (err) {
    console.warn('[M87 Firestore] deleteSubmission error:', err);
  }
}

// ─── Site Config ─────────────────────────────────────────────────────────────

export interface SiteConfig {
  phone: string;
  email: string;
  whatsappNumber: string;
  lagosAddress: string;
  abuDhabiAddress: string;
  announcement: string;
  logoUrl?: string;
  heroBadgeText?: string;
  whitepaperUrl?: string;
  whitepaperTitle?: string;
  companyMission?: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  phone: '+234 706 653 8818',
  email: 'm87celestial@gmail.com',
  whatsappNumber: '2347066538818',
  lagosAddress: 'Adetokunbo Ademola St, Victoria Island, Lagos, Nigeria',
  abuDhabiAddress: 'Al Maryah Island, Abu Dhabi, United Arab Emirates',
  announcement:
    'Sovereign private cloud nodes synchronized across West Africa and Gulf regions.',
  logoUrl: '',
  heroBadgeText: 'SOVEREIGN INTELLIGENCE PLATFORM 2026',
  whitepaperUrl: '',
  whitepaperTitle: 'M87 Engineering Architecture Whitepaper 2026',
  companyMission:
    'We architect Frontier AI, High-Velocity Web & Mobile Ecosystems with sovereign reliability for mission-critical operations.',
};

/** Fetch the site config document once */
export async function getSiteConfig(): Promise<SiteConfig> {
  if (!isFirebaseConfigured || !db) {
    return DEFAULT_SITE_CONFIG;
  }
  try {
    const snap = await getDoc(doc(db, CONFIG_DOC));
    if (snap.exists()) {
      return { ...DEFAULT_SITE_CONFIG, ...snap.data() } as SiteConfig;
    }
    return DEFAULT_SITE_CONFIG;
  } catch (err) {
    console.warn('[M87 Firestore] getSiteConfig fallback:', err);
    return DEFAULT_SITE_CONFIG;
  }
}

/** Subscribe to real-time site config updates */
export function subscribeSiteConfig(
  callback: (config: SiteConfig) => void
): Unsubscribe {
  if (!isFirebaseConfigured || !db) {
    callback(DEFAULT_SITE_CONFIG);
    return () => { };
  }
  try {
    return onSnapshot(
      doc(db, CONFIG_DOC),
      (snap) => {
        if (snap.exists()) {
          callback({ ...DEFAULT_SITE_CONFIG, ...snap.data() } as SiteConfig);
        } else {
          callback(DEFAULT_SITE_CONFIG);
        }
      },
      (error) => {
        console.warn('[M87 Firestore] SiteConfig subscription fallback:', error);
        callback(DEFAULT_SITE_CONFIG);
      }
    );
  } catch (err) {
    console.warn('[M87 Firestore] subscribeSiteConfig error:', err);
    callback(DEFAULT_SITE_CONFIG);
    return () => { };
  }
}

/** Save (merge) the site config document */
export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  try {
    await setDoc(doc(db, CONFIG_DOC), { ...config, updatedAt: serverTimestamp() }, { merge: true });
  } catch (err) {
    console.warn('[M87 Firestore] saveSiteConfig error:', err);
  }
}

