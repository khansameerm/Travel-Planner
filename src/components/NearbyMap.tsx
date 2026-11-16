"use client";

import { useEffect, useRef } from "react";

export interface PlaceItem {
  id: string;
  name: string;
  category: "restaurants" | "atms" | "hospitals" | "transport" | "hotels" | "fuel";
  lat: number;
  lon: number;
  address: string;
  distance: string;
  distanceNum: number;
}

interface NearbyMapProps {
  center: { lat: number; lon: number };
  places: PlaceItem[];
  selectedPlace: PlaceItem | null;
  onSelectPlace: (place: PlaceItem) => void;
  city: string;
}

const CATEGORY_COLORS: Record<string, { bg: string; icon: string; label: string }> = {
  restaurants: { bg: "#f97316", icon: "🍽️", label: "Restaurant" },
  atms: { bg: "#3b82f6", icon: "🏧", label: "ATM" },
  hospitals: { bg: "#ef4444", icon: "🏥", label: "Hospital" },
  transport: { bg: "#10b981", icon: "🚌", label: "Transport" },
  hotels: { bg: "#8b5cf6", icon: "🏨", label: "Hotel" },
  fuel: { bg: "#eab308", icon: "⛽", label: "Fuel" },
};

export default function NearbyMap({
  center,
  places,
  selectedPlace,
  onSelectPlace,
  city,
}: NearbyMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const leafletModuleRef = useRef<any>(null);
  const centerLayerRef = useRef<any>(null);
  const placesLayerRef = useRef<any>(null);
  const markersRef = useRef<Record<string, any>>({});

  // 1. Initialize Map Instance Once on Mount
  useEffect(() => {
    if (typeof window === "undefined" || !mapContainerRef.current) return;

    let isDisposed = false;

    const initMap = async () => {
      const L = (await import("leaflet")).default;
      leafletModuleRef.current = L;

      if (isDisposed || !mapContainerRef.current) return;

      // Ensure container doesn't have stale Leaflet ID
      if ((mapContainerRef.current as any)._leaflet_id) {
        delete (mapContainerRef.current as any)._leaflet_id;
      }

      // Fix default icons if not set
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapContainerRef.current, {
        center: [center.lat, center.lon],
        zoom: 14,
        zoomControl: false,
        fadeAnimation: false, // Prevents transitionEnd race conditions
        zoomAnimation: true,
      });

      L.control.zoom({ position: "bottomright" }).addTo(map);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      // Dedicated layers for center and POI markers
      const centerLayer = L.layerGroup().addTo(map);
      const placesLayer = L.layerGroup().addTo(map);

      centerLayerRef.current = centerLayer;
      placesLayerRef.current = placesLayer;
      mapInstanceRef.current = map;

      // Initial marker render
      renderMarkers(L, map, centerLayer, placesLayer);
    };

    initMap();

    return () => {
      isDisposed = true;
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.stop();
          mapInstanceRef.current.remove();
        } catch (e) {
          console.warn("Leaflet map cleanup ignored:", e);
        }
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // 2. Helper to render markers on existing map
  const renderMarkers = (
    L: any,
    map: any,
    centerLayer: any,
    placesLayer: any
  ) => {
    if (!L || !map || !centerLayer || !placesLayer) return;

    centerLayer.clearLayers();
    placesLayer.clearLayers();
    markersRef.current = {};

    // Center marker
    const centerIcon = L.divIcon({
      html: `
        <div style="position:relative; width:36px; height:36px; display:flex; align-items:center; justify-content:center;">
          <div style="position:absolute; width:36px; height:36px; border-radius:50%; background:rgba(99,102,241,0.25); animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></div>
          <div style="width:20px; height:20px; border-radius:50%; background:#6366f1; border:3px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.3); display:flex; align-items:center; justify-content:center; color:white; font-size:9px;">★</div>
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      className: "center-point-marker",
    });

    L.marker([center.lat, center.lon], { icon: centerIcon })
      .addTo(centerLayer)
      .bindPopup(`
        <div style="font-family:system-ui, sans-serif; padding:4px;">
          <span style="font-size:11px; font-weight:600; color:#6366f1; text-transform:uppercase; letter-spacing:0.5px;">Center Point</span>
          <div style="font-size:14px; font-weight:600; color:#1e293b; margin-top:2px;">📍 ${city}</div>
        </div>
      `);

    const boundsCoords: [number, number][] = [[center.lat, center.lon]];
    const newMarkers: Record<string, any> = {};

    places.forEach((place) => {
      if (!place.lat || !place.lon) return;

      boundsCoords.push([place.lat, place.lon]);
      const conf = CATEGORY_COLORS[place.category] || {
        bg: "#64748b",
        icon: "📍",
        label: place.category,
      };

      const markerHtml = `
        <div style="
          background:${conf.bg};
          width:30px;
          height:30px;
          border-radius:50% 50% 50% 0;
          transform:rotate(-45deg);
          border:2px solid white;
          box-shadow:0 3px 8px rgba(0,0,0,0.25);
          display:flex;
          align-items:center;
          justify-content:center;
          cursor:pointer;
        ">
          <span style="transform:rotate(45deg); font-size:13px; line-height:1;">${conf.icon}</span>
        </div>
      `;

      const icon = L.divIcon({
        html: markerHtml,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -28],
        className: "",
      });

      const popupContent = `
        <div style="font-family:system-ui, sans-serif; min-width:180px; padding:2px;">
          <div style="display:inline-block; font-size:10px; font-weight:600; color:${conf.bg}; background:${conf.bg}15; padding:2px 8px; border-radius:10px; margin-bottom:4px;">
            ${conf.icon} ${conf.label}
          </div>
          <div style="font-size:13px; font-weight:600; color:#0f172a; line-height:1.3; margin-bottom:4px;">
            ${place.name}
          </div>
          <div style="font-size:11px; color:#64748b; line-height:1.4; margin-bottom:6px;">
            ${place.address}
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; border-top:1px solid #f1f5f9; padding-top:6px; font-size:11px;">
            <span style="font-weight:600; color:#6366f1;">📍 ${place.distance} away</span>
            <a href="https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lon}" target="_blank" rel="noopener noreferrer" style="color:#0284c7; text-decoration:none; font-weight:500;">
              Directions ↗
            </a>
          </div>
        </div>
      `;

      const marker = L.marker([place.lat, place.lon], { icon })
        .addTo(placesLayer)
        .bindPopup(popupContent);

      marker.on("click", () => {
        onSelectPlace(place);
      });

      newMarkers[place.id] = marker;
    });

    markersRef.current = newMarkers;

    if (boundsCoords.length > 1) {
      try {
        const bounds = L.latLngBounds(boundsCoords);
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15, animate: false });
      } catch (err) {
        map.setView([center.lat, center.lon], 14, { animate: false });
      }
    } else {
      map.setView([center.lat, center.lon], 14, { animate: false });
    }
  };

  // 3. Update Markers when places, center, or city changes (without recreating map instance!)
  useEffect(() => {
    if (!mapInstanceRef.current || !leafletModuleRef.current) return;
    renderMarkers(
      leafletModuleRef.current,
      mapInstanceRef.current,
      centerLayerRef.current,
      placesLayerRef.current
    );
  }, [center.lat, center.lon, places, city]);

  // 4. Handle Zoom / Pan to Selected Place
  useEffect(() => {
    if (!selectedPlace || !mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    try {
      map.stop();
      map.panTo([selectedPlace.lat, selectedPlace.lon], {
        animate: true,
        duration: 0.5,
      });

      const marker = markersRef.current[selectedPlace.id];
      if (marker) {
        setTimeout(() => {
          marker.openPopup();
        }, 300);
      }
    } catch (e) {
      console.warn("FlyTo error suppressed:", e);
    }
  }, [selectedPlace]);

  return (
    <div className="relative w-full h-[520px] rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm">
      <div ref={mapContainerRef} className="w-full h-full" style={{ zIndex: 1 }} />

      {/* Floating map legend */}
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md border border-gray-200/80 rounded-xl px-3 py-2 shadow-sm flex flex-wrap gap-2 text-[11px] font-medium z-10">
        <span className="flex items-center gap-1 text-gray-700">
          <span className="w-2 h-2 rounded-full bg-[#6366f1]" /> Center
        </span>
        <span className="flex items-center gap-1 text-orange-600">
          <span className="w-2 h-2 rounded-full bg-[#f97316]" /> Dining
        </span>
        <span className="flex items-center gap-1 text-blue-600">
          <span className="w-2 h-2 rounded-full bg-[#3b82f6]" /> ATMs
        </span>
        <span className="flex items-center gap-1 text-red-600">
          <span className="w-2 h-2 rounded-full bg-[#ef4444]" /> Medical
        </span>
        <span className="flex items-center gap-1 text-emerald-600">
          <span className="w-2 h-2 rounded-full bg-[#10b981]" /> Transit
        </span>
      </div>
    </div>
  );
}
