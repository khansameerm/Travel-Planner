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
    <article className="group relative flex flex-col justify-between rounded-2xl bg-surface-container-lowest/70 backdrop-blur-xl p-space-md shadow-[0_16px_32px_-10px_rgba(70,72,212,0.06)] hover:shadow-[0_20px_40px_-6px_rgba(70,72,212,0.18)] hover:-translate-y-1 transition-all duration-300 border border-surface-container-lowest/80">
      <div>
        {/* Imagery preview with overlaid chip */}
        <div className="relative w-full h-56 rounded-xl overflow-hidden mb-space-md bg-surface-container">
          <img
            src={image}
            alt={`${city}, ${country}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/70 via-transparent to-transparent pointer-events-none" />

          {/* Match Score Badge */}
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-sm flex items-center gap-1.5">
            <span
              className="material-symbols-outlined text-sm text-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-label-sm text-label-sm font-bold text-on-surface">
              {matchScore}% MATCH
            </span>
          </div>

          {/* City & Country Label */}
          <div className="absolute bottom-3 left-3 text-on-primary">
            <h3 className="font-headline-sm text-headline-sm font-bold tracking-tight text-white drop-shadow-sm">
              {city}, {country}
            </h3>
            <p className="font-label-sm text-label-sm text-white/90 drop-shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">location_on</span>{" "}
              {region}
            </p>
          </div>
        </div>

        {/* Affinity Match Progress Meter */}
        <div className="w-full mb-space-sm">
          <div className="flex justify-between items-center mb-1">
            <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
              Neural Affinity Vector
            </span>
            <span className="font-label-sm text-label-sm text-primary font-bold">
              {matchScore}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-tertiary transition-all duration-700"
              style={{ width: `${matchScore}%` }}
            />
          </div>
        </div>

        {/* Description */}
        <p className="font-body-md text-body-md text-on-surface-variant mb-space-md line-clamp-2">
          {desc}
        </p>

        {/* Trait Pills */}
        <div className="flex flex-wrap gap-1.5 mb-space-md">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full bg-surface-container-high font-label-sm text-label-sm text-on-surface-variant"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Parametric Metadata Grid */}
        <div className="grid grid-cols-3 gap-2 p-space-sm rounded-xl bg-surface-container-low mb-space-md">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Travelers
            </span>
            <span className="font-label-md text-label-md font-semibold text-on-surface truncate">
              {travelers}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Climate
            </span>
            <span className="font-label-md text-label-md font-semibold text-on-surface truncate">
              {climate}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Spend Vector
            </span>
            <span className="font-label-md text-label-md font-semibold text-primary truncate">
              {spendVector}
            </span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <Link
        href={`/planner?city=${encodeURIComponent(city)}`}
        className="w-full py-2.5 px-4 rounded-full bg-surface-container-highest hover:bg-gradient-to-r hover:from-primary hover:to-tertiary hover:text-on-primary text-on-surface font-label-lg text-label-lg font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-98"
      >
        <span>Plan a Trip to {city}</span>
        <span className="material-symbols-outlined text-base">arrow_forward</span>
      </Link>
    </article>
  );
}
