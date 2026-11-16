"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

const SAMPLES = [
  {
    text: "A 5-day architectural & specialty coffee escape in Kyoto for two under $2,200",
    preview:
      "Identified 12 artisan kissatens, 3 Zen gardens with morning meditation slots, and a boutique ryokan in Higashiyama saving $340 vs conventional booking.",
  },
  {
    text: "3 days of high-elevation hiking & thermal springs in Iceland under $1,800",
    preview:
      "Configured route along the Golden Circle & Landmannalaugar: 2 secluded geotherm baths with zero permit queues, plus dynamic wind-safe route alerts.",
  },
  {
    text: "Solo foodie walk through Oaxaca's street markets & mezcal distilleries",
    preview:
      "Mapped 8 traditional comedores in Mercado 20 de Noviembre and two artisanal palenques with pre-reserved master distiller tastings.",
  },
  {
    text: "Family-friendly coastal week in Mallorca with quiet sandy coves",
    preview:
      "Curated 4 tranquil calas on the southeast shore, shallow calm surf predictions, and villa stays avoiding party zones.",
  },
];

const DESTINATIONS = [
  {
    city: "Paris, France",
    category: "Culture & Art",
    rating: 4.9,
    badge: "Spring Peak",
    badgeBg: "bg-primary/80",
    days: "4-6 Days avg.",
    price: "Est. $1,450",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAFw-qOCTbz4HbWs6QlJYOLQoOvE-40PhivIKuRGCaAymnsxJ35EdyHKy6RTFLh-Gc3iDTMmamPH74kb9W2WRYo125Rc2W39PrfuWeK587M2_10E4Mt65eHGftqrcB_FpjY61OFhSURo2bVTNQ1Z67GRCj3W8f0FzV5l3d3HfQKz_R45mO_egtTKG7oLgKJcHOIOMi_sp37DeJ1ByHyTKdCWoJJlc5oi72S_QBMOJM",
    link: "/planner?city=Paris",
  },
  {
    city: "Bali, Indonesia",
    category: "Tropical & Wellness",
    rating: 4.9,
    badge: "Trending",
    badgeBg: "bg-secondary/80",
    days: "7-10 Days avg.",
    price: "Est. $890",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtJmUjd_BN_R7Jbj3Edb-zWlfMFDZH2caYR8sf3f9TT9_kqXPtOsL7cFunwUFqGuZ-K0mMkfLaD9EKSYcQZTVUU7ScnOlHtLOPcWT5ZJ9Uc5wFOrbB_oQFNqDUxwAmKy5n_sCJaWBklpp14bAm2NKfPJhyVQnhZB13mORGAPW5DcozmSlLfBoRy833Z_zIop5yUEY_WlDFEY23kJwdGB_MHpuKpVVQ540EjBKzHXE",
    link: "/planner?city=Bali",
  },
  {
    city: "Tokyo, Japan",
    category: "Tech & Culinary",
    rating: 5.0,
    badge: "Must Visit",
    badgeBg: "bg-tertiary/80",
    days: "6-8 Days avg.",
    price: "Est. $1,820",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuPnAw4GEsCutNmFpcOG_2rM24pjm7wf6tUIfqH0QSbsWO0FVtJIehdKLDHtrgRF4tT8OzDyU1wdlcCmG94whcXRCbErEx0JnMmAx8C6u2zrr5nkPVDqGDralHe7XGD-kqI9qKYGk9JfN1kxh5FUoRc17KFFQ1NJGw7Gw75XWBHBhVVSnPj42rtfX1c0l9Un4WRQ7WIXOEZRwdL9C7jEgP8mCDtpD9IRha_KubNps",
    link: "/planner?city=Tokyo",
  },
  {
    city: "Istanbul, Turkey",
    category: "Heritage & Spice",
    rating: 4.8,
    badge: "Historical",
    badgeBg: "bg-primary-container/90",
    days: "5-7 Days avg.",
    price: "Est. $940",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbJuBv7VCfIejuf2l9XM1XOQ4U2maQM8hJFy38Vezb3P5MalNrV6N0p35ejgIIhh_lHnKYngSYyBdnvaewp4hNsoR7Gh8ZKEWUZCViOcTFw4TYXsokEvnHleUSzR4OH2l3BdztnOZLcmQu3JggvHV00iYcl2czMH0LJ1Ubk8G1OK87ahf5Zsh3CRUOBKNwTfzxW4KmcXwkNy7oU0sF5neG8O5dCceWtZx_UDFO2aw",
    link: "/planner?city=Istanbul",
  },
  {
    city: "New York, USA",
    category: "Urban & Energy",
    rating: 4.9,
    badge: "Iconic",
    badgeBg: "bg-secondary/80",
    days: "4-5 Days avg.",
    price: "Est. $1,980",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDj6G7Q7-CLYvMrbaSYE4i5W0T9tLcmXv4CuBf0YAo13TG4eZBC_g6nLbHk0GmPrMA6jd2DVqaaEz8bo7cnHfbE_k9RgqPpFpme3qSzRdlg8VhHdBRsymuh9PuheymEfgxUuwciiZbUzWVGficVSZ3ygkFpHFQMqkvWFy0TJ05Y2O5GybqdT-bDFq1Dnl1cZJ0ZYm08tKuxfKY66CSGY4X91MR5m2d4Il7VNsc9kso",
    link: "/planner?city=New York",
  },
  {
    city: "Dubai, UAE",
    category: "Luxury & Future",
    rating: 4.8,
    badge: "Architecture",
    badgeBg: "bg-tertiary-container/90",
    days: "4-6 Days avg.",
    price: "Est. $1,650",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQDh18jrVXhsCouBDNhnmLUGVpGGTBaPqfInGrz9PmHVvZ6lZPrimzCj1PZKNFOVGx6Vc69QaKGJnoOsvCwbiGkelUoJXqRUalwKKebAamTwXk8uGD9LjeoG4d4XDEiIYIV9cAwRbfGATkU6uW_kW5kEKzGnhRVQ8UkCtH9PPYdjwQk_OcEInIejA7T8bPn5JXkq44HFpZ8m9v5CylwyiFVi8_S4XWFVJr2jIYgSY",
    link: "/planner?city=Dubai",
  },
];

