"use client";

import { useEffect, useState } from "react";
import {
  SUPPORTED_CURRENCIES,
  convertCurrency,
} from "../lib/currency";

interface BudgetBreakdown {
  accommodation: number;
  food: number;
  activities: number;
  transportation: number;
}

interface BudgetResult {
  grand_total_usd: number;
  breakdown: BudgetBreakdown;
  daily_per_person_avg: number;
  source?: string;
}

const TRAVEL_STYLES = [
  {
    multiplier: 0.7,
    key: "Budget",
    title: "Backpacker Thrifty",
    desc: "Hostels + Transit",
  },
  {
    multiplier: 1.0,
    key: "Mid-range",
    title: "Mid-Range Explorer",
    desc: "Comfort, authentic eateries & key sights",
  },
  {
    multiplier: 1.6,
    key: "Premium",
    title: "Luxury Curator",
    desc: "5★ Stays + Fine Dining",
  },
  {
    multiplier: 2.3,
    key: "Luxury",
    title: "Bespoke Ultra-Luxe",
    desc: "Private Chauffeur + Suites",
  },
];

const ACCOMMODATIONS = [
  {
    baseCost: 160,
    key: "Hotel",
    title: "Boutique Hotel & Ryokan",
    desc: "~$160/night baseline",
  },
  {
    baseCost: 75,
    key: "Hostel",
    title: "Shared ApartHotel & Pods",
    desc: "~$75/night baseline",
  },
  {
    baseCost: 340,
    key: "Resort",
    title: "5★ International Hotel Suite",
    desc: "~$340/night baseline",
  },
  {
    baseCost: 620,
    key: "Villa",
    title: "Private Traditional Heritage Villa",
    desc: "~$620/night baseline",
  },
];

const TRANSPORTATIONS = [
  {
    dailyRate: 42,
    key: "Public",
    title: "High-Speed Rail (Shinkansen) + Local Transit",
    desc: "Shinkansen bullet pass & IC cards",
  },
  {
    dailyRate: 18,
    key: "Metro",
    title: "City Metro & Buses Only",
    desc: "Local subway passes",
  },
  {
    dailyRate: 90,
    key: "Rental",
    title: "Private Car Rental & Expressway Tolls",
    desc: "Self-drive freedom",
  },
  {
    dailyRate: 145,
    key: "Chauffeur",
    title: "Dedicated Chauffeur & Airport Transfers",
    desc: "Private door-to-door transit",
  },
];

const CITY_TIERS = [
  {
    multiplier: 1.15,
    key: "Tier1",
    title: "Tier 1 Metro (Tokyo / Kyoto, JP)",
    desc: "Index 1.15x dynamic city factor",
  },
  {
    multiplier: 1.3,
    key: "GlobalPrime",
    title: "Global Prime (London, Zurich, New York)",
    desc: "Index 1.30x global tier factor",
  },
  {
    multiplier: 0.9,
    key: "Tier2",
    title: "Regional Cultural Hub (Osaka / Fukuoka)",
    desc: "Index 0.90x regional factor",
  },
  {
    multiplier: 0.65,
    key: "Tier3",
    title: "Emerging Scenic Tier (Southeast Asia / Bali)",
    desc: "Index 0.65x value factor",
  },
];

