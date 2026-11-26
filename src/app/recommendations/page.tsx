"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import RecommendationCard from "@/src/components/recommendations/RecommendationCard";
import RecommendationFilter from "@/src/components/recommendations/RecommendationFilter";
import RecommendationMapView from "@/src/components/recommendations/RecommendationMapView";
import RecommendationConcierge from "@/src/components/recommendations/RecommendationConcierge";
import { Destination, CurrencyType } from "@/src/components/recommendations/types";

const ALL_DESTINATIONS: Destination[] = [
  {
    city: "Bali",
    country: "Indonesia",
    region: "Southeast Asia",
    matchScore: 96,
    desc: "An ethereal sanctuary weaving verdant jungle terraces, holistic spiritual sanctuaries, and radiant coastal surf breaks.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7uqpPR2s-7JsRaObM4YXKYSr5DbrYGMwH_ElWYj1KEZuOfcxOZaBIK8O-95oyzyfpSuyyzMnFP8TWT5QFp7csNsspgXjLA1nnwT3g8qXXFzorRIFJOmnE9ceGiGK-XXdyduxlFstgA0hYozHq1kOewSLU5xPIEYD3O0YgY_vNX5GBdvrAhxVaE5IK0WKgqIboanVROrLhDRIEKq2DOLKxdxnNLiSUABijG_biQTQ",
    tags: ["Beach", "Nature", "Wellness"],
    budgets: ["Budget", "Mid-range"],
    travelers: "Couples & Solo",
    climate: "Tropical (28°C)",
    spendVector: "Mid-range",
    coordinates: { lat: -8.4095, lng: 115.1889 },
  },
  {
    city: "Cappadocia",
    country: "Turkey",
    region: "Central Anatolia",
    matchScore: 94,
    desc: "Surreal honeycombed geological spires, subterranean sanctuaries, and panoramic dawn balloon flights over sculpted valleys.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvZgvxLL4vQLbqjv8kEWhG8qY2eLo9f55Zxxf9XWaZpmrYIs7tmsSDwJfdfhYovByVz-EnL1hGoafXD3FvFmECIaLCgOMGA3LfR-3_7VyOqw2a-h7elPCqkLtyK1jS4YcwloQD5RkmAXYzqLZsJvBQ6tE0Nyubsytlz7hK-caKpLrbThiiemh0xPxXgBX2uUSZsonI4HmVw_jSknUi2LdrOpgxbgL3wlIMSm2OZRs",
    tags: ["Nature", "History", "Adventure"],
    budgets: ["Budget", "Mid-range"],
    travelers: "Explorers & Couples",
    climate: "Semi-arid (22°C)",
    spendVector: "Budget",
    coordinates: { lat: 38.6431, lng: 34.8289 },
  },
  {
    city: "Kyoto",
    country: "Japan",
    region: "Kansai Region",
    matchScore: 91,
    desc: "Timeless imperial heritage, meditative moss rock gardens, secluded cedar temples, and transcendent tea ceremonies.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3hiVUh79fLdRUZvoSM-JBrCHPQWfuC0zHXpxLW66CIwAXHxVYUD32_Px13fGNu4I0o0IeN-ygn-4aDlOLioWucXWUL6TWIWBXGeIQtu7pFmclfQyCs9QyigBjEKMOWAtImHfF7ody1ZQ8D8SSslWBEEhTiGcZujhVpfDT7JKoGVWmOmyiKnM-gnO6BdBqqht-kWGOsENHZP-RBdMhS1jH5l3uFT6eGpf8zF26TAQ",
    tags: ["Culture", "Nature", "Wellness"],
    budgets: ["Mid-range", "Premium"],
    travelers: "Mindful Wanderers",
    climate: "Temperate (19°C)",
    spendVector: "Mid-range",
    coordinates: { lat: 35.0116, lng: 135.7681 },
  },
  {
    city: "Medellín",
    country: "Colombia",
    region: "Antioquia",
    matchScore: 89,
    desc: "The City of Eternal Spring: visionary hillside cable transit, vibrant artistic enclaves, and spirited nightlife.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC76yiwN4fYMyQdXRk5sXRp7JyXr9mnRahU98MPQHdC76L8sbIjEj6BUg--eu9YvbejapOU-HlkRC54uy75_84vV1K_EkZ9AD2MY0uGDnIaE8ri178MRCoGjAkf4umhKDN0EAxbilYjwMT72fFruFqia7Emu1E917w48zuv-ZKclc6JjVFAHFrtfaH2Dt-88DfHQe2-NsgGNUg5g2dD5a4k6zF5_ElKNLwm_QOkjo0",
    tags: ["Nature", "Culture", "Nightlife"],
    budgets: ["Budget", "Mid-range"],
    travelers: "Solo & Social",
    climate: "Springlike (24°C)",
    spendVector: "Budget",
    coordinates: { lat: 6.2442, lng: -75.5812 },
  },
  {
    city: "Tokyo",
    country: "Japan",
    region: "Kanto Region",
    matchScore: 95,
    desc: "Ultramodern neon cityscape meets centuries-old shrines, world-famous gastronomy, and boundless subterranean shopping avenues.",
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
    tags: ["Food", "History", "Shopping", "Nightlife"],
    budgets: ["Mid-range", "Premium", "Luxury"],
    travelers: "Urban Explorers",
    climate: "Temperate (20°C)",
    spendVector: "Premium",
    coordinates: { lat: 35.6762, lng: 139.6503 },
  },
  {
    city: "Paris",
    country: "France",
    region: "Western Europe",
    matchScore: 93,
    desc: "The City of Light: monumental Haussmannian boulevards, Louvre masterworks, legendary bistro terraces, and romantic riverwalks.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    tags: ["Museums", "Food", "History"],
    budgets: ["Premium", "Luxury"],
    travelers: "Romantics & Art Lovers",
    climate: "Oceanic (18°C)",
    spendVector: "Premium",
    coordinates: { lat: 48.8566, lng: 2.3522 },
  },
  {
    city: "Santorini",
    country: "Greece",
    region: "Cyclades Archipelago",
    matchScore: 92,
    desc: "Iconic whitewashed cliffside villas perched over azure Aegean caldera waters, volcanic vineyards, and fiery Aegean sunsets.",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    tags: ["Beach", "Wellness", "Food"],
    budgets: ["Premium", "Luxury"],
    travelers: "Couples & Honeymooners",
    climate: "Mediterranean (26°C)",
    spendVector: "Luxury",
    coordinates: { lat: 36.3932, lng: 25.4615 },
  },
  {
    city: "Dubai",
    country: "UAE",
    region: "Arabian Gulf",
    matchScore: 90,
    desc: "Miraculous desert metropolis featuring soaring spires, private yacht marinas, dune safari camps, and luxury retail sanctuaries.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    tags: ["Shopping", "Nightlife", "Beach"],
    budgets: ["Premium", "Luxury"],
    travelers: "Luxury Seekers",
    climate: "Desert (32°C)",
    spendVector: "Luxury",
    coordinates: { lat: 25.2048, lng: 55.2708 },
  },
  {
    city: "Rome",
    country: "Italy",
    region: "Southern Europe",
    matchScore: 93,
    desc: "Ancient Roman colosseums, cinematic piazzas, candlelit trattorias, and sacred Renaissance masterworks in the Eternal City.",
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    tags: ["History", "Culture", "Food"],
    budgets: ["Mid-range", "Premium"],
    travelers: "History & Food Lovers",
    climate: "Mediterranean (23°C)",
    spendVector: "Mid-range",
    coordinates: { lat: 41.9028, lng: 12.4964 },
  },
  {
    city: "Barcelona",
    country: "Spain",
    region: "Catalonia",
    matchScore: 92,
    desc: "Gaudí's fantastical Sagrada Família, golden Mediterranean beaches, bustling tapas alleys, and vibrant Gothic Quarter nights.",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80",
    tags: ["Beach", "Culture", "Nightlife", "Food"],
    budgets: ["Budget", "Mid-range"],
    travelers: "Social Wanderers",
    climate: "Sunny Coastal (25°C)",
    spendVector: "Mid-range",
    coordinates: { lat: 41.3879, lng: 2.1699 },
  },
  {
    city: "Bangkok",
    country: "Thailand",
    region: "Southeast Asia",
    matchScore: 89,
    desc: "Gilded riverside temples, world-renowned street food markets, vibrant tuk-tuk avenues, and dazzling rooftop lounges.",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80",
    tags: ["Food", "Culture", "Shopping"],
    budgets: ["Budget", "Mid-range"],
    travelers: "Adventurers & Foodies",
    climate: "Tropical (31°C)",
    spendVector: "Budget",
    coordinates: { lat: 13.7563, lng: 100.5018 },
  },
  {
    city: "Zermatt",
    country: "Switzerland",
    region: "Swiss Alps",
    matchScore: 94,
    desc: "Pristine alpine wonderland framed by the iconic Matterhorn, crystal glacial lakes, panoramic cogwheel railways, and fresh mountain air.",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    tags: ["Nature", "Adventure", "Wellness"],
    budgets: ["Premium", "Luxury"],
    travelers: "Alpine Explorers",
    climate: "Alpine (14°C)",
    spendVector: "Luxury",
    coordinates: { lat: 45.9765, lng: 7.7491 },
  },
];

