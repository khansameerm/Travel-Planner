"use client";

import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  User as FirebaseUser,
} from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";

export interface AppUser {
  id: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  created_at?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
}

const DEMO_USER_KEY = "travel_planner_demo_user";

export function useAuth() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    // Check for local demo user if stored
    if (typeof window !== "undefined") {
      const local = localStorage.getItem(DEMO_USER_KEY);
      if (local) {
        try {
          setUser(JSON.parse(local));
          setLoading(false);
        } catch {
          localStorage.removeItem(DEMO_USER_KEY);
        }
      }
    }

    try {
      const unsubscribe = onAuthStateChanged(
        auth,
        (fbUser: FirebaseUser | null) => {
          if (!mounted) return;
          if (fbUser) {
            const appUser: AppUser = {
              id: fbUser.uid,
              email: fbUser.email,
              displayName: fbUser.displayName,
              photoURL: fbUser.photoURL,
              created_at: fbUser.metadata?.creationTime,
              user_metadata: {
                full_name: fbUser.displayName || fbUser.email?.split("@")[0] || "Traveler",
                avatar_url: fbUser.photoURL || undefined,
              },
            };
            setUser(appUser);
            if (typeof window !== "undefined") {
              localStorage.removeItem(DEMO_USER_KEY);
            }
          } else {
            if (typeof window !== "undefined" && !localStorage.getItem(DEMO_USER_KEY)) {
              setUser(null);
            }
          }
          setLoading(false);
        },
        (error) => {
          console.warn("Firebase auth listener notice:", error);
          setLoading(false);
        }
      );

      return () => {
        mounted = false;
        unsubscribe();
      };
    } catch (err) {
      console.warn("Firebase auth initialization notice:", err);
      if (mounted) setLoading(false);
    }
  }, []);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        const appUser: AppUser = {
          id: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName,
          photoURL: result.user.photoURL,
          created_at: result.user.metadata?.creationTime,
          user_metadata: {
            full_name: result.user.displayName || result.user.email?.split("@")[0] || "Traveler",
            avatar_url: result.user.photoURL || undefined,
          },
        };
        setUser(appUser);
        if (typeof window !== "undefined") {
          localStorage.removeItem(DEMO_USER_KEY);
        }
      }
    } catch (error: any) {
      console.error("Firebase Google Sign-In error:", error);
      if (error?.code === "auth/popup-closed-by-user" || error?.code === "auth/cancelled-popup-request") {
        return;
      }
      const confirmDemo = window.confirm(
        `Firebase Google Sign-In Notice: ${error?.message || "Configuration required"}\n\n` +
        `Would you like to sign in with Demo Account for testing now?`
      );
      if (confirmDemo) {
        signInDemo();
      }
    }
  };

  const signInDemo = () => {
    const demoUser: AppUser = {
      id: "demo-user-12345",
      email: "saif.traveler@example.com",
      displayName: "Saif Ur Rehman",
      photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Saif",
      user_metadata: {
        full_name: "Saif Ur Rehman",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Saif",
      },
    };

    if (typeof window !== "undefined") {
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
    }
    setUser(demoUser);
  };

  const signOut = async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(DEMO_USER_KEY);
    }
    try {
      await firebaseSignOut(auth);
    } catch {
      // ignore offline/network sign out errors
    }
    setUser(null);
  };

  return { user, loading, signInWithGoogle, signInDemo, signOut };
}