export default function Home() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [customPrompt, setCustomPrompt] = useState(SAMPLES[0].text);
  const [activePreview, setActivePreview] = useState(SAMPLES[0].preview);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const handleSynthesize = () => {
    setIsSynthesizing(true);
    const nextIdx = (promptIndex + 1) % SAMPLES.length;
    setPromptIndex(nextIdx);
    setTimeout(() => {
      setCustomPrompt(SAMPLES[nextIdx].text);
      setActivePreview(SAMPLES[nextIdx].preview);
      setIsSynthesizing(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6e6fa] via-surface to-[#e0f7fa] font-body-md text-body-md text-on-surface flex flex-col relative antialiased selection:bg-primary-container selection:text-white">
      {/* ========================================================= */}
      {/* FLOATING GLASS HEADER / NAVIGATION                      */}
      {/* ========================================================= */}
      <Navbar />

      {/* ========================================================= */}
      {/* MAIN BODY CONTENT                                         */}
      {/* ========================================================= */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin-desktop pt-12">
        <div className="flex flex-col w-full">
          {/* AMBIENT LIVING ATMOSPHERE (Decorative fluid mesh layer) */}
          <div className="relative w-full overflow-hidden">
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-primary-container/20 via-tertiary-container/20 to-secondary-container/15 rounded-full blur-[120px] -z-10" />
            <div className="pointer-events-none absolute top-96 -left-32 w-[480px] h-[480px] bg-secondary-fixed-dim/30 rounded-full blur-[100px] -z-10" />
            <div className="pointer-events-none absolute top-[700px] -right-24 w-[520px] h-[520px] bg-tertiary-fixed-dim/30 rounded-full blur-[110px] -z-10" />

            {/* ——— HERO SECTION ——— */}
            <section className="relative pt-8 pb-20 flex flex-col items-center text-center max-w-5xl mx-auto px-margin-mobile md:px-margin-tablet">
              {/* Glowing Badge Pill */}
              <div className="inline-flex items-center gap-space-sm px-space-md py-1.5 rounded-full bg-surface-container-lowest/60 backdrop-blur-xl shadow-[0_8px_24px_-4px_rgba(70,72,212,0.15)] mb-space-lg border border-surface-container-lowest/80">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-primary to-secondary text-on-primary">
                  <span className="material-symbols-outlined text-xs">auto_awesome</span>
                </span>
                <span className="font-label-md text-label-md font-semibold tracking-wide text-on-surface">
                  Powered by Groq AI + ML Neural Vectors
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Headline */}
              <h1 className="font-display text-display font-bold tracking-tight text-on-surface mb-space-md max-w-4xl">
                Your AI-Powered{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-tertiary to-secondary">
                  Smart Travel Guide
                </span>
              </h1>

              {/* Subheadline */}
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-space-xl">
                Craft bespoke itineraries, predict real-time dynamic budgets, and unlock uncharted gems worldwide with hyper-personalized intelligence tailored to your travel cadence.
              </p>

              {/* Action Vectors */}
              <div className="flex flex-wrap items-center justify-center gap-space-md w-full sm:w-auto">
                <Link
                  className="group inline-flex items-center gap-space-sm px-8 py-4 rounded-xl font-label-lg text-label-lg bg-gradient-to-r from-primary to-secondary text-on-primary shadow-[0_12px_32px_-4px_rgba(70,72,212,0.35)] hover:shadow-[0_16px_40px_-4px_rgba(70,72,212,0.5)] hover:scale-[1.02] transition-all"
                  href="/planner"
                >
                  <span className="material-symbols-outlined text-lg transition-transform group-hover:rotate-12">
                    explore
                  </span>
                  <span>Start Planning Now</span>
                </Link>
                <Link
                  className="inline-flex items-center gap-space-sm px-8 py-4 rounded-xl font-label-lg text-label-lg bg-surface-container-lowest/60 hover:bg-surface-container-lowest/90 backdrop-blur-xl text-on-surface shadow-[0_8px_20px_-6px_rgba(0,0,0,0.06)] hover:scale-[1.02] transition-all border border-surface-container-lowest"
                  href="/recommendations"
                >
                  <span className="material-symbols-outlined text-lg text-primary">psychology</span>
                  <span>Get Recommendations</span>
                </Link>
              </div>

              {/* Floating Stats Bar */}
              <div className="w-full mt-space-xl backdrop-blur-2xl bg-surface-container-lowest/55 rounded-2xl shadow-[0_20px_48px_-12px_rgba(70,72,212,0.09)] p-space-md md:p-space-lg border border-surface-container-lowest/80">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-space-md">
                  <div className="flex flex-col items-center justify-center text-center px-space-md md:border-r border-surface-container-highest/40">
                    <span className="font-display-mobile text-display-mobile font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-tertiary">
                      10,000+
                    </span>
                    <span className="font-label-md text-label-md text-on-surface-variant mt-1">
                      Trips Planned
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center px-space-md md:border-r border-surface-container-highest/40">
                    <span className="font-display-mobile text-display-mobile font-bold bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary-container">
                      50+
                    </span>
                    <span className="font-label-md text-label-md text-on-surface-variant mt-1">
                      Countries Covered
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center px-space-md md:border-r border-surface-container-highest/40">
                    <span className="font-display-mobile text-display-mobile font-bold bg-clip-text text-transparent bg-gradient-to-r from-tertiary to-primary">
                      98%
                    </span>
                    <span className="font-label-md text-label-md text-on-surface-variant mt-1">
                      Accuracy Score
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center px-space-md">
                    <span className="font-display-mobile text-display-mobile font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                      24/7
                    </span>
                    <span className="font-label-md text-label-md text-on-surface-variant mt-1">
                      Live Concierge
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* ——— SECTION: BENTO FEATURE TILES ——— */}
            <section className="py-space-xl max-w-7xl mx-auto w-full px-margin-mobile md:px-margin-tablet">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl">
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-label-md text-label-md tracking-wider uppercase mb-space-xs font-semibold">
                    <span className="material-symbols-outlined text-sm">neurology</span>
                    Cognitive Exploration Core
                  </div>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">
                    Engineered for Seamless Voyages
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-space-sm md:mt-0">
                  State-of-the-art inference engines dynamically balance comfort, budget velocity, and spontaneous discovery.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {/* Bento Card 1: AI Itinerary Planner */}
                <Link
                  href="/planner"
                  className="group backdrop-blur-xl bg-surface-container-lowest/60 hover:bg-surface-container-lowest/80 p-space-lg rounded-2xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between border border-surface-container-lowest"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-space-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-2xl">route</span>
                    </div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
                      Adaptive Curation
                    </span>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mt-1 mb-space-xs">
                      AI Itinerary Planner
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Generate minute-by-minute schedules attuned to natural travel pacing, seasonal daylight curves, and sudden weather shifts.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-md flex items-center justify-between border-t border-surface-container-highest/40">
                    <span className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
                      Explore Model{" "}
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Sub-second
                    </span>
                  </div>
                </Link>

                {/* Bento Card 2: Smart Budget Estimator */}
                <Link
                  href="/budget"
                  className="group backdrop-blur-xl bg-surface-container-lowest/60 hover:bg-surface-container-lowest/80 p-space-lg rounded-2xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between border border-surface-container-lowest"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-space-md group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                      <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                    </div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                      Financial Accuracy
                    </span>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mt-1 mb-space-xs">
                      Smart Budget Estimator
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Predictive flight indexing, lodging oscillation forecasts, and automated multicurrency micro-hedges with zero guesswork.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-md flex items-center justify-between border-t border-surface-container-highest/40">
                    <span className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
                      View Analytics{" "}
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      99.4% Match
                    </span>
                  </div>
                </Link>

                {/* Bento Card 3: AI Recommendations */}
                <Link
                  href="/recommendations"
                  className="group backdrop-blur-xl bg-surface-container-lowest/60 hover:bg-surface-container-lowest/80 p-space-lg rounded-2xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between border border-surface-container-lowest"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed mb-space-md group-hover:bg-tertiary group-hover:text-on-tertiary transition-colors">
                      <span className="material-symbols-outlined text-2xl">tips_and_updates</span>
                    </div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary font-semibold">
                      Sub-Radar Discovery
                    </span>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mt-1 mb-space-xs">
                      AI Recommendations
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Unfiltered culinary havens, secluded architectural masterpieces, and hyper-local events known exclusively to neighborhood natives.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-md flex items-center justify-between border-t border-surface-container-highest/40">
                    <span className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
                      Taste Discovery{" "}
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Bespoke
                    </span>
                  </div>
                </Link>

                {/* Bento Card 4: Explore Destinations */}
                <Link
                  href="/destinations"
                  className="group backdrop-blur-xl bg-surface-container-lowest/60 hover:bg-surface-container-lowest/80 p-space-lg rounded-2xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between border border-surface-container-lowest"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-space-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-2xl">public</span>
                    </div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
                      Global Telemetry
                    </span>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mt-1 mb-space-xs">
                      Explore Destinations
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Spatial visual telemetry, crowd density indices, historical UV & rainfall indices, and seasonal vibe heatmaps worldwide.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-md flex items-center justify-between border-t border-surface-container-highest/40">
                    <span className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
                      Open Atlas{" "}
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Live Feed
                    </span>
                  </div>
                </Link>

                {/* Bento Card 5: Nearby Services */}
                <Link
                  href="/nearby"
                  className="group backdrop-blur-xl bg-surface-container-lowest/60 hover:bg-surface-container-lowest/80 p-space-lg rounded-2xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between border border-surface-container-lowest"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-space-md group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                      <span className="material-symbols-outlined text-2xl">radar</span>
                    </div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                      Autonomous Perimeter
                    </span>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mt-1 mb-space-xs">
                      Nearby Services
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Continuous localized situational awareness: high-speed transit nodes, emergency medical clinics, luggage lockers, and vetted remote work spots.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-md flex items-center justify-between border-t border-surface-container-highest/40">
                    <span className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
                      Scan Perimeter{" "}
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Offline Cache
                    </span>
                  </div>
                </Link>

                {/* Bento Card 6: My Saved Trips */}
                <Link
                  href="/saved-trips"
                  className="group backdrop-blur-xl bg-surface-container-lowest/60 hover:bg-surface-container-lowest/80 p-space-lg rounded-2xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between border border-surface-container-lowest"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed mb-space-md group-hover:bg-tertiary group-hover:text-on-tertiary transition-colors">
                      <span className="material-symbols-outlined text-2xl">folder_shared</span>
                    </div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary font-semibold">
                      Synchronized Binders
                    </span>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mt-1 mb-space-xs">
                      My Saved Trips
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Cryptographically secure travel notebooks, collaborative itinerary voting, calendar auto-syncing, and frictionless PDF passport passes.
                    </p>
                  </div>
                  <div className="mt-space-lg pt-space-md flex items-center justify-between border-t border-surface-container-highest/40">
                    <span className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
                      Access Vault{" "}
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Auto-Sync
                    </span>
                  </div>
                </Link>
              </div>
            </section>

            {/* ——— SECTION: TRENDING GLOBAL ESCAPES ——— */}
            <section className="py-space-xl max-w-7xl mx-auto w-full px-margin-mobile md:px-margin-tablet">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl">
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-label-md text-label-md tracking-wider uppercase mb-space-xs font-semibold">
                    <span className="material-symbols-outlined text-sm">flight_takeoff</span>
                    Curated Horizons
                  </div>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">
                    Trending Global Escapes
                  </h2>
                </div>
                <div className="flex items-center gap-space-sm mt-space-sm md:mt-0">
                  <Link
                    href="/destinations"
                    className="font-label-md text-label-md text-primary font-semibold hover:underline mr-2"
                  >
                    View All 12 Destinations →
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {DESTINATIONS.map((dest) => (
                  <Link
                    key={dest.city}
                    href={dest.link}
                    className="group relative h-96 rounded-2xl overflow-hidden shadow-[0_16px_36px_-8px_rgba(70,72,212,0.1)] hover:-translate-y-2 transition-all duration-300 block"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url('${dest.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                    <div className="relative h-full p-space-lg flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-space-sm">
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-label-sm text-label-sm border border-white/30">
                          {dest.category}
                        </span>
                        <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-amber-300 font-label-sm text-label-sm border border-white/10">
                          <span className="material-symbols-outlined text-xs">star</span>{" "}
                          {dest.rating}
                        </span>
                      </div>
                      <div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full ${dest.badgeBg} backdrop-blur-md text-white font-label-sm text-label-sm mb-2 inline-block`}
                        >
                          {dest.badge}
                        </span>
                        <h3 className="font-headline-md text-headline-md font-bold text-white">
                          {dest.city}
                        </h3>
                        <div className="flex items-center justify-between mt-space-xs text-white/90">
                          <span className="font-body-sm text-body-sm flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">schedule</span>{" "}
                            {dest.days}
                          </span>
                          <span className="font-title-md text-title-md font-semibold text-white">
                            {dest.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* ——— SECTION: HOW AUTONOMOUS CURATION UNFOLDS ——— */}
            <section className="py-space-xl max-w-7xl mx-auto w-full px-margin-mobile md:px-margin-tablet">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 text-primary font-label-md text-label-md tracking-wider uppercase mb-space-xs font-semibold">
                  <span className="material-symbols-outlined text-sm">hub</span>
                  Streamlined Velocity
                </div>
                <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">
                  How Autonomous Curation Unfolds
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                  From abstract wanderlust to confirmed bookings in three computational leaps.
                </p>
              </div>

              <div className="relative">
                {/* Connecting Dashed Line on desktop */}
                <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-[2px] border-t-2 border-dashed border-primary/30 z-0" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter relative z-10">
                  {/* Step 1 */}
                  <div className="flex flex-col items-center text-center p-space-lg backdrop-blur-xl bg-surface-container-lowest/60 rounded-2xl shadow-[0_12px_28px_-6px_rgba(70,72,212,0.06)] hover:-translate-y-1 transition-all border border-surface-container-lowest">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary to-primary-container text-on-primary flex items-center justify-center mb-space-md shadow-lg shadow-primary/20">
                      <span className="material-symbols-outlined text-3xl">tune</span>
                    </div>
                    <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-bold mb-space-xs">
                      01
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-space-xs">
                      Tell Us Your Preferences
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Input travel windows, fluid budgets, desired sensory vibes, dietary constraints, and party composition into our context parser.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="flex flex-col items-center text-center p-space-lg backdrop-blur-xl bg-surface-container-lowest/60 rounded-2xl shadow-[0_12px_28px_-6px_rgba(70,72,212,0.06)] hover:-translate-y-1 transition-all border border-surface-container-lowest">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-tertiary to-tertiary-container text-on-tertiary flex items-center justify-center mb-space-md shadow-lg shadow-tertiary/20">
                      <span className="material-symbols-outlined text-3xl">memory</span>
                    </div>
                    <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-container-high text-tertiary font-label-sm text-label-sm font-bold mb-space-xs">
                      02
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-space-xs">
                      AI Generates Your Plan
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      High-throughput ML algorithms simulate millions of routing combinations, peak crowd flows, and transit corridors instantly.
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="flex flex-col items-center text-center p-space-lg backdrop-blur-xl bg-surface-container-lowest/60 rounded-2xl shadow-[0_12px_28px_-6px_rgba(70,72,212,0.06)] hover:-translate-y-1 transition-all border border-surface-container-lowest">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-secondary to-secondary-container text-on-secondary flex items-center justify-center mb-space-md shadow-lg shadow-secondary/20">
                      <span className="material-symbols-outlined text-3xl">offline_pin</span>
                    </div>
                    <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-container-high text-secondary font-label-sm text-label-sm font-bold mb-space-xs">
                      03
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-space-xs">
                      Save & Explore Freely
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Synchronize live turn-by-turn guidance to your devices with full offline vector maps, currency converters, and local crisis contacts.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ——— SECTION: LIVE INTERACTIVE PREVIEW / PROMPT BAR ——— */}
            <section className="py-space-lg max-w-5xl mx-auto w-full px-margin-mobile md:px-margin-tablet">
              <div className="backdrop-blur-2xl bg-surface-container-lowest/70 p-space-md md:p-space-lg rounded-2xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.08)] flex flex-col gap-space-md border border-surface-container-lowest">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md font-semibold text-on-surface flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
                    Test Live Groq-Accelerated Prompt
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Latency: 140ms
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-space-sm">
                  <div className="relative w-full">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                      search
                    </span>
                    <input
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-surface-container-high/40 text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest transition-all border border-transparent focus:border-primary/40"
                      placeholder="Ask anything: 'Find quiet wine bars in Lisbon for solo digital nomads'"
                      type="text"
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={handleSynthesize}
                    disabled={isSynthesizing}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container shadow-md transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-75"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-sm">bolt</span>
                    <span>{isSynthesizing ? "Synthesizing..." : "Synthesize"}</span>
                  </button>
                </div>

                {/* Result card snippet */}
                <div className="mt-space-xs p-space-md rounded-xl bg-surface-container-low/70 flex items-start gap-space-md border border-surface-container-highest/40">
                  <span className="material-symbols-outlined text-primary mt-0.5">auto_awesome</span>
                  <div className="flex-1">
                    <p className="font-label-md text-label-md font-semibold text-on-surface">
                      AI Synthesis Preview
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 leading-relaxed">
                      {activePreview}
                    </p>
                  </div>
                  <Link
                    href={`/planner?prompt=${encodeURIComponent(customPrompt)}`}
                    className="px-3 py-1.5 rounded-lg bg-surface-container-highest hover:bg-primary hover:text-white text-primary font-label-sm text-label-sm font-semibold transition-all shrink-0"
                  >
                    Plan Itinerary →
                  </Link>
                </div>
              </div>
            </section>

            {/* ——— SECTION: BOTTOM CTA BANNER ——— */}
            <section className="py-space-xl max-w-7xl mx-auto w-full px-margin-mobile md:px-margin-tablet mb-12">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#12102c] via-[#1a1847] to-[#0c1833] p-space-lg md:p-16 text-white shadow-2xl">
                {/* Ambient Glowing Orbs */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/40 blur-[90px]" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-secondary/30 blur-[90px]" />
                <div className="relative z-10 max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md font-label-sm text-label-sm text-indigo-200 mb-space-md">
                    <span className="material-symbols-outlined text-xs">arrow_back_ios_new</span>
                    Limitless Exploration
                  </div>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-white mb-space-sm">
                    Ready for your next extraordinary adventure?
                  </h2>
                  <p className="font-body-lg text-body-lg text-slate-300 mb-space-xl max-w-2xl">
                    Join over 50,000 travelers exploring smarter, unearthing deeper local truths, and maximizing journeys with Groq-accelerated intelligence.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md">
                    <Link
                      href="/planner"
                      className="px-8 py-4 rounded-xl bg-surface-container-lowest text-on-surface font-label-lg text-label-lg font-bold hover:bg-surface-container-low hover:scale-105 shadow-xl transition-all flex items-center gap-2"
                    >
                      <span>Start Planning Free</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                    <span className="font-body-sm text-body-sm text-slate-400">
                      No credit card required • Instant activation
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* ========================================================= */}
      {/* ETHEREAL GLASS FOOTER                                     */}
      {/* ========================================================= */}
      <footer className="w-full mt-auto pt-space-xl pb-space-lg px-margin-mobile md:px-margin-tablet lg:px-margin-desktop">
        <div className="max-w-[1440px] mx-auto backdrop-blur-xl bg-surface-container-lowest/40 border border-surface-container-lowest/60 rounded-xl p-space-lg md:p-space-xl shadow-[0_16px_36px_-8px_rgba(70,72,212,0.04)]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg pb-space-lg border-b border-surface-container-highest/60">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-sm">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-xs">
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
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="/destinations"
              >
                Explore
              </Link>
              <Link
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="/planner"
              >
                Plan Trip
              </Link>
              <Link
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="/budget"
              >
                Budget
              </Link>
              <Link
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href="/nearby"
              >
                Nearby Map
              </Link>
            </nav>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-md">
            <div className="flex items-center gap-space-md">
              <a
                className="w-8 h-8 rounded-full bg-surface-container-lowest/70 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all shadow-sm"
                href="#"
              >
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
              <a
                className="w-8 h-8 rounded-full bg-surface-container-lowest/70 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all shadow-sm"
                href="#"
              >
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a
                className="w-8 h-8 rounded-full bg-surface-container-lowest/70 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all shadow-sm"
                href="#"
              >
                <span className="material-symbols-outlined text-sm">forum</span>
              </a>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              © 2026 AI-Driven Smart Travel Guide (FYP). All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
