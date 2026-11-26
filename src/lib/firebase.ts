import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeFirestore, getFirestore, setLogLevel } from "firebase/firestore";

// Suppress internal Firebase/Firestore log spam and connection alerts
try {
  setLogLevel("silent");
} catch {
  // ignore in environments where setLogLevel is not supported
}

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDAMvaERyTKxoG3JLXCg2DO48ErfuJe9EA",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "my-travel-planner-7b62e.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "my-travel-planner-7b62e",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "my-travel-planner-7b62e.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "701036954570",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:701036954570:web:8a2e24a06c1d38ec498533",
};

// Initialize Firebase (singleton pattern for Next.js SSR / client)
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore with long-polling fallback to prevent WebChannel/gRPC connection drops on Windows / local proxies
let firestoreDb;
try {
  firestoreDb = initializeFirestore(app, {
    experimentalForceLongPolling: true,
  });
} catch {
  firestoreDb = getFirestore(app);
}

export const db = firestoreDb;
export default app;
