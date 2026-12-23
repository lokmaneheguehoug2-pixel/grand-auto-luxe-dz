import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";
import { getDatabase, type Database } from "firebase/database";

const isBrowser =
  typeof window !== "undefined" && typeof window.document !== "undefined";

export const FIREBASE_DATABASE_URL = "https://grand-auto-luxe-default-rtdb.firebaseio.com";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyCtJXG-YQMcaepXIxjRkuIwJKPxYQfUVl4",
  authDomain: "grand-auto-luxe.firebaseapp.com",
  databaseURL: "https://grand-auto-luxe-default-rtdb.firebaseio.com",
  projectId: "grand-auto-luxe",
  storageBucket: "grand-auto-luxe.firebasestorage.app",
  messagingSenderId: "813559742956",
  appId: "1:813559742956:web:28eb6494110409491200c9",
  measurementId: "G-3WW2H3FTP7",
};

const requiredFirebaseKeys = ["apiKey", "projectId", "appId", "databaseURL"] as const;
const hasFirebaseConfig = requiredFirebaseKeys.every(
  (key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].length > 0,
);

let _app: FirebaseApp | null = null;

function getApp(): FirebaseApp {
  if (!hasFirebaseConfig) throw new Error("Firebase configuration is unavailable");
  if (_app) return _app;
  try {
    _app = initializeApp(firebaseConfig);
  } catch (e) {
    if (
      e instanceof Error &&
      /already exists|duplicate-app/i.test(e.message)
    ) {
      _app = initializeApp(firebaseConfig, "secondary");
    } else {
      throw e;
    }
  }
  return _app;
}

function safeInit<T>(fn: () => T): T | null {
  if (!isBrowser) return null;
  try {
    return fn();
  } catch (e) {
    console.warn("Firebase service init failed:", e);
    return null;
  }
}

// Typed as non-null Database: every consumer already guards for unavailability
// at runtime (safeInit returns null outside the browser or on init failure).
export const auth = safeInit(() => getAuth(getApp())) as Auth;
export const db = safeInit(() => getFirestore(getApp())) as Firestore;
export const realtimeDb = safeInit(() => getDatabase(getApp())) as Database;
export const storage = safeInit(() => getStorage(getApp())) as FirebaseStorage;

export async function getFirebaseActorId(): Promise<string> {
  if (!auth) throw new Error("Firebase Authentication is unavailable");
  await auth.authStateReady();
  if (!auth.currentUser || auth.currentUser.isAnonymous) throw new Error("Please sign in to continue");
  return auth.currentUser.uid;
}
