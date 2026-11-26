"use client";

import { useState } from "react";
import Navbar from "../Navbar";
import BudgetPredictor from "../BudgetPredictor";
import ChatBubble from "../ChatBubble";
import Link from "next/link";

export default function BudgetScreenOriginal() {
  const [chatOpen, setChatOpen] = useState(false);
  const [savedEstimate, setSavedEstimate] = useState(false);

  const handleSaveEstimate = () => {
    setSavedEstimate(true);
    setTimeout(() => setSavedEstimate(false), 2500);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6e6fa] via-surface to-[#e0f7fa] font-body-md text-body-md text-on-surface flex flex-col relative antialiased selection:bg-primary-container selection:text-white">
      {/* Global Constant Navbar */}
      <Navbar />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin-desktop pt-8 pb-16">
        <div className="flex flex-col w-full relative">
          {/* Ambient Atmospheric Blooms */}
          <div className="absolute -top-16 left-1/4 w-96 h-96 bg-primary-fixed/40 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-1/3 -right-20 w-[420px] h-[420px] bg-secondary-fixed/50 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute -bottom-24 left-10 w-[500px] h-[500px] bg-tertiary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* 1. Page Title & Meta Section */}
          <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-xl">
            <div className="flex flex-col gap-space-xs max-w-2xl">
              <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-lowest/80 backdrop-blur-md shadow-sm w-fit mb-1 border border-surface-container-lowest/90">
                <span
                  className="material-symbols-outlined text-primary text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  paid
                </span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
                  Algorithmic Financial Planner
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg font-bold tracking-tight text-on-surface">
                Smart Budget Estimator
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Our ML-trained model predicts your trip cost with a detailed breakdown.
              </p>
            </div>

            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-surface-container-lowest/80 backdrop-blur-md shadow-sm self-start lg:self-end border border-surface-container-lowest/90">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                <strong className="text-on-surface font-semibold">
                  Voyage AI ML Engine v3.4 Active
                </strong>{" "}
                • 98.4% Accuracy Benchmark
              </span>
            </div>
          </section>

          {/* 2. Master Glass Card (Budget Predictor) */}
          <BudgetPredictor />

          {/* 3. Bottom Section: 3 Feature Glass Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-space-lg mb-space-xl">
            {/* Feature 1: ML-Powered Accuracy */}
            <div className="rounded-2xl p-space-lg bg-surface-container-lowest/60 backdrop-blur-md shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col gap-space-sm group border border-surface-container-lowest/80">
              <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">
                  neurology
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                ML-Powered Accuracy
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Trained on over 2.4 million validated itineraries, constantly adjusting for peak seasonality, localized inflation spikes, and municipal hotel taxes.
              </p>
              <div className="mt-auto pt-space-xs flex items-center gap-space-xs text-primary font-label-sm text-label-sm font-semibold">
                <span>Verified with Real-time Booking Data</span>
                <span className="material-symbols-outlined text-sm">
                  verified
                </span>
              </div>
            </div>

            {/* Feature 2: Detailed Breakdown */}
            <div className="rounded-2xl p-space-lg bg-surface-container-lowest/60 backdrop-blur-md shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col gap-space-sm group border border-surface-container-lowest/80">
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">
                  query_stats
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                Detailed Breakdown
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Granular cost attribution across flights, lodging, street dining, transit passes, admission tickets, and unexpected service fees down to the dollar.
              </p>
              <div className="mt-auto pt-space-xs flex items-center gap-space-xs text-tertiary font-label-sm text-label-sm font-semibold">
                <span>Itemized Down to Daily Outlays</span>
                <span className="material-symbols-outlined text-sm">
                  checklist
                </span>
              </div>
            </div>

            {/* Feature 3: Style-Aware */}
            <div className="rounded-2xl p-space-lg bg-surface-container-lowest/60 backdrop-blur-md shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col gap-space-sm group border border-surface-container-lowest/80">
              <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">
                  explore
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                Style-Aware
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Intelligently calibrates spending thresholds to your travel demeanor, seamlessly shifting from backpacker thrifty to curated bespoke luxury.
              </p>
              <div className="mt-auto pt-space-xs flex items-center gap-space-xs text-secondary font-label-sm text-label-sm font-semibold">
                <span>Dynamic Persona Matching</span>
                <span className="material-symbols-outlined text-sm">
                  tune
                </span>
              </div>
            </div>
          </section>

          {/* Visual Context Mini-Gallery: Atmospheric Proof Points */}
          <section className="mb-space-xl p-space-lg rounded-2xl bg-surface-container-lowest/50 backdrop-blur-md shadow-sm flex flex-col md:flex-row items-center justify-between gap-space-md border border-surface-container-lowest/80">
            <div className="flex items-center gap-space-md">
              <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 shadow-sm">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVyE1E0Yw7S-YDUmNHuBWVR_jSdPjq_-1fEkWuOA7pSvzwxKKz8MNy6PUYSN-_66zzBUnGoYE-qUKKReoeItNbvE1NmP2gpZuxYl88OP8d8COfvTtQvBd0mVuCsViAnatmQZE9nMT_dOhsqaxaBcBAigRhhuD5j95pyHnyzxWg_rBiiXVrYW6977vBXiqvCeU_wpiHUJNi42jShFSBf7OJTM7ZBwl7sh-xgAWD6FU"
                  alt="Futuristic travel dashboard hologram interface"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-title-md text-title-md font-bold text-on-surface">
                  Tokyo / Kyoto Autumn Season Benchmark
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Active dataset indexed across 1,840 hotels and JR rail timetables for selected dates.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-space-sm shrink-0">
              <button
                type="button"
                onClick={handleExportPDF}
                className="px-space-md py-space-xs rounded-full bg-surface-container-lowest text-on-surface hover:text-primary font-label-md text-label-md shadow-sm transition-all flex items-center gap-1 active:scale-95"
              >
                <span className="material-symbols-outlined text-base">
                  ios_share
                </span>
                <span>Export PDF</span>
              </button>
              <button
                type="button"
                onClick={handleSaveEstimate}
                className="px-space-md py-space-xs rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:shadow-md transition-all flex items-center gap-1 active:scale-95"
              >
                <span className="material-symbols-outlined text-base">
                  {savedEstimate ? "check" : "bookmark_add"}
                </span>
                <span>{savedEstimate ? "Estimate Saved!" : "Save Estimate"}</span>
              </button>
            </div>
          </section>

          {/* 4. Floating AI Concierge Element */}
          <div className="fixed bottom-6 right-6 z-40 flex items-center gap-space-xs">
            <button
              type="button"
              onClick={() => setChatOpen(!chatOpen)}
              className="group flex items-center gap-space-sm pl-space-md pr-space-sm py-space-sm rounded-full bg-surface-container-lowest/80 backdrop-blur-xl border border-white/60 shadow-xl shadow-primary/20 hover:shadow-primary/35 hover:scale-105 transition-all text-on-surface cursor-pointer"
            >
              <span className="font-label-md text-label-md font-bold tracking-tight text-on-surface hidden sm:inline">
                Ask AI Concierge
              </span>
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-tertiary text-on-primary shadow-sm">
                <span className="material-symbols-outlined text-xl">
                  smart_toy
                </span>
                <span className="absolute top-0 right-0 w-3 h-3 bg-secondary rounded-full ring-2 ring-surface-container-lowest animate-pulse" />
              </div>
            </button>
          </div>

          <ChatBubble city="Tokyo, Japan" />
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
