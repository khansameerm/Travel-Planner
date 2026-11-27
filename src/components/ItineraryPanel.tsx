"use client";

import { useEffect, useState } from "react";
import { Day, Itinerary, TimeSlot } from "../types/trip";
import { usePDF } from "../hooks/usePDF";
import { WeatherDay } from "../hooks/useWeather";
import {
  convertCurrency,
  formatCurrencyAmount,
  getLocalCurrencyForCity,
} from "../lib/currency";

const TIME_SLOTS = [
  { key: "morning", label: "Morning", icon: "🌤", defaultTime: "09:00 AM", index: 0 },
  { key: "afternoon", label: "Afternoon", icon: "🏛", defaultTime: "02:00 PM", index: 1 },
  { key: "evening", label: "Evening", icon: "🌙", defaultTime: "07:30 PM", index: 2 },
] as const;

interface Props {
  itinerary: Itinerary;
  interests: string[];
  onSave?: () => void;
  saved?: boolean;
  canSave?: boolean;
  weatherDays?: WeatherDay[];
  activeDay?: number;
  onDayChange?: (day: number) => void;
  selectedSpotIndex?: number | null;
  onSelectSpot?: (index: number) => void;
  activeCurrency?: string;
  onCurrencyChange?: (currency: string) => void;
}

function SpotCard({
  slotKey,
  label,
  icon,
  defaultTime,
  slot,
  city,
  isSelected,
  onClick,
  activeCurrency = "USD",
}: {
  slotKey: "morning" | "afternoon" | "evening";
  label: string;
  icon: string;
  defaultTime: string;
  slot: TimeSlot;
  city: string;
  isSelected?: boolean;
  onClick?: () => void;
  activeCurrency?: string;
}) {
  const [imgUrl, setImgUrl] = useState<string | null>(slot.image || null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const localCurrency = getLocalCurrencyForCity(city);
  const convertedCost =
    slot.est_cost_usd !== undefined
      ? convertCurrency(slot.est_cost_usd, "USD", activeCurrency)
      : null;
  const localCost =
    slot.est_cost_usd !== undefined
      ? convertCurrency(slot.est_cost_usd, "USD", localCurrency.code)
      : null;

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
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={`group rounded-2xl p-4 transition-all duration-300 flex flex-col sm:flex-row gap-4 items-start sm:items-center cursor-pointer select-none ${
        isSelected
          ? "bg-primary-fixed/30 border-2 border-primary shadow-lg shadow-primary/15 -translate-y-1 scale-[1.01] ring-2 ring-primary/30"
          : "bg-surface-container-lowest/80 backdrop-blur-md border border-surface-container-lowest/90 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-primary/40"
      }`}
    >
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

        {/* Selected badge overlay on thumbnail */}
        {isSelected && (
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-primary text-white text-[10px] font-bold shadow-md flex items-center gap-1">
            <span className="material-symbols-outlined text-[13px]">location_on</span>
            Pinned
          </span>
        )}
      </div>

      {/* Info Details */}
      <div className="flex flex-col gap-1.5 flex-1 min-w-0 w-full">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold text-tertiary uppercase tracking-wider">
            {defaultTime}
          </span>
          {isSelected && (
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
              Viewing on Map
            </span>
          )}
          {slot.est_cost_usd !== undefined && convertedCost !== null && (
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed/50 text-on-secondary-fixed text-[11px] font-semibold ml-auto flex items-center gap-1 shadow-2xs">
              <span>Est. {formatCurrencyAmount(convertedCost, activeCurrency)}</span>
              {activeCurrency !== localCurrency.code &&
                localCurrency.code !== "USD" &&
                localCost !== null && (
                  <span className="text-[10px] opacity-75 font-normal">
                    ({formatCurrencyAmount(localCost, localCurrency.code)})
                  </span>
                )}
            </span>
          )}
        </div>

        <h4
          className={`font-title-md text-title-md font-bold transition-colors leading-snug ${
            isSelected
              ? "text-primary font-extrabold"
              : "text-on-surface group-hover:text-primary"
          }`}
        >
          {slot.activity}
        </h4>

        <p className="text-xs font-semibold text-primary flex items-center gap-1 mt-1">
          <span
            className={`material-symbols-outlined text-[16px] ${
              isSelected ? "animate-bounce" : ""
            }`}
          >
            location_on
          </span>
          <span className="truncate">{slot.location}</span>
        </p>

        {/* Click prompt helper */}
        <span className="text-[11px] text-on-surface-variant/70 italic flex items-center gap-1 mt-0.5">
          <span className="material-symbols-outlined text-[12px]">touch_app</span>
          {isSelected ? "Waypoint highlighted on map" : "Click to view waypoint on map"}
        </span>
      </div>
    </div>
  );
}

