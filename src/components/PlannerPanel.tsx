"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Itinerary } from "../types/trip";
import ChatBubble from "./ChatBubble";
import { useCityPhoto } from "../hooks/useCityPhoto";
import ItineraryPanel from "./ItineraryPanel";
import MapPanel from "./MapPanel";
import { useWeather } from "../hooks/useWeather";
import WeatherStrip from "./WeatherStrip";
import { useSavedTrips } from "../hooks/useSavedTrip";
import { useAuth } from "../hooks/useAuth";
import Link from "next/link";
import CurrencyConverter from "./CurrencyConverter";
import {
  convertCurrency,
  formatCurrencyAmount,
  getLocalCurrencyForCity,
} from "../lib/currency";

interface InterestOption {
  key: string;
  label: string;
  emoji: string;
}

const INTEREST_OPTIONS: InterestOption[] = [
  { key: "Food", label: "Food & Culinary", emoji: "🍜" },
  { key: "Museums", label: "Museums & Art", emoji: "🏛️" },
  { key: "Nature", label: "Nature & Scenic", emoji: "🌿" },
  { key: "Nightlife", label: "Nightlife & Bars", emoji: "🍸" },
  { key: "History", label: "History & Heritage", emoji: "🏰" },
  { key: "Shopping", label: "Local Shopping", emoji: "🛍️" },
  { key: "Photography", label: "Photography Spots", emoji: "📸" },
  { key: "Cafes", label: "Cafés & Hidden Gems", emoji: "☕" },
];

const DURATION_OPTIONS = [
  { days: 1, label: "1 Day", subtitle: "Express" },
  { days: 2, label: "2 Days", subtitle: "Weekend" },
  { days: 3, label: "3 Days", subtitle: "Recommended" },
  { days: 5, label: "5 Days", subtitle: "Deep Dive" },
  { days: 7, label: "7 Days", subtitle: "One Week" },
  { days: 10, label: "10+ Days", subtitle: "Expedition" },
];

const BUDGET_STYLES = [
  { key: "Budget", label: "Budget", symbol: "$", dailyRate: 120 },
  { key: "Mid-range", label: "Mid-range", symbol: "$$", dailyRate: 333 },
  { key: "Premium", label: "Premium", symbol: "$$$", dailyRate: 650 },
  { key: "Luxury", label: "Luxury", symbol: "$$$$", dailyRate: 1200 },
];

const TRENDING_CHIPS = [
  "Kyoto, Japan",
  "Tokyo, Japan",
  "Paris, France",
  "Bali, Indonesia",
  "New York, USA",
  "Reykjavik, Iceland",
];

const SURPRISE_DESTINATIONS = [
  {
    city: "Kyoto, Japan",
    days: 3,
    budget: 1000,
    style: "Mid-range",
    interests: ["Food", "History", "Cafes"],
  },
  {
    city: "Positano, Italy",
    days: 5,
    budget: 2400,
    style: "Premium",
    interests: ["Nature", "Food", "Photography"],
  },
  {
    city: "Reykjavik, Iceland",
    days: 4,
    budget: 1650,
    style: "Mid-range",
    interests: ["Nature", "Photography"],
  },
  {
    city: "Tokyo, Japan",
    days: 5,
    budget: 1800,
    style: "Mid-range",
    interests: ["Food", "Shopping", "Nightlife"],
  },
  {
    city: "Paris, France",
    days: 4,
    budget: 1500,
    style: "Mid-range",
    interests: ["Museums", "History", "Cafes"],
  },
  {
    city: "Bali, Indonesia",
    days: 7,
    budget: 850,
    style: "Budget",
    interests: ["Nature", "Cafes", "Food"],
  },
  {
    city: "New York, USA",
    days: 4,
    budget: 1900,
    style: "Premium",
    interests: ["Museums", "Food", "Nightlife"],
  },
];

