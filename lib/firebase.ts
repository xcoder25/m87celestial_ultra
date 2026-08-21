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

/**
 * Safe auth state listener that does not crash if Firebase is unconfigured
 */
export function onSafeAuthStateChanged(
  nextOrObserver: NextOrObserver<User>
): () => void {
  if (!auth || !isFirebaseConfigured) {
    if (typeof nextOrObserver === 'function') {
      nextOrObserver(null);
    } else if (nextOrObserver && typeof nextOrObserver.next === 'function') {
      nextOrObserver.next(null);
    }
    return () => {};
  }
  try {
    return onAuthStateChanged(auth, nextOrObserver);
  } catch {
    if (typeof nextOrObserver === 'function') {
      nextOrObserver(null);
    }
    return () => {};
  }
}

export { app, db, auth, storage };
export default app;
