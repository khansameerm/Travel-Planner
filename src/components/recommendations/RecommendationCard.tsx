"use client";

import Link from "next/link";
import { Destination } from "./types";

interface RecommendationCardProps {
  destination: Destination;
}

export default function RecommendationCard({ destination }: RecommendationCardProps) {
  const {
    city,
    country,
    region,
    matchScore,
    desc,
    image,
    tags,
    travelers,
    climate,
    spendVector,
  } = destination;

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl bg-surface-container-lowest/80 backdrop-blur-xl p-4 sm:p-5 shadow-[0_12px_28px_-8px_rgba(70,72,212,0.06)] hover:shadow-[0_20px_40px_-6px_rgba(70,72,212,0.16)] hover:-translate-y-1 transition-all duration-300 border border-surface-container-lowest/90">
      <div>
        {/* Imagery preview with overlaid chip */}
        <div className="relative w-full h-48 sm:h-52 rounded-xl overflow-hidden mb-3.5 bg-surface-container shadow-inner">
          <img
            src={image}
            alt={`${city}, ${country}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

          {/* Match Score Badge */}
          <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-md shadow-sm flex items-center gap-1 border border-white/60">
            <span
              className="material-symbols-outlined text-[15px] text-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-label-sm text-[11px] sm:text-xs font-bold text-on-surface">
              {matchScore}% MATCH
            </span>
          </div>

          {/* City & Country Label */}
          <div className="absolute bottom-2.5 left-3 text-white">
            <h3 className="font-title-lg text-lg sm:text-xl font-bold tracking-tight text-white drop-shadow-sm">
              {city}, {country}
            </h3>
            <p className="font-label-sm text-xs text-white/90 drop-shadow-sm flex items-center gap-0.5 mt-0.5">
              <span className="material-symbols-outlined text-xs">location_on</span>{" "}
              {region}
            </p>
          </div>
        </div>

        {/* Affinity Match Progress Meter */}
        <div className="w-full mb-2.5">
          <div className="flex justify-between items-center mb-1">
            <span className="font-label-sm text-[11px] sm:text-xs text-on-surface-variant font-medium">
              Neural Affinity Vector
            </span>
            <span className="font-label-sm text-xs text-primary font-bold">
              {matchScore}%
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-tertiary transition-all duration-700"
              style={{ width: `${matchScore}%` }}
            />
          </div>
        </div>

        {/* Description */}
        <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant mb-3 line-clamp-2 leading-relaxed">
          {desc}
        </p>

        {/* Trait Pills */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full bg-surface-container-high/70 font-label-sm text-[11px] text-on-surface-variant font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Parametric Metadata Grid */}
        <div className="grid grid-cols-3 gap-1.5 p-2.5 rounded-xl bg-surface-container-low/70 mb-4 text-[11px]">
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">
              Travelers
            </span>
            <span className="font-semibold text-on-surface truncate">
              {travelers}
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">
              Climate
            </span>
            <span className="font-semibold text-on-surface truncate">
              {climate}
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">
              Budget
            </span>
            <span className="font-semibold text-primary truncate">
              {spendVector}
            </span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <Link
        href={`/planner?city=${encodeURIComponent(city)}`}
        className="w-full py-2.5 px-4 rounded-xl bg-surface-container-highest hover:bg-gradient-to-r hover:from-primary hover:to-tertiary hover:text-on-primary text-on-surface font-label-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs hover:shadow-md active:scale-98"
      >
        <span>Plan a Trip to {city}</span>
        <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </Link>
    </article>
  );
}