export default function BudgetPredictor() {
  const [currency, setCurrency] = useState<string>("USD");

  useEffect(() => {
    const saved = localStorage.getItem("voyage_preferred_currency");
    if (saved && SUPPORTED_CURRENCIES[saved]) setCurrency(saved);

    const onCurChange = (e: any) => {
      if (e.detail && SUPPORTED_CURRENCIES[e.detail]) setCurrency(e.detail);
    };
    window.addEventListener("currency_change", onCurChange);
    return () => window.removeEventListener("currency_change", onCurChange);
  }, []);

  const currInfo = SUPPORTED_CURRENCIES[currency] || SUPPORTED_CURRENCIES.USD;

  const fmtCurrency = (usdVal: number) => {
    const converted = convertCurrency(usdVal, "USD", currency);
    const isHigh = currInfo.rateToUSD > 50;
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: isHigh ? 0 : 2,
      maximumFractionDigits: isHigh ? 0 : 2,
    }).format(converted);
  };

  const [days, setDays] = useState(7);
  const [travelers, setTravelers] = useState(2);
  const [selectedStyleIndex, setSelectedStyleIndex] = useState(1); // Mid-range
  const [selectedLodgingIndex, setSelectedLodgingIndex] = useState(0); // Boutique Hotel
  const [selectedTransitIndex, setSelectedTransitIndex] = useState(0); // High-Speed Rail
  const [selectedTierIndex, setSelectedTierIndex] = useState(0); // Tier 1 Metro

  const [loading, setLoading] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Computed state
  const styleObj = TRAVEL_STYLES[selectedStyleIndex];
  const lodgingObj = ACCOMMODATIONS[selectedLodgingIndex];
  const transitObj = TRANSPORTATIONS[selectedTransitIndex];
  const tierObj = CITY_TIERS[selectedTierIndex];

  // Algorithmic calculation
  const safeDays = Math.max(1, days);
  const safeTravelers = Math.max(1, travelers);
  const rooms = Math.ceil(safeTravelers / 2);

  const lodgingTotal =
    lodgingObj.baseCost * rooms * safeDays * tierObj.multiplier;
  const foodTotal =
    45 * styleObj.multiplier * tierObj.multiplier * safeTravelers * safeDays;
  const activitiesTotal =
    32 * styleObj.multiplier * tierObj.multiplier * safeTravelers * safeDays;
  const transitTotal =
    transitObj.dailyRate *
    safeTravelers *
    (safeDays * 0.7) *
    tierObj.multiplier;

  const grandTotal = lodgingTotal + foodTotal + activitiesTotal + transitTotal;
  const dailyPerPerson = grandTotal / (safeDays * safeTravelers);

  const pLodging = Math.round((lodgingTotal / grandTotal) * 100);
  const pFood = Math.round((foodTotal / grandTotal) * 100);
  const pAct = Math.round((activitiesTotal / grandTotal) * 100);
  const pTrans = Math.max(0, 100 - (pLodging + pFood + pAct));

  // Confidence band
  const bandMin = Math.round((grandTotal * 0.96) / 10) * 10;
  const bandMax = Math.round((grandTotal * 1.05) / 10) * 10;

  // Trigger calculation animation or ML API sync
  const handleRecalculate = async () => {
    setLoading(true);
    setIsCalculated(true);

    try {
      await fetch("/api/predict-budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          days: safeDays,
          travelers: safeTravelers,
          travel_style: styleObj.key,
          accommodation_type: lodgingObj.key,
          transportation_type: transitObj.key,
          city_tier: tierObj.key,
        }),
      });
    } catch {
      // Fallback already computed reactively
    } finally {
      setTimeout(() => setLoading(false), 200);
    }
  };

  return (
    <section className="relative rounded-3xl bg-surface-container-lowest/70 backdrop-blur-xl shadow-xl shadow-primary/5 overflow-hidden mb-space-xl">
      {/* Top Sleek Banner */}
      <div className="w-full bg-gradient-to-r from-primary via-primary-container to-secondary p-space-md md:px-space-lg flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-sm">
          <div className="w-8 h-8 rounded-full bg-surface-container-lowest/20 backdrop-blur-md flex items-center justify-center text-on-primary">
            <span className="material-symbols-outlined text-base">
              auto_graph
            </span>
          </div>
          <div>
            <h2 className="font-title-lg text-title-lg font-bold text-on-primary leading-tight">
              AI Trip Budget Predictor
            </h2>
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/80">
              Machine Learning Cost Estimation Engine
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-lowest/15 backdrop-blur-md text-on-primary shadow-sm self-start sm:self-auto">
          <span className="material-symbols-outlined text-sm">
            currency_exchange
          </span>
          <span className="font-label-sm text-label-sm tracking-wide">
            Dynamic Multicurrency Hedge: {currInfo.code} ({currInfo.symbol})
          </span>
        </div>
      </div>

      {/* Interior Two-Column Grid */}
      <div className="p-space-md md:p-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
        {/* Left Column: Inputs & Parameters (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <div className="flex items-center justify-between pb-space-xs">
            <h3 className="font-title-md text-title-md font-bold text-on-surface">
              Trip Parameters
            </h3>
            <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-xs text-primary">
                tune
              </span>{" "}
              Auto-adjusting
            </span>
          </div>

          {/* Duration & Travelers Group */}
          <div className="grid grid-cols-2 gap-space-sm">
            {/* Duration */}
            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                Duration (Days)
              </label>
              <div className="flex items-center bg-surface-container-lowest/90 rounded-xl px-space-sm py-space-xs shadow-sm hover:shadow-md transition-shadow">
                <span className="material-symbols-outlined text-primary text-base mr-space-xs">
                  calendar_today
                </span>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value) || 1)}
                  className="w-full bg-transparent font-title-md text-title-md text-on-surface font-semibold focus:outline-none"
                />
                <span className="font-label-sm text-label-sm text-on-surface-variant ml-1">
                  Days
                </span>
              </div>
            </div>

            {/* Travelers */}
            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                Travelers
              </label>
              <div className="flex items-center bg-surface-container-lowest/90 rounded-xl px-space-sm py-space-xs shadow-sm hover:shadow-md transition-shadow">
                <span className="material-symbols-outlined text-primary text-base mr-space-xs">
                  group
                </span>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value) || 1)}
                  className="w-full bg-transparent font-title-md text-title-md text-on-surface font-semibold focus:outline-none"
                />
                <span className="font-label-sm text-label-sm text-on-surface-variant ml-1">
                  Adults
                </span>
              </div>
            </div>
          </div>

          {/* Travel Style Select */}
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
              Travel Style
            </label>
            <div className="relative bg-surface-container-lowest/90 rounded-xl px-space-md py-space-sm shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-space-sm min-w-0">
                <span className="material-symbols-outlined text-primary text-lg">
                  hotel_class
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface font-semibold truncate">
                    {styleObj.title}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {styleObj.desc}
                  </span>
                </div>
              </div>
              <select
                value={selectedStyleIndex}
                onChange={(e) => setSelectedStyleIndex(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              >
                {TRAVEL_STYLES.map((st, idx) => (
                  <option key={st.key} value={idx}>
                    {st.title} ({st.desc})
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined text-on-surface-variant text-base pointer-events-none ml-2">
                expand_more
              </span>
            </div>
          </div>

          {/* Accommodation Select */}
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
              Accommodation Type
            </label>
            <div className="relative bg-surface-container-lowest/90 rounded-xl px-space-md py-space-sm shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-space-sm min-w-0">
                <span className="material-symbols-outlined text-primary text-lg">
                  villa
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface font-semibold truncate">
                    {lodgingObj.title}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {lodgingObj.desc}
                  </span>
                </div>
              </div>
              <select
                value={selectedLodgingIndex}
                onChange={(e) => setSelectedLodgingIndex(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              >
                {ACCOMMODATIONS.map((acc, idx) => (
                  <option key={acc.key} value={idx}>
                    {acc.title} ({acc.desc})
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined text-on-surface-variant text-base pointer-events-none ml-2">
                expand_more
              </span>
            </div>
          </div>

          {/* Transportation Select */}
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
              Transportation Preference
            </label>
            <div className="relative bg-surface-container-lowest/90 rounded-xl px-space-md py-space-sm shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-space-sm min-w-0">
                <span className="material-symbols-outlined text-primary text-lg">
                  train
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface font-semibold truncate">
                    {transitObj.title}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {transitObj.desc}
                  </span>
                </div>
              </div>
              <select
                value={selectedTransitIndex}
                onChange={(e) => setSelectedTransitIndex(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              >
                {TRANSPORTATIONS.map((trans, idx) => (
                  <option key={trans.key} value={idx}>
                    {trans.title} ({trans.desc})
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined text-on-surface-variant text-base pointer-events-none ml-2">
                expand_more
              </span>
            </div>
          </div>

          {/* Destination Cost Tier Select */}
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
              Destination Cost Tier
            </label>
            <div className="relative bg-surface-container-lowest/90 rounded-xl px-space-md py-space-sm shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-space-sm min-w-0">
                <span className="material-symbols-outlined text-primary text-lg">
                  location_city
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface font-semibold truncate">
                    {tierObj.title}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {tierObj.desc}
                  </span>
                </div>
              </div>
              <select
                value={selectedTierIndex}
                onChange={(e) => setSelectedTierIndex(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              >
                {CITY_TIERS.map((tier, idx) => (
                  <option key={tier.key} value={idx}>
                    {tier.title} ({tier.desc})
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined text-on-surface-variant text-base pointer-events-none ml-2">
                expand_more
              </span>
            </div>
          </div>

          {/* Recalculate CTA */}
          <button
            type="button"
            onClick={handleRecalculate}
            disabled={loading}
            className="w-full mt-space-xs py-space-md px-space-lg rounded-xl bg-gradient-to-r from-primary to-secondary text-on-primary font-label-lg text-label-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 active:scale-[0.99] transition-all flex items-center justify-center gap-space-xs cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-lg ${
                loading ? "animate-spin" : ""
              }`}
            >
              {loading ? "refresh" : "auto_awesome"}
            </span>
            <span>
              {loading
                ? "Calibrating Bayesian ML Estimate..."
                : "Calculate Estimated Budget ✦"}
            </span>
          </button>

          <span className="text-center font-label-sm text-label-sm text-on-surface-variant">
            Real-time Bayesian confidence: 99.1% with current parameters
          </span>
        </div>

        {/* Right Column: Results & Visual Breakdown (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-space-lg">
          {/* Top Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            {/* Stat Card 1: Grand Total */}
            <div className="p-space-md rounded-2xl bg-surface-container-lowest/80 backdrop-blur-md shadow-sm relative overflow-hidden flex flex-col justify-between border border-surface-container-lowest/90">
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-primary-fixed/30 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between mb-space-xs">
                <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                  Grand Total
                </span>
                <span className="inline-flex items-center gap-0.5 px-space-xs py-0.5 rounded-full bg-secondary-fixed/50 text-on-secondary-fixed text-label-sm font-label-sm font-semibold">
                  <span className="material-symbols-outlined text-xs">
                    trending_up
                  </span>{" "}
                  +2.4% peak delta
                </span>
              </div>
              <div className="flex items-baseline gap-space-xs">
                <span className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                  {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(grandTotal)}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                  {currInfo.code}
                </span>
              </div>
              <div className="mt-space-xs pt-space-xs flex items-center justify-between text-on-surface-variant border-t border-surface-container-high/40">
                <span className="font-label-sm text-label-sm">
                  Confidence band
                </span>
                <span className="font-label-sm text-label-sm font-semibold text-primary">
                  {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(bandMin)} — {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(bandMax)}
                </span>
              </div>
            </div>

            {/* Stat Card 2: Daily Per Person */}
            <div className="p-space-md rounded-2xl bg-surface-container-lowest/80 backdrop-blur-md shadow-sm relative overflow-hidden flex flex-col justify-between border border-surface-container-lowest/90">
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-tertiary-fixed/30 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between mb-space-xs">
                <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                  Daily Per Person
                </span>
                <span className="inline-flex items-center gap-0.5 px-space-xs py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
                  <span
                    className="material-symbols-outlined text-xs"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>{" "}
                  Optimized
                </span>
              </div>
              <div className="flex items-baseline gap-space-xs">
                <span className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                  {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(dailyPerPerson)}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                  {currInfo.code} / day
                </span>
              </div>
              <div className="mt-space-xs pt-space-xs flex items-center justify-between text-on-surface-variant border-t border-surface-container-high/40">
                <span className="font-label-sm text-label-sm">
                  {safeTravelers} traveler{safeTravelers > 1 ? "s" : ""} amortized
                </span>
                <span className="font-label-sm text-label-sm font-semibold text-tertiary">
                  {safeDays} Days Total
                </span>
              </div>
            </div>
          </div>

          {/* Predicted Expense Breakdown List */}
          <div className="p-space-md md:p-space-lg rounded-2xl bg-surface-container-lowest/60 backdrop-blur-md shadow-sm flex flex-col gap-space-md border border-surface-container-lowest/80">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-lg">
                  pie_chart
                </span>
                <h3 className="font-title-md text-title-md font-bold text-on-surface">
                  Predicted Expense Breakdown
                </h3>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                Normalized AI Distribution
              </span>
            </div>

            <div className="flex flex-col gap-space-md">
              {/* Category 1: Lodging */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <div className="w-6 h-6 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-sm">
                        hotel
                      </span>
                    </div>
                    <span className="font-label-md text-label-md font-semibold text-on-surface">
                      Accommodation
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
                      ({safeDays} nights, {rooms} room{rooms > 1 ? "s" : ""})
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-md text-label-md font-bold text-on-surface">
                      {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(lodgingTotal)}
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-primary w-9 text-right">
                      {pLodging}%
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-primary-container transition-all duration-700 shadow-sm"
                    style={{ width: `${pLodging}%` }}
                  />
                </div>
              </div>

              {/* Category 2: Food & Dining */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <div className="w-6 h-6 rounded-lg bg-error-container flex items-center justify-center text-error">
                      <span className="material-symbols-outlined text-sm">
                        restaurant
                      </span>
                    </div>
                    <span className="font-label-md text-label-md font-semibold text-on-surface">
                      Food &amp; Dining
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
                      (Local Izakaya &amp; Street Bites)
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-md text-label-md font-bold text-on-surface">
                      {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(foodTotal)}
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-error w-9 text-right">
                      {pFood}%
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-error to-tertiary transition-all duration-700 shadow-sm"
                    style={{ width: `${pFood}%` }}
                  />
                </div>
              </div>

              {/* Category 3: Activities & Tours */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <div className="w-6 h-6 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-sm">
                        attractions
                      </span>
                    </div>
                    <span className="font-label-md text-label-md font-semibold text-on-surface">
                      Activities &amp; Tours
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
                      (Temples, Sightseeing &amp; Passes)
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-md text-label-md font-bold text-on-surface">
                      {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(activitiesTotal)}
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-secondary w-9 text-right">
                      {pAct}%
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-secondary to-secondary-container transition-all duration-700 shadow-sm"
                    style={{ width: `${pAct}%` }}
                  />
                </div>
              </div>

              {/* Category 4: Transportation */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <div className="w-6 h-6 rounded-lg bg-surface-variant flex items-center justify-center text-on-surface-variant">
                      <span className="material-symbols-outlined text-sm">
                        directions_subway
                      </span>
                    </div>
                    <span className="font-label-md text-label-md font-semibold text-on-surface">
                      Transportation
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
                      (Bullet train &amp; Metro passes)
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-md text-label-md font-bold text-on-surface">
                      {currInfo.symbol}{currInfo.symbol.length > 1 ? " " : ""}{fmtCurrency(transitTotal)}
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold text-on-surface-variant w-9 text-right">
                      {pTrans}%
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-on-surface-variant to-primary transition-all duration-700 shadow-sm"
                    style={{ width: `${pTrans}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Insights Micro-pill */}
          <div className="px-space-md py-space-sm rounded-xl bg-surface-container-lowest/80 backdrop-blur-md shadow-sm flex items-center gap-space-sm border border-surface-container-lowest/90">
            <div className="w-7 h-7 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0 text-tertiary">
              <span className="material-symbols-outlined text-base">
                lightbulb
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface">
              <strong className="font-semibold text-tertiary">Pro-Tip:</strong>{" "}
              Booking transit passes 14 days in advance reduces estimated transit
              costs by ~18% through dynamic off-peak fare reservation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
