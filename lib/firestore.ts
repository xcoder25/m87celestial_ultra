// lib/firestore.ts
// Typed Firestore helper functions for all M87 data collections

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
import { db, storage } from './firebase';
import type { TeamMember } from '@/components/TeamSection';

// ─── Firebase Storage — Team Photos ──────────────────────────────────────────

/**
 * Upload a team member photo to Firebase Storage.
 * Returns the public download URL.
 * Path: team-photos/{memberId}
 */
export async function uploadTeamPhoto(
  memberId: string,
  file: File,
  onProgress?: (pct: number) => void
): Promise<string> {
  const storageRef = ref(storage, `team-photos/${memberId}`);
  return new Promise((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
    });
    task.on(
      'state_changed',
      (snap) => {
        if (onProgress) {
          onProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100));
        }
      },
      reject,
      async () => {
        const url = await getDownloadURL(task.snapshot.ref);
        resolve(url);
      }
    );
  });
}

/** Delete a team member photo from Firebase Storage */
export async function deleteTeamPhoto(memberId: string): Promise<void> {
  try {
    await deleteObject(ref(storage, `team-photos/${memberId}`));
  } catch {
    // File may not exist — ignore error
  }
}

// ─── Collection names ────────────────────────────────────────────────────────
const TEAM_COL = 'team_members';
const SUBMISSIONS_COL = 'contact_submissions';
const CONFIG_DOC = 'site_config/main';

// ─── Team Members ────────────────────────────────────────────────────────────

/** Fetch all team members once */
export async function getTeamMembers(): Promise<TeamMember[]> {
  const snap = await getDocs(query(collection(db, TEAM_COL), orderBy('order', 'asc')));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
}

/** Subscribe to real-time team member updates */
export function subscribeTeamMembers(
  callback: (members: TeamMember[]) => void
): Unsubscribe {
  return onSnapshot(
    query(collection(db, TEAM_COL), orderBy('order', 'asc')),
    (snap) => {
      const members = snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
      callback(members);
    }
  );
}

/** Add a new team member */
export async function addTeamMember(
  data: Omit<TeamMember, 'id'> & { order: number }
): Promise<string> {
  const ref = await addDoc(collection(db, TEAM_COL), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/** Update an existing team member */
export async function updateTeamMember(
  id: string,
  data: Partial<Omit<TeamMember, 'id'>>
): Promise<void> {
  await updateDoc(doc(db, TEAM_COL, id), { ...data, updatedAt: serverTimestamp() });
}

/** Delete a team member */
export async function deleteTeamMember(id: string): Promise<void> {
  await deleteDoc(doc(db, TEAM_COL, id));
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
  const ref = await addDoc(collection(db, SUBMISSIONS_COL), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/** Subscribe to real-time contact submission list */
export function subscribeContactSubmissions(
  callback: (submissions: ContactSubmission[]) => void
): Unsubscribe {
  return onSnapshot(
    query(collection(db, SUBMISSIONS_COL), orderBy('createdAt', 'desc')),
    (snap) => {
      const submissions = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      } as ContactSubmission));
      callback(submissions);
    }
  );
}

/** Mark a submission as read */
export async function markSubmissionRead(id: string): Promise<void> {
  await updateDoc(doc(db, SUBMISSIONS_COL, id), { isRead: true });
}

/** Delete a submission */
export async function deleteSubmission(id: string): Promise<void> {
  await deleteDoc(doc(db, SUBMISSIONS_COL, id));
}

// ─── Site Config ─────────────────────────────────────────────────────────────

export interface SiteConfig {
  phone: string;
  email: string;
  whatsappNumber: string;
  lagosAddress: string;
  abuDhabiAddress: string;
  announcement: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  phone: '+234 706 653 8818',
  email: 'm87celestial@gmail.com',
  whatsappNumber: '2347066538818',
  lagosAddress: 'Adetokunbo Ademola St, Victoria Island, Lagos, Nigeria',
  abuDhabiAddress: 'Al Maryah Island, Abu Dhabi, United Arab Emirates',
  announcement:
    'Sovereign private cloud nodes synchronized across West Africa and Gulf regions.',
};

/** Fetch the site config document */
export async function getSiteConfig(): Promise<SiteConfig> {
  const snap = await getDoc(doc(db, CONFIG_DOC));
  if (snap.exists()) {
    return snap.data() as SiteConfig;
  }
  return DEFAULT_SITE_CONFIG;
}

/** Save (merge) the site config document */
export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  await setDoc(doc(db, CONFIG_DOC), { ...config, updatedAt: serverTimestamp() }, { merge: true });
}