const CURATED_PREVIEWS = [
  {
    city: "Kyoto • 3 Days",
    title: "Artisanal Tea & Zen Gardens",
    price: "$980 est.",
    desc: "Dawn walk at Fushimi Inari, private matcha ceremony in Uji, and Gion lantern alley walk.",
    stops: "8 Curated Stops",
    density: "Low Density",
    tagColor: "text-primary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCdsspoBtpqctbdvLLVko9eToOlY5dN8itgd0F8e09XUaTkkYLfBUuezRqddoJ7ox1nWR5NjPX6h2gQ1yWPAwcOUF_LJK4GH6EtQlrJuatop5sJdqBtM3XRVI-Cf7b43QRsf_64H_IASjj0J2oCBTpl_fTNUZUV21yP4xi88R3Rpl6zn1ApBvQbq1amt7f8mO0CBfLhaqvFYhdDuWbARM-7vL2z5S3DgBzZ8lEG0ek",
    destination: "Kyoto, Japan",
    days: 3,
    budget: 980,
    style: "Mid-range",
    interests: ["Food", "History", "Cafes"],
  },
  {
    city: "Positano • 5 Days",
    title: "Amalfi Cliffside Dream",
    price: "$2,400 est.",
    desc: "Private wooden boat charter to Capri, Path of the Gods hike, and Ravello cliff concerts.",
    stops: "Coastal Charter",
    density: "Sunset Dining",
    tagColor: "text-secondary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBP2E4GE5PueRgFI8dS8zXWc2p1IbDQse0ZR5tclIsPvlyGvsD-4LXSVZcbaWOAEDzUCqzBtlC2pFx7gAhLCoO8z623PEK--KWXdCGCTG6uyvRvET01VxQ5yiI0JSMz3_OZ4Z1ifOxd342Z7m_YG5Pvjtqo3Jl63gkqIav6e275wiIPe2eqJ-QO0cxeGxG5D7aqGRWjVNgQNbvade9JzHJy3qVzanWM-UKx7E_fv3U",
    destination: "Positano, Italy",
    days: 5,
    budget: 2400,
    style: "Premium",
    interests: ["Nature", "Food", "Photography"],
  },
  {
    city: "Reykjavik • 4 Days",
    title: "Aurora & Thermal Springs",
    price: "$1,650 est.",
    desc: "Sky Lagoon geothermal baths, Golden Circle electric SUV voyage, and secluded aurora tracking.",
    stops: "Thermal Waters",
    density: "Northern Lights",
    tagColor: "text-tertiary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDeNpYY6RFJrIkPii8mTPSKJTdGkZ_sRxVN0Y8nVuFdl34FqItpgz7YJDtRtBquflbAXoKEXpV_6zzh4dWXizMwj0mvMcY7p16ijVzs-nMVtpX0DGqX5IFa_QhbVcShku1VrE1FZFjpHDZUfZAfowSHtMw2F6zUS7qmJTlIC9au8Rdd0aQ7zCcQn_mbMTSsELMr6-DMTTmGaCm1ZIPAdKYO7dY78H80OFTuZrx29Y0",
    destination: "Reykjavik, Iceland",
    days: 4,
    budget: 1650,
    style: "Mid-range",
    interests: ["Nature", "Photography"],
  },
];

const LOADING_STATUSES = [
  "Connecting to global flight vectors & weather telemetry...",
  "Scanning high-rated hidden gems & culinary artisans...",
  "Calibrating walking heatmaps & transit routes...",
  "Synthesizing high-precision day-by-day blueprint...",
];