function getFormattedDayDate(startDateStr: string | undefined, dayIdx: number, format: "short" | "long" = "short") {
  if (!startDateStr) return null;
  const [y, m, d] = startDateStr.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + dayIdx);
  if (format === "short") {
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }
  return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

const ItineraryPanel = ({
  itinerary,
  interests,
  onSave,
  saved,
  canSave,
  weatherDays,
  activeDay: controlledActiveDay,
  onDayChange,
  selectedSpotIndex,
  onSelectSpot,
  activeCurrency = "USD",
  onCurrencyChange,
}: Props) => {
  const [internalActiveDay, setInternalActiveDay] = useState(0);
  const activeDay = controlledActiveDay !== undefined ? controlledActiveDay : internalActiveDay;
  const setActiveDay = (d: number) => {
    if (onDayChange) onDayChange(d);
    setInternalActiveDay(d);
  };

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
              {itinerary.startDate && itinerary.endDate && (
                <span className="text-primary font-medium">
                  {" "}• {itinerary.startDate} → {itinerary.endDate}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Interests & Converted Budget Badges */}
        <div className="flex flex-wrap items-center gap-1.5">
          {itinerary.estimated_budget_usd && (
            <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold shadow-2xs">
              Budget: ~{formatCurrencyAmount(convertCurrency(itinerary.estimated_budget_usd, "USD", activeCurrency), activeCurrency)}
            </span>
          )}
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
            className={`px-3.5 py-1.5 rounded-xl transition-all shrink-0 cursor-pointer flex flex-col items-center ${
              activeDay === idx
                ? "bg-gradient-to-r from-primary to-tertiary text-on-primary font-bold shadow-md shadow-primary/25 scale-102"
                : "bg-surface-container-low hover:bg-surface-container text-on-surface-variant"
            }`}
          >
            <span className="font-label-md text-label-md font-bold">Day {idx + 1}</span>
            {itinerary.startDate && (
              <span
                className={`text-[10px] ${
                  activeDay === idx ? "text-primary-fixed" : "opacity-75"
                }`}
              >
                {getFormattedDayDate(itinerary.startDate, idx, "short")}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Current Day Subheader */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-title-lg text-title-lg font-bold text-on-surface flex items-center gap-2">
            <span>Day {day.day} Waypoints</span>
            <span className="text-xs font-normal text-on-surface-variant">
              • 3 Curated Spots
            </span>
          </h3>
          {itinerary.startDate && (
            <p className="text-xs font-semibold text-primary flex items-center gap-1.5 mt-0.5">
              <span className="material-symbols-outlined text-[15px]">calendar_today</span>
              <span>{getFormattedDayDate(itinerary.startDate, activeDay, "long")}</span>
            </p>
          )}
        </div>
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
        {TIME_SLOTS.map(({ key, label, icon, defaultTime, index }) => {
          const slot = day[key];
          if (!slot) return null;
          return (
            <SpotCard
              key={`${activeDay}-${key}`}
              slotKey={key}
              label={label}
              icon={icon}
              defaultTime={defaultTime}
              slot={slot}
              city={itinerary.city}
              isSelected={selectedSpotIndex === index}
              onClick={() => onSelectSpot?.(index)}
              activeCurrency={activeCurrency}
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
          onClick={() => downloadPDF(itinerary, interests, weatherDays, activeCurrency)}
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
