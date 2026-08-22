// lib/firebase.ts
// Firebase App initialization — M87 Celestial Intelligence Platform

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth, onAuthStateChanged, User, NextOrObserver } from 'firebase/auth';
import { getStorage, FirebaseStorage } from 'firebase/storage';

const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

// Valid Firebase API keys are non-empty strings and not placeholder values
export const isFirebaseConfigured = Boolean(
  apiKey &&
  typeof apiKey === 'string' &&
  apiKey.trim() !== '' &&
  apiKey !== 'MY_FIREBASE_API_KEY' &&
  apiKey !== 'undefined' &&
  projectId &&
  typeof projectId === 'string' &&
  projectId.trim() !== '' &&
  projectId !== 'undefined'
);

const firebaseConfig = {
  apiKey: apiKey || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: projectId || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

let app: FirebaseApp | null = null;
let db: Firestore | any = null;
let auth: Auth | any = null;
let storage: FirebaseStorage | any = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    storage = getStorage(app);
  } catch (err) {
    console.warn('[M87 Firebase] Initialization skipped or failed:', err);
    app = null;
    db = null;
    auth = null;
    storage = null;
  }
}

export interface AdminUserType {
  email: string | null;
  uid: string;
  displayName?: string | null;
}

export function getLocalAdminSession(): AdminUserType | null {
  if (typeof window === 'undefined') return null;
  try {
    const email = localStorage.getItem('m87_admin_session');
    if (email) {
      return { email, uid: 'local_admin_' + email, displayName: 'M87 Administrator' };
    }
  } catch {
    // ignore storage error
  }
  return null;
}

export function setLocalAdminSession(email: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('m87_admin_session', email);
  } catch {}
}

export function clearLocalAdminSession(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('m87_admin_session');
  } catch {}
}

/**
 * Safe auth state listener with a guaranteed timeout so admin pages never hang forever.
 */
export function onSafeAuthStateChanged(
  nextOrObserver: ((user: any) => void) | { next?: (user: any) => void }
): () => void {
  const callback = typeof nextOrObserver === 'function' ? nextOrObserver : nextOrObserver?.next;

  if (typeof window === 'undefined') {
    if (callback) callback(null);
    return () => {};
  }

  const localUser = getLocalAdminSession();
  let hasResolved = false;

  const trigger = (u: any) => {
    if (hasResolved) return;
    hasResolved = true;
    if (callback) {
      callback(u || localUser || null);
    }
  };

  // Guarantee resolution within 1000ms so it NEVER hangs on "Authenticating session..."
  const safetyTimer = setTimeout(() => {
    trigger(localUser || null);
  }, 1000);

  if (!auth || !isFirebaseConfigured) {
    trigger(localUser || null);
    clearTimeout(safetyTimer);
    return () => clearTimeout(safetyTimer);
  }

  try {
    const unsub = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        clearTimeout(safetyTimer);
        trigger(firebaseUser);
      },
      (err) => {
        console.warn('[M87 Firebase] Auth listener notice:', err);
        clearTimeout(safetyTimer);
        trigger(localUser || null);
      }
    );

    return () => {
      clearTimeout(safetyTimer);
      unsub();
    };
  } catch (err) {
    console.warn('[M87 Firebase] onAuthStateChanged fallback:', err);
    clearTimeout(safetyTimer);
    trigger(localUser || null);
    return () => clearTimeout(safetyTimer);
  }
}

export { app, db, auth, storage };
export default app;

