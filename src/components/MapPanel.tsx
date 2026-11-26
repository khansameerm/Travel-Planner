"use client";

import { useEffect, useRef, useState } from "react";
import { Itinerary } from "../types/trip";

interface Props {
  itinerary: Itinerary;
  activeDay?: number;
  onDayChange?: (day: number) => void;
  selectedSpotIndex?: number | null;
  onSelectSpot?: (index: number) => void;
}

function getFormattedDayDate(startDateStr: string | undefined, dayIdx: number) {
  if (!startDateStr) return null;
  const [y, m, d] = startDateStr.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + dayIdx);
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

const MapPanel = ({
  itinerary,
  activeDay: controlledActiveDay,
  onDayChange,
  selectedSpotIndex,
  onSelectSpot,
}: Props) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const layerGroupRef = useRef<any>(null);
  const isMountedRef = useRef<boolean>(true);
  const LRef = useRef<any>(null);
  const markersMapRef = useRef<Map<number, any>>(new Map());

  const [internalActiveDay, setInternalActiveDay] = useState(0);
  const activeDay = controlledActiveDay !== undefined ? controlledActiveDay : internalActiveDay;
  const setActiveDay = (d: number) => {
    if (onDayChange) onDayChange(d);
    setInternalActiveDay(d);
  };

  const daysList = Array.isArray(itinerary.days) ? itinerary.days : [];
  const day = daysList[activeDay] || daysList[0];

  const locations = day
    ? [
        { ...day.morning, label: "Morning", slotIndex: 0 },
        { ...day.afternoon, label: "Afternoon", slotIndex: 1 },
        { ...day.evening, label: "Evening", slotIndex: 2 },
      ]
    : [];

  const createMarkerIcon = (L: any, slotIndex: number, isSelected: boolean) => {
    const colors = ["#6366f1", "#f59e0b", "#10b981"];
    const baseColor = colors[slotIndex % colors.length];

    return L.divIcon({
      html: `
        <div style="
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          ${
            isSelected
              ? `<div style="
                  position: absolute;
                  width: 44px;
                  height: 44px;
                  border-radius: 50%;
                  background: ${baseColor}33;
                  animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
                "></div>`
              : ""
          }
          <div style="
            background: ${baseColor};
            width: ${isSelected ? "34px" : "26px"}; 
            height: ${isSelected ? "34px" : "26px"};
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: ${isSelected ? "3px solid #ffffff" : "2px solid #ffffff"};
            box-shadow: ${
              isSelected
                ? `0 0 0 4px ${baseColor}66, 0 8px 16px rgba(0,0,0,0.35)`
                : "0 2px 6px rgba(0,0,0,0.3)"
            };
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          "></div>
        </div>
      `,
      iconSize: isSelected ? [34, 34] : [26, 26],
      iconAnchor: isSelected ? [17, 34] : [13, 26],
      className: "",
    });
  };

  // 1. Initialize Map instance once on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    isMountedRef.current = true;

    const setupMap = async () => {
      const L = (await import("leaflet")).default;
      LRef.current = L;

      // Fix default Leaflet asset URLs
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      if (!mapContainerRef.current || !isMountedRef.current) return;

      // If map already exists, do not recreate
      if (!mapInstanceRef.current) {
        const initialLat = locations[0]?.lat || -8.4095;
        const initialLng = locations[0]?.lng || 115.1889;

        const map = L.map(mapContainerRef.current, {
          zoomAnimation: false, // Prevents '_leaflet_pos' animation race on unmount/re-renders
        }).setView([initialLat, initialLng], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
        }).addTo(map);

        const markersLayer = L.layerGroup().addTo(map);

        mapInstanceRef.current = map;
        layerGroupRef.current = markersLayer;

        setTimeout(() => {
          if (isMountedRef.current && mapInstanceRef.current) {
            try {
              mapInstanceRef.current.invalidateSize();
            } catch {
              // ignore
            }
          }
        }, 100);
      }

      // Update markers for the current day
      renderMarkers(L);
    };

    setupMap();

    return () => {
      isMountedRef.current = false;
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.stop();
          mapInstanceRef.current.remove();
        } catch {
          // suppress cleanup errors
        }
        mapInstanceRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, []); // Run ONCE on mount

  // 2. Helper to safely render markers without recreating the map
  const renderMarkers = (L: any) => {
    if (!mapInstanceRef.current || !layerGroupRef.current) return;

    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;

    // Clear previous day's markers safely
    layerGroup.clearLayers();
    markersMapRef.current.clear();

    const validLocations = locations.filter(
      (l) =>
        typeof l.lat === "number" &&
        typeof l.lng === "number" &&
        !isNaN(l.lat) &&
        !isNaN(l.lng)
    );

    if (validLocations.length === 0) return;

    const colors = ["#6366f1", "#f59e0b", "#10b981"];

    validLocations.forEach((loc) => {
      const isSelected = selectedSpotIndex === loc.slotIndex;
      const baseColor = colors[loc.slotIndex % colors.length];
      const icon = createMarkerIcon(L, loc.slotIndex, isSelected);

      const marker = L.marker([loc.lat, loc.lng], { icon }).bindPopup(`
        <div style="font-family: inherit; font-size: 13px; min-width: 170px; padding: 2px;">
          <div style="font-weight: 700; color: ${baseColor}; text-transform: uppercase; font-size: 10px; letter-spacing: 0.05em; margin-bottom: 2px;">
            ${loc.label} Waypoint
          </div>
          <div style="font-weight: 700; color: #1e293b; font-size: 13px; line-height: 1.3; margin-bottom: 4px;">
            ${loc.activity || "Destination"}
          </div>
          <div style="color: #6366f1; font-size: 12px; display: flex; align-items: center; gap: 4px; font-weight: 500;">
            <span>📍</span>
            <span>${loc.location}</span>
          </div>
        </div>
      `);

      marker.on("click", () => {
        onSelectSpot?.(loc.slotIndex);
      });

      marker.addTo(layerGroup);
      markersMapRef.current.set(loc.slotIndex, marker);
    });

    try {
      if (validLocations.length > 1) {
        const bounds = L.latLngBounds(validLocations.map((l) => [l.lat, l.lng]));
        map.fitBounds(bounds, { padding: [45, 45], maxZoom: 15, animate: false });
      } else {
        map.setView([validLocations[0].lat, validLocations[0].lng], 14, { animate: false });
      }
    } catch {
      // ignore animation boundary edge cases
    }
  };

  // 3. Update markers whenever activeDay or itinerary changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (mapInstanceRef.current && layerGroupRef.current) {
      import("leaflet").then((leafletModule) => {
        if (isMountedRef.current) {
          LRef.current = leafletModule.default;
          renderMarkers(leafletModule.default);
        }
      });
    }
  }, [activeDay, itinerary]);

  // 4. Highlight & pan to marker when selectedSpotIndex changes
  useEffect(() => {
    if (typeof window === "undefined" || !mapInstanceRef.current) return;
    const L = LRef.current;
    if (!L) return;

    locations.forEach((loc) => {
      const marker = markersMapRef.current.get(loc.slotIndex);
      if (!marker) return;

      const isSelected = selectedSpotIndex === loc.slotIndex;
      const updatedIcon = createMarkerIcon(L, loc.slotIndex, isSelected);
      marker.setIcon(updatedIcon);

      if (isSelected) {
        marker.setZIndexOffset(1000);
        marker.openPopup();
        try {
          mapInstanceRef.current.panTo([loc.lat, loc.lng], {
            animate: true,
            duration: 0.6,
          });
        } catch {
          // ignore
        }
      } else {
        marker.setZIndexOffset(0);
      }
    });

    if (selectedSpotIndex === null || selectedSpotIndex === undefined) {
      try {
        mapInstanceRef.current.closePopup();
      } catch {
        // ignore
      }
    }
  }, [selectedSpotIndex]);

  return (
    <div className="rounded-3xl bg-surface-container-lowest/70 backdrop-blur-xl border border-surface-container-lowest/90 p-6 md:p-7 flex flex-col gap-4 min-h-[560px] shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-surface-container-high/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-tertiary flex items-center justify-center text-white text-xs font-bold shadow-sm">
            🗺️
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">
              Interactive Route Map
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Day {activeDay + 1} Waypoints & Geolocation
              {itinerary.startDate && (
                <span className="text-primary font-semibold">
                  {" "}• {getFormattedDayDate(itinerary.startDate, activeDay)}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Selected Spot Status Pill */}
        {selectedSpotIndex !== null && selectedSpotIndex !== undefined && (
          <button
            type="button"
            onClick={() => onSelectSpot?.(-1)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed/60 text-primary text-xs font-semibold hover:bg-primary-fixed transition-colors cursor-pointer"
          >
            <span>Active: {locations[selectedSpotIndex]?.label}</span>
            <span className="material-symbols-outlined text-[14px]">close</span>
          </button>
        )}
      </div>

      {/* Day tabs */}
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
                {getFormattedDayDate(itinerary.startDate, idx)}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Color legend */}
      <div className="flex items-center gap-4 text-xs font-medium text-on-surface-variant px-1">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block shadow-xs" />
          Morning
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block shadow-xs" />
          Afternoon
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block shadow-xs" />
          Evening
        </span>
        <span className="ml-auto text-[11px] text-on-surface-variant/70 italic hidden sm:inline">
          Click pin or card to select
        </span>
      </div>

      {/* Leaflet map container */}
      <div
        ref={mapContainerRef}
        className="flex-1 rounded-2xl overflow-hidden min-h-[330px] border border-surface-container-high/60 shadow-inner"
        style={{ zIndex: 0 }}
      />

      {/* Location list */}
      <div className="flex flex-col gap-2 pt-1 border-t border-surface-container-high/60">
        <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
          Day {activeDay + 1} Stops
        </span>
        {locations.map((loc, idx) => {
          const badgeColors = [
            "text-indigo-600 bg-indigo-50 border-indigo-200",
            "text-amber-600 bg-amber-50 border-amber-200",
            "text-emerald-600 bg-emerald-50 border-emerald-200",
          ];
          const isSelected = selectedSpotIndex === loc.slotIndex;
          return (
            <div
              key={idx}
              onClick={() => onSelectSpot?.(loc.slotIndex)}
              className={`flex items-center gap-2.5 text-xs p-2.5 rounded-xl transition-all cursor-pointer ${
                isSelected
                  ? "bg-primary-fixed/30 font-semibold text-primary border border-primary/40 shadow-xs scale-[1.01]"
                  : "bg-surface-container-lowest/80 text-on-surface hover:bg-surface-container-low border border-transparent"
              }`}
            >
              <span
                className={`px-2 py-0.5 rounded-md font-bold text-[11px] border shrink-0 ${
                  badgeColors[idx % badgeColors.length]
                }`}
              >
                {loc.label}
              </span>
              <span className="truncate flex-1 font-medium">
                {loc.activity || loc.location}
              </span>
              {isSelected ? (
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                  Active
                </span>
              ) : (
                <span className="text-[11px] text-on-surface-variant/70 shrink-0 truncate max-w-[140px]">
                  📍 {loc.location}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MapPanel;