function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDisplayDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PlannerPanel() {
  const searchParams = useSearchParams();
  const initialCity = searchParams?.get("city") || "Kyoto, Japan";

  const [city, setCity] = useState(initialCity);
  const [days, setDays] = useState(3);
  const [startDate, setStartDate] = useState("2026-11-27");
  const [endDate, setEndDate] = useState("2026-11-29");
  const [currency, setCurrency] = useState<string>("USD");
  const [budgetTier, setBudgetTier] = useState("Mid-range");
  const [budgetUSD, setBudgetUSD] = useState<number>(1000);

  const localCurrency = getLocalCurrencyForCity(city);
  const [interests, setInterests] = useState<string[]>([
    "Food",
    "Nature",
    "Cafes",
  ]);
  const [pacing, setPacing] = useState("Balanced");
  const [crowdAvoidance, setCrowdAvoidance] = useState("High");

  const [loading, setLoading] = useState(false);
  const [progressPercent, setProgressPercent] = useState(15);
  const [progressStatus, setProgressStatus] = useState(LOADING_STATUSES[0]);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [activeItineraryDay, setActiveItineraryDay] = useState(0);
  const [selectedSpotIndex, setSelectedSpotIndex] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const handleDayChange = (newDay: number) => {
    setActiveItineraryDay(newDay);
    setSelectedSpotIndex(null);
  };

  const handleSelectSpot = (index: number) => {
    if (index === -1) {
      setSelectedSpotIndex(null);
      return;
    }
    setSelectedSpotIndex((prev) => (prev === index ? null : index));
  };

  const { user } = useAuth();
  const { saveTrip } = useSavedTrips(user?.id);
  const { photo } = useCityPhoto(city);
  const { weather } = useWeather(city);

  const resultsRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const qCity = searchParams?.get("city");
    if (qCity) {
      setCity(qCity);
    }
    const today = new Date();
    today.setDate(today.getDate() + 1);
    const start = toISODate(today);
    setStartDate(start);
    const end = new Date(today);
    end.setDate(end.getDate() + days - 1);
    setEndDate(toISODate(end));
  }, [searchParams]);

  // Handle start date change (shifts end date to keep selected duration)
  const handleStartDateChange = (newStart: string) => {
    if (!newStart) return;
    setStartDate(newStart);
    const [y, m, d] = newStart.split("-").map(Number);
    if (!y || !m || !d) return;
    const startObj = new Date(y, m - 1, d);
    const endObj = new Date(startObj);
    endObj.setDate(endObj.getDate() + Math.max(1, days) - 1);
    setEndDate(toISODate(endObj));
  };

  // Handle end date change (calculates exact days between start and end)
  const handleEndDateChange = (newEnd: string) => {
    if (!newEnd) return;
    if (newEnd < startDate) {
      setEndDate(startDate);
      handleDurationChange(1);
      return;
    }
    setEndDate(newEnd);
    const [y1, m1, d1] = startDate.split("-").map(Number);
    const [y2, m2, d2] = newEnd.split("-").map(Number);
    if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return;
    const start = new Date(y1, m1 - 1, d1);
    const end = new Date(y2, m2 - 1, d2);
    const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const computedDays = Math.max(1, Math.min(30, diffDays));
    setDays(computedDays);

    const matchedStyle = BUDGET_STYLES.find((b) => b.key === budgetTier);
    if (matchedStyle) {
      setBudgetUSD(computedDays * matchedStyle.dailyRate);
    }
  };

  // Handle duration change & sync end date & recommended budget
  const handleDurationChange = (newDays: number) => {
    const validDays = Math.max(1, Math.min(30, newDays));
    setDays(validDays);
    if (startDate) {
      const [y, m, d] = startDate.split("-").map(Number);
      if (y && m && d) {
        const startObj = new Date(y, m - 1, d);
        const endObj = new Date(startObj);
        endObj.setDate(endObj.getDate() + validDays - 1);
        setEndDate(toISODate(endObj));
      }
    }
    const matchedStyle = BUDGET_STYLES.find((b) => b.key === budgetTier);
    if (matchedStyle) {
      setBudgetUSD(validDays * matchedStyle.dailyRate);
    }
  };

  // Handle budget style change & sync budget input
  const handleBudgetStyleChange = (styleKey: string) => {
    setBudgetTier(styleKey);
    const matchedStyle = BUDGET_STYLES.find((b) => b.key === styleKey);
    if (matchedStyle) {
      setBudgetUSD(days * matchedStyle.dailyRate);
    }
  };

  // Toggle interest
  const toggleInterest = (key: string) => {
    setInterests((prev) =>
      prev.includes(key) ? prev.filter((i) => i !== key) : [...prev, key]
    );
  };

  // Surprise me random destination
  const handleSurpriseMe = () => {
    const randomPick =
      SURPRISE_DESTINATIONS[
        Math.floor(Math.random() * SURPRISE_DESTINATIONS.length)
      ];
    setCity(randomPick.city);
    setDays(randomPick.days);
    setBudgetTier(randomPick.style);
    setBudgetUSD(randomPick.budget);
    setInterests(randomPick.interests);
  };

  // Select curated preview
  const handleSelectCurated = (preview: (typeof CURATED_PREVIEWS)[0]) => {
    setCity(preview.destination);
    setDays(preview.days);
    setBudgetTier(preview.style);
    setBudgetUSD(preview.budget);
    setInterests(preview.interests);
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Calculate dynamic daily average
  const dailyRate = Math.max(1, Math.round(Number(budgetUSD || 0) / (days || 1)));

  // Save generated trip
  const handleSave = async () => {
    if (!itinerary || !user) return;
    const success = await saveTrip(city, days, interests, itinerary);
    if (success) setSaved(true);
  };

  // Generate Trip API Call
  const generateTrip = async () => {
    if (!city.trim()) return setError("Please enter a destination city");
    if (!interests.length)
      return setError("Please select at least one interest or travel vibe");

    setLoading(true);
    setError("");
    setProgressPercent(15);
    setProgressStatus(LOADING_STATUSES[0]);

    // Animate progress smoothly
    let currentP = 15;
    let stepIndex = 0;
    const progressTimer = setInterval(() => {
      currentP += 18;
      if (currentP > 94) currentP = 94;
      setProgressPercent(currentP);

      stepIndex = (stepIndex + 1) % LOADING_STATUSES.length;
      setProgressStatus(LOADING_STATUSES[stepIndex]);
    }, 700);

    try {
      const res = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city,
          days,
          startDate,
          endDate,
          interests,
          budgetTier,
          budgetUSD: Number(budgetUSD) || null,
          pacing,
          crowdAvoidance,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate itinerary");

      const normalized = data.days
        ? data
        : data.itinerary?.days
        ? { ...data, ...data.itinerary }
        : data;

      if (!Array.isArray(normalized.days) || normalized.days.length === 0) {
        throw new Error("Invalid itinerary data received. Please try again.");
      }

      normalized.startDate = startDate;
      normalized.endDate = endDate;

      clearInterval(progressTimer);
      setProgressPercent(100);
      setProgressStatus("Itinerary synthesized! Presenting your bespoke journey...");

      setTimeout(() => {
        setActiveItineraryDay(0);
        setSelectedSpotIndex(null);
        setItinerary(normalized);
        setLoading(false);
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 150);
      }, 500);
    } catch (err: any) {
      clearInterval(progressTimer);
      setLoading(false);
      setError(err.message || "Failed to generate trip. Please try again.");
    }
  };

  return (
    <div className="flex-1 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin-desktop pt-8 pb-16 flex flex-col relative">
      {/* Ambient Speculative Light Fields */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[620px] pointer-events-none -z-10 overflow-hidden">
        <div
          className="absolute top-0 left-1/4 w-[480px] h-[480px] bg-gradient-to-br from-primary-fixed-dim/40 via-tertiary-fixed/30 to-transparent rounded-full blur-[100px] opacity-70 animate-pulse"
          style={{ animationDuration: "9s" }}
        />
        <div className="absolute top-16 right-1/4 w-[420px] h-[420px] bg-gradient-to-tr from-secondary-fixed/40 via-primary-fixed/30 to-transparent rounded-full blur-[90px] opacity-65" />
        <div className="absolute -bottom-8 left-1/3 w-[360px] h-[360px] bg-gradient-to-r from-tertiary-container/15 via-primary-container/20 to-transparent rounded-full blur-[80px] opacity-50" />
      </div>

      {/* Hero Section */}
      <section className="w-full flex flex-col items-center text-center pt-2 pb-10 max-w-4xl mx-auto px-space-md">
        {/* Prismatic Status Pill */}
        <div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-xl shadow-sm text-tertiary font-label-md text-label-md mb-6 hover:shadow-md transition-all cursor-default">
          <span
            className="material-symbols-outlined text-[16px] text-tertiary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            bolt
          </span>
          <span className="tracking-wide">
            Powered by Real-Time Flight &amp; Local Intelligence
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-tertiary animate-ping" />
        </div>

        {/* Expressive Display Headline */}
        <h1 className="font-display text-display font-bold tracking-tight text-on-surface mb-4 leading-tight">
          Plan your perfect trip{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-tertiary to-secondary">
            with AI ✈️
          </span>
        </h1>

        {/* Soft Sub-headline */}
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto leading-relaxed">
          Create personalized travel itineraries in seconds with predictive
          curation, live pricing sync, and hyper-local hidden gems.
        </p>

        {/* Micro Stats Ribbon */}
        <div className="flex items-center justify-center gap-space-lg mt-6 pt-4 text-on-surface-variant flex-wrap">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">
              verified
            </span>
            <span className="font-label-sm text-label-sm">
              4.9/5 Explorer Rating
            </span>
          </div>
          <span className="text-outline-variant font-label-sm">•</span>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-[18px]">
              avg_pace
            </span>
            <span className="font-label-sm text-label-sm">
              &lt; 15s Synthesis Time
            </span>
          </div>
          <span className="text-outline-variant font-label-sm hidden sm:inline">
            •
          </span>
          <div className="hidden sm:flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary text-[18px]">
              auto_awesome
            </span>
            <span className="font-label-sm text-label-sm">
              Zero Cookie Tracking
            </span>
          </div>
        </div>
      </section>

      {/* Main Trip Architect Form Card */}
      <section
        ref={formCardRef}
        className="w-full max-w-4xl mx-auto mb-16 relative"
      >
        {/* Dynamic Glow Aura */}
        <div className="absolute -inset-1.5 bg-gradient-to-r from-primary/15 via-tertiary/20 to-secondary/15 rounded-[2rem] blur-xl opacity-75 -z-10" />

        <div className="bg-surface-container-lowest/80 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 md:p-12 shadow-[0_24px_48px_-12px_rgba(70,72,212,0.12),0_4px_16px_-2px_rgba(99,102,241,0.06)] flex flex-col gap-space-xl">
          {/* Section 1: Destination */}
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <label
                htmlFor="destination-input"
                className="font-title-md text-title-md text-on-surface flex items-center gap-space-xs font-semibold"
              >
                <span
                  className="material-symbols-outlined text-primary text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  location_on
                </span>
                Destination
              </label>
              <span className="font-label-sm text-label-sm text-on-surface-variant/80 hidden sm:inline">
                Global Atlas • 190+ Countries
              </span>
            </div>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-on-surface-variant">
                <span className="material-symbols-outlined text-[22px] group-focus-within:text-primary transition-colors">
                  travel_explore
                </span>
              </div>
              <input
                id="destination-input"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && generateTrip()}
                placeholder="e.g., Kyoto, Japan or Amalfi Coast, Italy"
                className="w-full pl-12 pr-32 py-4 rounded-2xl bg-surface-container-low/70 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-4 focus:ring-primary/10 shadow-inner transition-all"
              />
              <button
                type="button"
                onClick={handleSurpriseMe}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-surface-container font-label-sm text-label-sm text-primary hover:bg-primary hover:text-on-primary transition-all flex items-center gap-1 shadow-sm active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">
                  shuffle
                </span>
                <span>Surprise Me</span>
              </button>
            </div>

            {/* Quick suggestion chips */}
            <div className="flex items-center flex-wrap gap-2 pt-1">
              <span className="font-label-sm text-label-sm text-on-surface-variant mr-1">
                Trending:
              </span>
              {TRENDING_CHIPS.map((chip) => {
                const isSelected = city === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setCity(chip)}
                    className={`px-3 py-1 rounded-full font-label-sm text-label-sm transition-all hover:scale-105 active:scale-95 shadow-sm ${
                      isSelected
                        ? "bg-primary-fixed text-on-primary-fixed-variant font-semibold"
                        : "bg-surface-container-high/60 text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    {chip.split(",")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Custom Travel Dates & Duration */}
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <label className="font-title-md text-title-md text-on-surface flex items-center gap-space-xs font-semibold">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  calendar_month
                </span>
                Travel Dates &amp; Duration
              </label>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed/50 text-on-primary-fixed-variant font-label-sm text-label-sm font-semibold shadow-xs">
                <span className="material-symbols-outlined text-[15px] text-primary">
                  event_available
                </span>
                <span>
                  {days} {days === 1 ? "Day" : "Days"} • {formatDisplayDate(startDate)} → {formatDisplayDate(endDate)}
                </span>
              </div>
            </div>

            {/* Custom Date Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4 rounded-2xl bg-surface-container-low/70 border border-surface-container-high/60 shadow-inner">
              {/* Start Date */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="start-date-input"
                  className="font-label-sm text-xs font-semibold text-on-surface flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    flight_takeoff
                  </span>
                  Departure (Start Date)
                </label>
                <div className="relative">
                  <input
                    id="start-date-input"
                    type="date"
                    value={startDate}
                    onChange={(e) => handleStartDateChange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest font-body-md text-sm text-on-surface border border-outline-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/25 shadow-xs transition-all cursor-pointer font-medium"
                  />
                </div>
              </div>

              {/* End Date */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="end-date-input"
                  className="font-label-sm text-xs font-semibold text-on-surface flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    flight_land
                  </span>
                  Return (End Date)
                </label>
                <div className="relative">
                  <input
                    id="end-date-input"
                    type="date"
                    min={startDate}
                    value={endDate}
                    onChange={(e) => handleEndDateChange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest font-body-md text-sm text-on-surface border border-outline-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/25 shadow-xs transition-all cursor-pointer font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Quick Duration Preset Buttons + Custom Input */}
            <div className="flex flex-col gap-2 pt-1">
              <div className="flex items-center justify-between text-xs text-on-surface-variant px-0.5">
                <span className="font-medium">Quick duration presets:</span>
                <span className="text-[11px] text-outline">Adjusts return date automatically</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {DURATION_OPTIONS.map((opt) => {
                  const isActive = days === opt.days;
                  return (
                    <button
                      key={opt.days}
                      type="button"
                      onClick={() => handleDurationChange(opt.days)}
                      className={`duration-btn py-2.5 px-2 rounded-xl transition-all hover:scale-102 flex flex-col items-center justify-center cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-md shadow-primary/25 font-bold scale-102"
                          : "bg-surface-container-low/80 hover:bg-surface-container font-label-md text-xs text-on-surface-variant"
                      }`}
                    >
                      <span className={isActive ? "font-bold text-xs" : "text-xs"}>
                        {opt.label}
                      </span>
                      <span
                        className={`font-label-sm text-[10px] ${
                          isActive ? "text-primary-fixed" : "opacity-70"
                        }`}
                      >
                        {opt.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Exact Days Stepper */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low/40 border border-surface-container-high/40 mt-1">
                <span className="text-xs font-medium text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-tertiary">
                    edit_calendar
                  </span>
                  Custom Number of Days:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDurationChange(days - 1)}
                    disabled={days <= 1}
                    className="w-7 h-7 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sm font-bold text-on-surface hover:bg-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={days}
                    onChange={(e) => handleDurationChange(parseInt(e.target.value) || 1)}
                    className="w-14 px-2 py-1 rounded-lg bg-surface-container-lowest text-center font-bold text-xs text-primary border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <button
                    type="button"
                    onClick={() => handleDurationChange(days + 1)}
                    disabled={days >= 30}
                    className="w-7 h-7 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sm font-bold text-on-surface hover:bg-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    +
                  </button>
                  <span className="text-xs text-on-surface-variant font-medium">days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 & 4: Budget Dual Matrix & Currency Converter */}
          <div className="p-5 rounded-2xl bg-surface-container-low/40 flex flex-col gap-4 border border-surface-container-high/40">
            {/* Currency Converter & Dropdown Header Bar */}
            <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-surface-container-high/60">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  currency_exchange
                </span>
                <div>
                  <h3 className="font-title-md text-sm font-bold text-on-surface">
                    Budget &amp; Currency Converter
                  </h3>
                  <p className="text-[11px] text-on-surface-variant">
                    Convert between International ({currency}) and {city} Local ({localCurrency.code})
                  </p>
                </div>
              </div>
              <CurrencyConverter
                city={city}
                activeCurrency={currency}
                onCurrencyChange={setCurrency}
                tripBudgetUSD={budgetUSD}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Budget Style */}
              <div className="flex flex-col gap-space-sm">
                <label className="font-title-md text-title-md text-on-surface flex items-center gap-space-xs font-semibold">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    account_balance_wallet
                  </span>
                  Budget Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BUDGET_STYLES.map((style) => {
                    const isActive = budgetTier === style.key;
                    return (
                      <button
                        key={style.key}
                        type="button"
                        onClick={() => handleBudgetStyleChange(style.key)}
                        className={`p-3 rounded-xl transition-all flex items-center justify-between font-label-md text-label-md ${
                          isActive
                            ? "bg-gradient-to-r from-primary to-secondary text-on-primary shadow-sm shadow-primary/20 font-semibold"
                            : "bg-surface-container-lowest/80 text-on-surface-variant hover:bg-surface-container"
                        }`}
                      >
                        <span>{style.label}</span>
                        <span
                          className={`text-xs font-semibold ${
                            isActive ? "text-secondary-fixed" : "text-outline"
                          }`}
                        >
                          {style.symbol}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Total Budget Input & Allocation Hint */}
              <div className="flex flex-col gap-space-sm justify-between">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="budget-input"
                    className="font-title-md text-title-md text-on-surface flex items-center gap-space-xs font-semibold"
                  >
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      payments
                    </span>
                    Total Budget (USD)
                  </label>
                  <span className="font-label-sm text-label-sm px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-medium">
                    Avg. ${dailyRate}/day
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center font-title-lg text-title-lg text-on-surface-variant pointer-events-none">
                      $
                    </span>
                    <input
                      id="budget-input"
                      type="number"
                      min="100"
                      step="50"
                      value={budgetUSD}
                      onChange={(e) => setBudgetUSD(Number(e.target.value) || 0)}
                      className="w-full pl-9 pr-14 py-3 rounded-xl bg-surface-container-lowest/90 font-title-lg text-title-lg font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-secondary/15 transition-all shadow-inner"
                    />
                    <span className="absolute inset-y-0 right-0 pr-4 flex items-center font-label-sm text-label-sm text-outline pointer-events-none">
                      USD
                    </span>
                  </div>

                  {/* Real-time local & selected currency conversion readout */}
                  <div className="flex items-center justify-between text-xs px-1">
                    <span className="text-on-surface-variant flex items-center gap-1">
                      <span>📍 Local ({localCurrency.code}):</span>
                      <strong className="text-secondary font-bold">
                        {formatCurrencyAmount(
                          convertCurrency(budgetUSD, "USD", localCurrency.code),
                          localCurrency.code
                        )}
                      </strong>
                    </span>
                    {currency !== "USD" && currency !== localCurrency.code && (
                      <span className="text-primary font-semibold">
                        ≈ {formatCurrencyAmount(convertCurrency(budgetUSD, "USD", currency), currency)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Micro Breakdown Bar Visualization */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <div className="flex justify-between font-label-sm text-[11px] text-on-surface-variant">
                    <span>Stay: 45%</span>
                    <span>Food &amp; Dining: 30%</span>
                    <span>Activities: 25%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden flex">
                    <div className="h-full bg-primary" style={{ width: "45%" }} />
                    <div
                      className="h-full bg-secondary"
                      style={{ width: "30%" }}
                    />
                    <div
                      className="h-full bg-tertiary"
                      style={{ width: "25%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Interests & Travel Vibe */}
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <label className="font-title-md text-title-md text-on-surface flex items-center gap-space-xs font-semibold">
                <span className="material-symbols-outlined text-tertiary text-[20px]">
                  interests
                </span>
                Interests &amp; Travel Vibe
              </label>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Select multiple
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {INTEREST_OPTIONS.map((interest) => {
                const isSelected = interests.includes(interest.key);
                return (
                  <button
                    key={interest.key}
                    type="button"
                    onClick={() => toggleInterest(interest.key)}
                    className={`px-4 py-2.5 rounded-full font-label-md text-label-md transition-all flex items-center gap-2 hover:scale-102 ${
                      isSelected
                        ? "bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-sm shadow-primary/25 font-medium"
                        : "bg-surface-container-low hover:bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    <span className="text-base">{interest.emoji}</span>
                    <span>{interest.label}</span>
                    {isSelected && (
                      <span className="material-symbols-outlined text-[15px]">
                        check
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 6: AI Customization Polish Row */}
          <div className="p-4 rounded-2xl bg-surface-container-low/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container shadow-sm">
                <span className="material-symbols-outlined text-[18px]">
                  tune
                </span>
              </div>
              <div>
                <p className="font-label-lg text-label-lg text-on-surface font-semibold">
                  Fine-Tuning Engine
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Autonomous optimization parameters
                </p>
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-2.5">
              {/* Pacing pill */}
              <button
                type="button"
                onClick={() => {
                  const pacingOptions = ["Balanced", "Relaxed", "Fast-paced"];
                  const nextIdx =
                    (pacingOptions.indexOf(pacing) + 1) % pacingOptions.length;
                  setPacing(pacingOptions[nextIdx]);
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-container-lowest shadow-sm text-on-surface font-label-sm text-label-sm hover:bg-surface-container transition-colors"
              >
                <span className="text-outline-variant font-medium">Pacing:</span>
                <span className="text-primary font-semibold flex items-center gap-1">
                  {pacing}
                  <span className="material-symbols-outlined text-[14px]">
                    swap_vert
                  </span>
                </span>
              </button>

              {/* Crowd avoidance pill */}
              <button
                type="button"
                onClick={() => {
                  const crowdOptions = ["High", "Medium", "Standard"];
                  const nextIdx =
                    (crowdOptions.indexOf(crowdAvoidance) + 1) %
                    crowdOptions.length;
                  setCrowdAvoidance(crowdOptions[nextIdx]);
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-container-lowest shadow-sm text-on-surface font-label-sm text-label-sm hover:bg-surface-container transition-colors"
              >
                <span className="text-outline-variant font-medium">
                  Crowd Avoidance:
                </span>
                <span className="text-tertiary font-semibold flex items-center gap-1">
                  {crowdAvoidance}
                  <span className="material-symbols-outlined text-[14px]">
                    swap_vert
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Section 7: Primary Call to Action */}
          <div className="flex flex-col gap-3 pt-2">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-error-container/80 text-on-error-container text-xs font-medium">
                <span className="material-symbols-outlined text-[18px]">
                  error
                </span>
                <span>{error}</span>
              </div>
            )}

            <button
              id="generate-button"
              type="button"
              onClick={generateTrip}
              disabled={loading}
              className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-primary via-tertiary to-secondary text-on-primary font-headline-sm text-headline-sm font-semibold shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-tertiary/40 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 group relative overflow-hidden disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {/* Shimmer sweep effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="material-symbols-outlined text-[24px] transition-transform group-hover:rotate-12">
                flight_takeoff
              </span>
              <span>
                {loading ? "Synthesizing Custom Itinerary..." : "Generate My Trip ✈️"}
              </span>
            </button>

            {/* Generation Loading Progress Panel */}
            {loading && (
              <div className="flex flex-col gap-3 p-5 rounded-2xl bg-surface-container-low transition-all animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="font-label-lg text-label-lg text-primary font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] animate-spin">
                      refresh
                    </span>
                    Synthesizing {city} Bespoke Itinerary...
                  </span>
                  <span className="font-label-sm text-label-sm text-tertiary font-bold">
                    {progressPercent}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary via-tertiary to-secondary transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant italic">
                  {progressStatus}
                </p>
              </div>
            )}

            {/* Section 8: Trust & Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center mt-2">
              <div className="flex items-center gap-1 text-on-surface-variant font-label-md text-label-md">
                <span className="text-amber-500 font-semibold">★</span>
                <span className="font-semibold text-on-surface">10,000+</span>
                <span>AI itineraries generated</span>
              </div>
              <span className="text-outline-variant hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5 text-on-surface-variant font-label-md text-label-md">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  picture_as_pdf
                </span>
                <span>Instant PDF Export</span>
              </div>
              <span className="text-outline-variant hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5 text-on-surface-variant font-label-md text-label-md">
                <span className="material-symbols-outlined text-[16px] text-primary">
                  map
                </span>
                <span>Live Map &amp; Apple/Google Wallet Sync</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Generated Itinerary & Map Results (Smooth Scroll Target) */}
      {itinerary && Array.isArray(itinerary.days) && itinerary.days.length > 0 && (
        <section
          ref={resultsRef}
          className="w-full max-w-7xl mx-auto mb-20 px-space-md scroll-mt-24"
        >
          {/* Results Action Bar */}
          <div className="backdrop-blur-xl bg-surface-container-lowest/80 border border-surface-container-lowest/90 rounded-2xl p-4 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-title-md text-title-md font-bold text-on-surface">
                  {itinerary.city || city} Itinerary Ready
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {itinerary.days?.length || days} Days • {interests.join(", ")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <CurrencyConverter
                city={itinerary.city || city}
                activeCurrency={currency}
                onCurrencyChange={setCurrency}
                tripBudgetUSD={budgetUSD}
              />
              <button
                type="button"
                onClick={() => {
                  setItinerary(null);
                  formCardRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="px-4 py-2 rounded-xl border border-outline-variant font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
              >
                ← Create Another Trip
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ItineraryPanel
              itinerary={itinerary}
              interests={interests}
              onSave={handleSave}
              saved={saved}
              canSave={!!user}
              weatherDays={weather?.days}
              activeDay={activeItineraryDay}
              onDayChange={handleDayChange}
              selectedSpotIndex={selectedSpotIndex}
              onSelectSpot={handleSelectSpot}
              activeCurrency={currency}
              onCurrencyChange={setCurrency}
            />
            <MapPanel
              itinerary={itinerary}
              activeDay={activeItineraryDay}
              onDayChange={handleDayChange}
              selectedSpotIndex={selectedSpotIndex}
              onSelectSpot={handleSelectSpot}
            />
          </div>
        </section>
      )}

      {/* Weather Strip if city is defined */}
      {weather && <WeatherStrip weather={weather} tripDays={days} />}

      {/* Visual Context Cards: Recently Crafted Masterpieces / Curated Previews */}
      <section className="w-full max-w-5xl mx-auto mb-20 px-space-md">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              Curated Previews
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Live blueprints created moments ago by travelers worldwide
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Engine Active
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CURATED_PREVIEWS.map((card) => (
            <div
              key={card.city}
              onClick={() => handleSelectCurated(card)}
              className="rounded-3xl bg-surface-container-lowest/80 backdrop-blur-xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col gap-3 group cursor-pointer hover:-translate-y-1"
            >
              <div className="relative w-full h-44 rounded-2xl overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md font-label-sm text-label-sm ${card.tagColor} font-semibold shadow-sm`}
                >
                  {card.city}
                </span>
                <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface shadow-sm group-hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined text-[16px]">
                    favorite
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-1 px-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-title-md text-title-md font-bold text-on-surface">
                    {card.title}
                  </h3>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold">
                    {card.price}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                  {card.desc}
                </p>
                <div className="flex items-center gap-2 mt-2 pt-2 border-t border-surface-container-high/60 text-outline font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[14px]">
                    restaurant
                  </span>{" "}
                  {card.stops}
                  <span className="text-outline-variant">•</span>
                  <span className="material-symbols-outlined text-[14px]">
                    directions_walk
                  </span>{" "}
                  {card.density}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ChatBubble component */}
      <ChatBubble city={city} />

      {/* Aetheria Glass Footer */}
      <footer className="w-full mt-auto pt-space-xl pb-space-lg">
        <div className="backdrop-blur-xl bg-surface-container-lowest/40 border border-surface-container-lowest/60 rounded-2xl p-space-lg md:p-space-xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.04)]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg pb-space-lg border-b border-surface-container-highest/60">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-sm">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-xs font-bold shadow-sm">
                  ✈
                </div>
                <span className="font-headline-sm text-headline-sm font-bold text-on-surface">
                  VoyageAI
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
                Intelligent journeys powered by next-gen AI. Seamless discovery and ethereal curation.
              </p>
            </div>
            <nav className="flex flex-wrap items-center gap-space-lg">
              <Link
                href="/destinations"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Explore
              </Link>
              <Link
                href="/planner"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Plan Trip
              </Link>
              <Link
                href="/budget"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Budget
              </Link>
              <Link
                href="/recommendations"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Recommend
              </Link>
            </nav>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-md">
            <div className="flex items-center gap-space-md">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-surface-container-lowest/70 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-surface-container-lowest/70 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-surface-container-lowest/70 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">forum</span>
              </a>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              © {new Date().getFullYear()} VoyageAI Technologies Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
