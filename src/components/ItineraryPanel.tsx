"use client";

import { useEffect, useState } from "react";
import { Day, Itinerary, TimeSlot } from "../types/trip";
import { usePDF } from "../hooks/usePDF";
import { WeatherDay } from "../hooks/useWeather";

const TIME_SLOTS = [
  { key: "morning", label: "Morning", icon: "🌤", defaultTime: "09:00 AM" },
  { key: "afternoon", label: "Afternoon", icon: "🏛", defaultTime: "02:00 PM" },
  { key: "evening", label: "Evening", icon: "🌙", defaultTime: "07:30 PM" },
] as const;

interface Props {
  itinerary: Itinerary;
  interests: string[];
  onSave?: () => void;
  saved?: boolean;
  canSave?: boolean;
  weatherDays?: WeatherDay[];
}

function SpotCard({
  slotKey,
  label,
  icon,
  defaultTime,
  slot,
  city,
}: {
  slotKey: "morning" | "afternoon" | "evening";
  label: string;
  icon: string;
  defaultTime: string;
  slot: TimeSlot;
  city: string;
}) {
  const [imgUrl, setImgUrl] = useState<string | null>(slot.image || null);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (slot.image) {
      setImgUrl(slot.image);
      return;
    }

    let isMounted = true;
    const fetchPhoto = async () => {
      try {
        const query = `${slot.location || ""} ${slot.activity || ""} ${city}`.trim();
        const res = await fetch(
          `/api/spot-photo?query=${encodeURIComponent(query)}&slot=${slotKey}`
        );
        const data = await res.json();
        if (isMounted && data.url) {
          setImgUrl(data.url);
        }
      } catch {
        // Fallback handled gracefully
      }
    };

    fetchPhoto();
    return () => {
      isMounted = false;
    };
  }, [slot.location, slot.activity, slot.image, city, slotKey]);

  return (
    <div className="group rounded-2xl bg-surface-container-lowest/80 backdrop-blur-md border border-surface-container-lowest/90 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      {/* Visual Thumbnail */}
      <div className="relative w-full sm:w-44 h-32 rounded-xl overflow-hidden bg-surface-container shrink-0 shadow-inner">
        {imgUrl ? (
          <img
            src={imgUrl}
            alt={slot.location || slot.activity}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgUrl(
                "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80"
              );
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-tr from-primary-fixed to-secondary-fixed animate-pulse" />
        )}

        {/* Time slot badge over image */}
        <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-xs font-semibold text-on-surface shadow-sm flex items-center gap-1.5">
          <span>{icon}</span>
          <span>{label}</span>
        </span>
      </div>

      {/* Info Details */}
      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold text-tertiary uppercase tracking-wider">
            {defaultTime}
          </span>
          {slot.est_cost_usd !== undefined && (
            <span className="px-2 py-0.5 rounded-full bg-secondary-fixed/50 text-on-secondary-fixed text-[11px] font-semibold ml-auto">
              Est. ${slot.est_cost_usd} USD
            </span>
          )}
        </div>

        <h4 className="font-title-md text-title-md font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
          {slot.activity}
        </h4>

        <p className="text-xs font-semibold text-primary flex items-center gap-1 mt-1">
          <span className="material-symbols-outlined text-[16px]">
            location_on
          </span>
          <span className="truncate">{slot.location}</span>
        </p>
      </div>
    </div>
  );
}

const ItineraryPanel = ({
  itinerary,
  interests,
  onSave,
  saved,
  canSave,
  weatherDays,
}: Props) => {
  const [activeDay, setActiveDay] = useState(0);
  const daysList = Array.isArray(itinerary.days) ? itinerary.days : [];
  const day: Day | undefined = daysList[activeDay] || daysList[0];
  const { downloadPDF } = usePDF();

  if (!day) {
    return null;
  }

  return (
    <div className="rounded-3xl bg-surface-container-lowest/70 backdrop-blur-xl border border-surface-container-lowest/90 p-6 md:p-7 flex flex-col gap-5 min-h-[560px] shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-surface-container-high/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-xs font-bold shadow-sm">
            ✈
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">
              {itinerary.city}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {daysList.length}-Day Personalized AI Itinerary
            </p>
          </div>
        </div>

        {/* Interests Pills */}
        <div className="flex flex-wrap gap-1.5">
          {interests.map((i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant text-[11px] font-semibold"
            >
              {i}
            </span>
          ))}
        </div>
      </div>

      {/* Day Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {daysList.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveDay(idx)}
            className={`px-4 py-2 rounded-xl font-label-md text-label-md transition-all shrink-0 cursor-pointer ${
              activeDay === idx
                ? "bg-gradient-to-r from-primary to-tertiary text-on-primary font-bold shadow-md shadow-primary/25 scale-102"
                : "bg-surface-container-low hover:bg-surface-container text-on-surface-variant"
            }`}
          >
            Day {idx + 1}
          </button>
        ))}
      </div>

      {/* Current Day Subheader */}
      <div className="flex items-center justify-between">
        <h3 className="font-title-lg text-title-lg font-bold text-on-surface flex items-center gap-2">
          <span>Day {day.day} Waypoints</span>
          <span className="text-xs font-normal text-on-surface-variant">
            • 3 Curated Spots
          </span>
        </h3>
        {weatherDays && weatherDays[activeDay] && (
          <span className="px-3 py-1 rounded-full bg-surface-container-low text-xs font-medium text-on-surface flex items-center gap-1.5">
            <span>🌡</span>
            <span>
              {weatherDays[activeDay].maxTemp}°C /{" "}
              {weatherDays[activeDay].minTemp}°C
            </span>
          </span>
        )}
      </div>

      {/* Visual Time Slot Cards with High-Res Photos */}
      <div className="flex flex-col gap-3.5 flex-1">
        {TIME_SLOTS.map(({ key, label, icon, defaultTime }) => {
          const slot = day[key];
          if (!slot) return null;
          return (
            <SpotCard
              key={key}
              slotKey={key}
              label={label}
              icon={icon}
              defaultTime={defaultTime}
              slot={slot}
              city={itinerary.city}
            />
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-surface-container-high/60">
        <button
          type="button"
          onClick={onSave}
          disabled={saved || !canSave}
          className={`flex items-center gap-2 rounded-xl px-5 py-2.5 font-label-md text-label-md transition-all active:scale-95 cursor-pointer ${
            saved
              ? "bg-emerald-50 text-emerald-600 border border-emerald-200 font-semibold"
              : canSave
              ? "bg-gradient-to-r from-primary to-secondary text-on-primary hover:shadow-md hover:shadow-primary/25 font-semibold"
              : "bg-surface-container text-outline cursor-not-allowed"
          }`}
        >
          <span className="material-symbols-outlined text-base">
            {saved ? "check" : "bookmark"}
          </span>
          <span>
            {saved ? "Itinerary Saved!" : canSave ? "Save Trip" : "Sign in to save"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => downloadPDF(itinerary, interests, weatherDays)}
          className="flex items-center gap-2 bg-surface-container-lowest hover:bg-surface-container border border-surface-container-highest text-on-surface rounded-xl px-5 py-2.5 font-label-md text-label-md transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <span className="material-symbols-outlined text-base text-primary">
            picture_as_pdf
          </span>
          <span>Download PDF</span>
        </button>
      </div>
    </div>
  );
};

export default ItineraryPanel;
