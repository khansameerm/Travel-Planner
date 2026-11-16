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
    setLoading(true);

    try {
      const q = query(
        collection(db, "saved_trips"),
        where("user_id", "==", userId)
      );
      const querySnapshot = await getDocs(q);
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
      } else {
        const local = getLocalTrips();
        setTrips(local);
      }
    } catch (err) {
      console.warn("Firestore fetch notice, using local storage:", err);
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

    let savedRemote = false;
    try {
      const docRef = await addDoc(collection(db, "saved_trips"), {
        user_id: userId,
        city,
        days,
        interests,
        itinerary,
        created_at: new Date().toISOString(),
      });
      if (docRef.id) {
        newTrip.id = docRef.id;
        savedRemote = true;
      }
    } catch (err) {
      console.warn("Firestore save notice, storing locally:", err);
    }

    // Always update local state / localStorage so user gets instantaneous response
    const current = getLocalTrips();
    const updated = [newTrip, ...current.filter((t) => t.id !== newTrip.id)];
    saveLocalTrips(updated);
    setTrips(updated);

    if (savedRemote) {
      await fetchTrips();
    }
    return true;
  };

  const deleteTrip = async (id: string) => {
    try {
      await deleteDoc(doc(db, "saved_trips", id));
    } catch (err) {
      console.warn("Firestore delete notice, removing locally:", err);
    }

    const current = getLocalTrips();
    const updated = current.filter((t) => t.id !== id);
    saveLocalTrips(updated);
    setTrips(updated);
  };

  return { trips, loading, saveTrip, deleteTrip };
}
