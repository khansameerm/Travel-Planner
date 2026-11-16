"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "../Navbar";
import { PlaceItem } from "../NearbyMap";

// Dynamic import with SSR disabled to prevent Leaflet window reference errors
const NearbyMap = dynamic(() => import("../NearbyMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[520px] rounded-2xl bg-white border border-gray-100 flex flex-col items-center justify-center gap-3">
      <div className="w-9 h-9 rounded-full border-3 border-indigo-500 border-t-transparent animate-spin" />
      <span className="text-xs font-medium text-gray-500">Loading Interactive Map...</span>
    </div>
  ),
});

const CATEGORIES = [
  { key: "all", label: "All Services", icon: "🌐" },
  { key: "restaurants", label: "Restaurants", icon: "🍽️", badge: "bg-orange-50 text-orange-600 border-orange-100" },
  { key: "atms", label: "ATMs & Banks", icon: "🏧", badge: "bg-blue-50 text-blue-600 border-blue-100" },
  { key: "hospitals", label: "Hospitals & Pharmacies", icon: "🏥", badge: "bg-red-50 text-red-600 border-red-100" },
  { key: "transport", label: "Transit & Bus", icon: "🚌", badge: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  { key: "hotels", label: "Hotels", icon: "🏨", badge: "bg-purple-50 text-purple-600 border-purple-100" },
  { key: "fuel", label: "Gas Stations", icon: "⛽", badge: "bg-yellow-50 text-yellow-700 border-yellow-100" },
];

const POPULAR_CITIES = ["Karachi", "Lahore", "Islamabad", "Dubai", "Istanbul", "Tokyo", "Paris"];

export default function NearbyScreenOriginal() {
  const [cityInput, setCityInput] = useState("Karachi");
  const [activeCity, setActiveCity] = useState("Karachi");
  const [activeCategory, setActiveCategory] = useState("all");
  const [center, setCenter] = useState({ lat: 24.8608, lon: 67.0104 });
  const [places, setPlaces] = useState<PlaceItem[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<PlaceItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");
  const [geoLoading, setGeoLoading] = useState(false);

  // Fetch nearby places from API
  const fetchPlaces = async (targetCity: string, category: string, customLat?: number, customLon?: number) => {
    setLoading(true);
    setSelectedPlace(null);
    try {
      let url = `/api/nearby?city=${encodeURIComponent(targetCity)}&category=${category}`;
      if (customLat && customLon) {
        url += `&lat=${customLat}&lon=${customLon}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      if (data.success && Array.isArray(data.places)) {
        setPlaces(data.places);
        if (data.center?.lat && data.center?.lon) {
          setCenter({ lat: data.center.lat, lon: data.center.lon });
        }
        if (data.city) {
          setActiveCity(data.city);
        }
      }
    } catch (err) {
      console.error("Failed to load nearby places:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaces("Karachi", "all");
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!cityInput.trim()) return;
    setActiveCity(cityInput.trim());
    fetchPlaces(cityInput.trim(), activeCategory);
  };

  const handleCategoryChange = (newCat: string) => {
    setActiveCategory(newCat);
    fetchPlaces(activeCity, newCat, center.lat, center.lon);
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setCityInput("My Current Location");
        setActiveCity("My Current Location");
        fetchPlaces("My Location", activeCategory, lat, lon);
        setGeoLoading(false);
      },
      (err) => {
        console.warn("Geolocation error:", err);
        alert("Could not access your location. Please check browser permissions or search by city name.");
        setGeoLoading(false);
      },
      { timeout: 10000 }
    );
  };

  // Filter places by search input within loaded list
  const filteredPlaces = places.filter((p) => {
    if (!filterQuery.trim()) return true;
    const q = filterQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q);
  });

  return (
    <main className="min-h-screen bg-[#ecedf8]">
      <Navbar />

      <section className="p-4 md:p-6 max-w-7xl mx-auto">
        {/* Header Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📍</span>
              <h1 className="text-2xl font-semibold text-gray-800">
                Interactive Nearby Services Map
              </h1>
            </div>
            <p className="text-xs md:text-sm text-gray-500 mt-1">
              Live OpenStreetMap discovery for dining, banking, medical, and transit near your destination.
            </p>
          </div>

          <button
            onClick={handleCurrentLocation}
            disabled={geoLoading}
            className="flex items-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-xs font-medium px-4 py-2.5 rounded-xl transition shadow-sm"
          >
            {geoLoading ? (
              <span className="w-3.5 h-3.5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>🎯</span>
            )}
            Use My Current Location
          </button>
        </div>

        {/* Search Bar & Quick Cities */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 md:p-5 mb-5 shadow-sm">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-3 text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Enter city (e.g. Karachi, Lahore, Dubai, Paris, Tokyo...)"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition shadow-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                "Search City"
              )}
            </button>
          </form>

          {/* Quick city suggestions */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-gray-50 text-xs">
            <span className="text-gray-400 font-medium mr-1">Trending Cities:</span>
            {POPULAR_CITIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCityInput(c);
                  setActiveCity(c);
                  fetchPlaces(c, activeCategory);
                }}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  activeCity === c
                    ? "bg-indigo-50 text-indigo-600 border-indigo-200 font-semibold"
                    : "bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryChange(cat.key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border transition shrink-0 ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-white text-gray-600 border-gray-200/80 hover:bg-gray-50"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Grid: Interactive Map + Places Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Map Section (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-gray-500 px-1">
              <span className="font-medium text-gray-700">
                🗺 Showing live places in <strong className="text-indigo-600">{activeCity}</strong>
              </span>
              <span>{filteredPlaces.length} locations rendered</span>
            </div>

            <NearbyMap
              center={center}
              places={filteredPlaces}
              selectedPlace={selectedPlace}
              onSelectPlace={(p) => setSelectedPlace(p)}
              city={activeCity}
            />
          </div>

          {/* Places Directory Sidebar (5 cols) */}
          <div className="lg:col-span-5 flex flex-col h-[550px]">
            {/* Header & Quick search */}
            <div className="bg-white rounded-t-2xl border-t border-x border-gray-100 p-4 pb-3 flex flex-col gap-2.5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h2 className="text-sm font-semibold text-gray-800">
                    Services List ({filteredPlaces.length})
                  </h2>
                </div>
                <span className="text-[11px] text-gray-400">Click any card to locate</span>
              </div>

              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter by name or street..."
                className="w-full text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 focus:bg-white focus:border-indigo-400 outline-none"
              />
            </div>

            {/* Scrollable list of cards */}
            <div className="flex-1 overflow-y-auto bg-gray-50/70 border-x border-b border-gray-100 rounded-b-2xl p-3 flex flex-col gap-2.5">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-400 text-xs">
                  <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  <span>Fetching live OpenStreetMap data...</span>
                </div>
              ) : filteredPlaces.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6 text-gray-400">
                  <div className="text-3xl mb-2">🔍</div>
                  <p className="text-xs font-medium text-gray-600">No services match your filter</p>
                  <p className="text-[11px] text-gray-400 mt-1">Try another category or clear the search query.</p>
                </div>
              ) : (
                filteredPlaces.map((place) => {
                  const isSelected = selectedPlace?.id === place.id;
                  const catMeta = CATEGORIES.find((c) => c.key === place.category);

                  return (
                    <div
                      key={place.id}
                      onClick={() => setSelectedPlace(place)}
                      className={`bg-white rounded-xl p-3.5 border transition cursor-pointer text-left ${
                        isSelected
                          ? "border-indigo-500 ring-2 ring-indigo-100 shadow-sm"
                          : "border-gray-200/70 hover:border-indigo-200 hover:shadow-xs"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                            catMeta?.badge || "bg-gray-100 text-gray-600 border-gray-200"
                          }`}
                        >
                          {catMeta?.icon || "📍"} {catMeta?.label || place.category}
                        </span>
                        <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md shrink-0">
                          {place.distance}
                        </span>
                      </div>

                      <h3 className="text-xs font-semibold text-gray-800 line-clamp-1 mb-1">
                        {place.name}
                      </h3>

                      <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed mb-2.5">
                        {place.address}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-[11px]">
                        <span className="text-indigo-500 font-medium hover:underline flex items-center gap-1">
                          📍 Focus on map
                        </span>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lon}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-gray-500 hover:text-indigo-600 font-medium transition flex items-center gap-1"
                        >
                          Get Directions ↗
                        </a>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Bottom Feature Guide Banner */}
        <div className="mt-8 bg-gradient-to-r from-violet-50 via-indigo-50 to-white rounded-2xl border border-indigo-100 p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-indigo-100 flex items-center justify-center text-lg shadow-xs">
              ⚡
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-800">Zero API Key Requirement</h4>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Powered by OpenStreetMap Nominatim and Open-Meteo geocoding — fast, free, and unrestricted.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-indigo-100 flex items-center justify-center text-lg shadow-xs">
              🧭
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-800">Haversine Distance Sorting</h4>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Automatically calculates real geographic distances from the city or your GPS location.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-indigo-100 flex items-center justify-center text-lg shadow-xs">
              🚀
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-800">One-Click Turn-by-Turn</h4>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Click any place to fly to its marker or launch instant Google Maps navigation directly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
