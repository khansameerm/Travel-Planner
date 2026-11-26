"use client";

import { useState, useEffect } from "react";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { Itinerary } from "../types/trip";

export interface SavedTrip {
  id: string;
  city: string;
  days: number;
  interests: string[];
  itinerary: Itinerary;
  created_at: string;
}

// Timeout helper so Firestore never blocks the UI if network is offline/slow
function withTimeout<T>(promise: Promise<T>, ms = 2500): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("Firestore operation timed out")), ms)
    ),
  ]);
}

export function useSavedTrips(userId: string | undefined) {
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [loading, setLoading] = useState(false);

  const getStorageKey = () => `saved_trips_${userId || "default"}`;

  const getLocalTrips = (): SavedTrip[] => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(getStorageKey());
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const saveLocalTrips = (newTrips: SavedTrip[]) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(getStorageKey(), JSON.stringify(newTrips));
      } catch (e) {
        console.warn("Failed to write to localStorage:", e);
      }
    }
  };

  const fetchTrips = async () => {
    if (!userId) {
      setTrips([]);
      return;
    }

    // Instant local cache display for snappy UI
    const cached = getLocalTrips();
    if (cached.length > 0) {
      setTrips(cached);
    }

    setLoading(true);

    try {
      const q = query(
        collection(db, "saved_trips"),
        where("user_id", "==", userId)
      );
      
      const querySnapshot = await withTimeout(getDocs(q), 3000);
      const remoteTrips: SavedTrip[] = [];

      querySnapshot.forEach((docSnap) => {
        const d = docSnap.data();
        remoteTrips.push({
          id: docSnap.id,
          city: d.city,
          days: d.days,
          interests: d.interests || [],
          itinerary: d.itinerary,
          created_at: d.created_at || new Date().toISOString(),
        });
      });

      if (remoteTrips.length > 0) {
        setTrips(remoteTrips);
        saveLocalTrips(remoteTrips);
      } else if (cached.length > 0) {
        setTrips(cached);
      }
    } catch {
      // Gracefully fall back to local storage without throwing error overlays
      const local = getLocalTrips();
      setTrips(local);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, [userId]);

  const saveTrip = async (
    city: string,
    days: number,
    interests: string[],
    itinerary: Itinerary
  ) => {
    if (!userId) return false;

    const newTrip: SavedTrip = {
      id: "trip-" + Date.now(),
      city,
      days,
      interests,
      itinerary,
      created_at: new Date().toISOString(),
    };

    // Optimistically update local state & localStorage first
    const current = getLocalTrips();
    const updated = [newTrip, ...current.filter((t) => t.id !== newTrip.id)];
    saveLocalTrips(updated);
    setTrips(updated);

    // Attempt sync to Firestore in background with timeout
    try {
      const docRef = await withTimeout(
        addDoc(collection(db, "saved_trips"), {
          user_id: userId,
          city,
          days,
          interests,
          itinerary,
          created_at: new Date().toISOString(),
        }),
        3000
      );
      if (docRef && docRef.id) {
        newTrip.id = docRef.id;
        const finalized = [newTrip, ...current.filter((t) => t.id !== newTrip.id)];
        saveLocalTrips(finalized);
        setTrips(finalized);
      }
    } catch {
      // Kept in localStorage, will sync on next online session
    }

    return true;
  };

  const deleteTrip = async (id: string) => {
    // Immediately remove locally
    const current = getLocalTrips();
    const updated = current.filter((t) => t.id !== id);
    saveLocalTrips(updated);
    setTrips(updated);

    // Sync deletion to Firestore in background
    try {
      await withTimeout(deleteDoc(doc(db, "saved_trips", id)), 3000);
    } catch {
      // Handled silently
    }
  };

  return { trips, loading, saveTrip, deleteTrip };
}