export default function RecommendationsPage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Nature"]);
  const [selectedBudget, setSelectedBudget] = useState<string>("Mid-range");
  const [currency, setCurrency] = useState<CurrencyType>("USD");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [isComputing, setIsComputing] = useState(false);
  const [fadeResults, setFadeResults] = useState(false);
  const [destinationsList, setDestinationsList] = useState<Destination[]>(ALL_DESTINATIONS);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleCompute = async () => {
    setIsComputing(true);
    setFadeResults(true);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests: selectedInterests,
          budget: selectedBudget,
          top_k: 9,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.destinations && Array.isArray(data.destinations) && data.destinations.length > 0) {
          setDestinationsList(data.destinations);
        }
      }
    } catch (err) {
      console.warn("Using local vector calculation:", err);
    } finally {
      setTimeout(() => {
        setIsComputing(false);
        setFadeResults(false);
      }, 500);
    }
  };

  // Filter and dynamic match ranking
  const filteredDestinations = destinationsList.filter((d) => {
    const interestMatch =
      selectedInterests.length === 0 ||
      selectedInterests.some((i) => d.tags.includes(i));
    const budgetMatch =
      !selectedBudget || d.budgets.includes(selectedBudget);
    return interestMatch && budgetMatch;
  }).sort((a, b) => b.matchScore - a.matchScore);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6e6fa] via-surface to-[#e0f7fa] font-body-md text-body-md text-on-surface flex flex-col relative antialiased selection:bg-primary-container selection:text-white">
      {/* Global Constant Navbar */}
      <Navbar />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin-desktop pt-8 pb-20">
        <div className="flex flex-col w-full pb-space-xl">
          {/* Top Section: AI Vector & Precision Controls */}
          <div className="relative w-full mb-space-lg">
            {/* Ambient Prismatic Backglow */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-36 bg-gradient-to-r from-primary/15 via-tertiary/15 to-secondary/10 blur-3xl -z-10 pointer-events-none rounded-full" />

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
              <div className="flex flex-col max-w-2xl">
                {/* Neural Affinity Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md shadow-sm w-fit mb-space-sm border border-surface-container-lowest/90">
                  <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary font-semibold">
                    ✦ NEURAL PREFERENCE ENGINE • 99.2% RELEVANCE VECTOR
                  </span>
                </div>

                <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight flex items-center gap-2">
                  <span>✨ AI Destination Recommendations</span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
                  Tell us your interests and budget — we&apos;ll suggest the best destinations for you.
                </p>
              </div>

              {/* Controls: Currency & Engine Sort Badge */}
              <div className="flex items-center gap-space-sm self-start md:self-auto flex-wrap">
                <div className="flex items-center bg-surface-container-lowest/80 backdrop-blur-md px-3 py-2 rounded-full shadow-sm text-on-surface border border-surface-container-lowest/90">
                  <span className="material-symbols-outlined text-base text-primary mr-1">
                    payments
                  </span>
                  <label className="sr-only" htmlFor="currency-select">
                    Currency
                  </label>
                  <select
                    id="currency-select"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as CurrencyType)}
                    className="bg-transparent font-label-md text-label-md text-on-surface font-semibold focus:outline-none cursor-pointer pr-1"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="JPY">JPY (¥)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-container-lowest/80 backdrop-blur-md shadow-sm border border-surface-container-lowest/90">
                  <span
                    className="material-symbols-outlined text-base text-tertiary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    insights
                  </span>
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Sorting:
                  </span>
                  <span className="font-label-md text-label-md text-primary font-semibold">
                    AI Neural Affinity
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Master Filter Panel (Ethereal Floating Glass Card) */}
          <RecommendationFilter
            selectedInterests={selectedInterests}
            onToggleInterest={toggleInterest}
            selectedBudget={selectedBudget}
            onSelectBudget={setSelectedBudget}
            onCompute={handleCompute}
            isComputing={isComputing}
          />

          {/* Results Section */}
          <section className="w-full flex flex-col gap-space-lg">
            {/* View Switcher & Result Count */}
            <div className="flex items-center justify-between flex-wrap gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <h2 className="font-headline-md text-headline-md font-bold text-on-surface">
                  {filteredDestinations.length} Destination
                  {filteredDestinations.length !== 1 ? "s" : ""} Found
                </h2>
                <span className="font-label-md text-label-md px-2.5 py-0.5 rounded-full bg-tertiary/10 text-tertiary font-semibold">
                  Sorted by AI Match Score
                </span>
              </div>

              {/* Segmented View Toggle */}
              <div className="flex items-center p-1 rounded-full bg-surface-container-lowest/80 backdrop-blur-md shadow-sm border border-surface-container-lowest/90">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-sm font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-base">
                    grid_view
                  </span>
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("map")}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                    viewMode === "map"
                      ? "bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-sm font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-base">
                    map
                  </span>
                  <span>Map</span>
                </button>
              </div>
            </div>

            {/* Results Content */}
            {viewMode === "map" ? (
              <RecommendationMapView destinations={filteredDestinations} />
            ) : (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full transition-opacity duration-300 ${
                  fadeResults ? "opacity-40 scale-[0.99]" : "opacity-100 scale-100"
                }`}
              >
                {filteredDestinations.length > 0 ? (
                  filteredDestinations.map((dest) => (
                    <RecommendationCard key={dest.city} destination={dest} />
                  ))
                ) : (
                  <div className="col-span-full py-16 flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-surface-container-lowest/70 backdrop-blur-xl border border-surface-container-lowest/90">
                    <span className="text-4xl mb-3">🔍</span>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-1">
                      No matching destinations found
                    </h3>
                    <p className="font-body-md text-on-surface-variant max-w-md mb-6">
                      Try expanding your interest tags or adjusting the daily allocation profile.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedInterests(["Nature"]);
                        setSelectedBudget("Mid-range");
                      }}
                      className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
                    >
                      Reset to Default Filters
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Interactive Floating AI Concierge Widget */}
          <RecommendationConcierge
            selectedInterests={selectedInterests}
            selectedBudget={selectedBudget}
          />
        </div>
      </main>

      {/* Aetheria Glass Footer */}
      <footer className="w-full mt-auto pt-space-xl pb-space-lg px-margin-mobile md:px-margin-tablet lg:px-margin-desktop">
        <div className="max-w-[1440px] mx-auto backdrop-blur-xl bg-surface-container-lowest/40 border border-surface-container-lowest/60 rounded-2xl p-space-lg md:p-space-xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.04)]">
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
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors font-semibold"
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
