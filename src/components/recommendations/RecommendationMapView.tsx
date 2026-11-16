"use client";

import Link from "next/link";
import { Destination } from "./types";

interface RecommendationMapViewProps {
  destinations: Destination[];
}

export default function RecommendationMapView({
  destinations,
}: RecommendationMapViewProps) {
  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-sm relative bg-surface-container border border-surface-container-lowest/80 min-h-[420px] flex flex-col justify-between">
      {/* Background satellite / aesthetic map terrain */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBPwASRiImot6GpadaFgTCTLOBcO1LGnSdAJFYLUnOAY1z7SHfc4t5UrEodmNrgCWV9An1ONO5gZNtKwB0tMSm1whkwNwvG9fcYERG6f0UGGCWiOretrFnBCUOoy7ATRZj9RZL-lS6_BS7tPI074WvbEPvjIVguXKulelhnd_ckZaxu2lBLluL6Y818K_dFPSDYXVE4xegsMZbpfqlbTCAZRxLwK9CZMO1jT_zpM9s')",
        }}
      />
      <div className="absolute inset-0 bg-surface-container-lowest/30 backdrop-blur-[2px]" />

      {/* Top Banner Status */}
      <div className="relative z-10 p-4 flex items-center justify-between flex-wrap gap-2">
        <div className="bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 rounded-full shadow-sm flex items-center gap-2.5 border border-white/60">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-label-md text-label-md font-semibold text-on-surface">
            Synchronizing Global Coordinates
          </span>
          <span className="font-label-sm text-xs text-on-surface-variant hidden sm:inline">
            • {destinations.length} pinned high-affinity zones
          </span>
        </div>
      </div>

      {/* Floating Interactive Pinned Cards */}
      <div className="relative z-10 p-4 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-auto">
        {destinations.slice(0, 4).map((d) => (
          <div
            key={d.city}
            className="p-3 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-md border border-white/80 flex flex-col gap-1.5 hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center justify-between">
              <span className="font-title-sm text-title-sm font-bold text-on-surface truncate">
                {d.city}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-tertiary/10 text-tertiary font-label-sm text-xs font-bold">
                {d.matchScore}%
              </span>
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant line-clamp-1">
              {d.region} • {d.spendVector}
            </p>
            <Link
              href={`/planner?city=${encodeURIComponent(d.city)}`}
              className="mt-1 text-xs font-semibold text-primary hover:text-tertiary flex items-center gap-1"
            >
              <span>Explore Destination</span>
              <span className="text-sm">→</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
