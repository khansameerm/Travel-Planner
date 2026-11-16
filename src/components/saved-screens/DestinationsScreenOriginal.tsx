"use client";

import { useState } from "react";
import Navbar from "../Navbar";
import Link from "next/link";

const REGIONS = ["All", "Asia", "Europe", "Middle East", "Americas", "Oceania", "Africa"];
const BUDGETS = ["All", "Budget", "Mid-range", "Premium", "Luxury"];
const TYPES = ["All", "Beach", "City", "Nature", "Culture", "Adventure", "Wellness"];

const destinations = [
  {
    city: "Bali",
    country: "Indonesia",
    emoji: "🌴",
    region: "Asia",
    type: "Beach",
    budget: "Budget",
    desc: "Tropical paradise with temples, rice fields, and surf.",
    highlights: ["Tanah Lot Temple", "Ubud Rice Terraces", "Seminyak Beach"],
    bestSeason: "Apr – Oct",
    avgCost: "$40–70/day",
  },
  {
    city: "Tokyo",
    country: "Japan",
    emoji: "🏯",
    region: "Asia",
    type: "City",
    budget: "Mid-range",
    desc: "Ultramodern city blending futurism with ancient tradition.",
    highlights: ["Shibuya Crossing", "Senso-ji Temple", "Mount Fuji Day Trip"],
    bestSeason: "Mar – May",
    avgCost: "$80–130/day",
  },
  {
    city: "Paris",
    country: "France",
    emoji: "🗼",
    region: "Europe",
    type: "Culture",
    budget: "Premium",
    desc: "City of Light — art, fashion, cuisine, and romance.",
    highlights: ["Eiffel Tower", "Louvre Museum", "Montmartre"],
    bestSeason: "Jun – Aug",
    avgCost: "$120–180/day",
  },
  {
    city: "Cappadocia",
    country: "Turkey",
    emoji: "🎈",
    region: "Middle East",
    type: "Adventure",
    budget: "Budget",
    desc: "Surreal cave landscapes and famous hot air balloon rides.",
    highlights: ["Hot Air Balloon", "Göreme Open Air Museum", "Underground Cities"],
    bestSeason: "Apr – Jun",
    avgCost: "$50–80/day",
  },
  {
    city: "New York",
    country: "USA",
    emoji: "🗽",
    region: "Americas",
    type: "City",
    budget: "Premium",
    desc: "The city that never sleeps — world-class in every category.",
    highlights: ["Central Park", "Times Square", "Brooklyn Bridge"],
    bestSeason: "Sep – Nov",
    avgCost: "$150–250/day",
  },
  {
    city: "Santorini",
    country: "Greece",
    emoji: "🏝",
    region: "Europe",
    type: "Beach",
    budget: "Luxury",
    desc: "Iconic white-domed architecture over the Aegean Sea.",
    highlights: ["Oia Sunset", "Caldera View", "Black Sand Beach"],
    bestSeason: "May – Sep",
    avgCost: "$200–350/day",
  },
  {
    city: "Queenstown",
    country: "New Zealand",
    emoji: "🏔",
    region: "Oceania",
    type: "Adventure",
    budget: "Mid-range",
    desc: "Adventure capital of the world — bungee, skiing, fjords.",
    highlights: ["Bungee Jumping", "Milford Sound", "Remarkables Ski"],
    bestSeason: "Dec – Feb",
    avgCost: "$100–160/day",
  },
  {
    city: "Medellín",
    country: "Colombia",
    emoji: "🌸",
    region: "Americas",
    type: "City",
    budget: "Budget",
    desc: "South America's most transformed city — vibrant and innovative.",
    highlights: ["El Poblado", "Cable Cars", "Flower Festival"],
    bestSeason: "Dec – Feb",
    avgCost: "$35–60/day",
  },
  {
    city: "Dubai",
    country: "UAE",
    emoji: "🌆",
    region: "Middle East",
    type: "City",
    budget: "Luxury",
    desc: "Futuristic skyline, luxury experiences, and desert adventures.",
    highlights: ["Burj Khalifa", "Palm Jumeirah", "Desert Safari"],
    bestSeason: "Nov – Mar",
    avgCost: "$200–400/day",
  },
  {
    city: "Kyoto",
    country: "Japan",
    emoji: "⛩",
    region: "Asia",
    type: "Culture",
    budget: "Mid-range",
    desc: "Ancient temples, geisha districts, and bamboo forests.",
    highlights: ["Fushimi Inari", "Arashiyama Bamboo", "Kinkaku-ji"],
    bestSeason: "Mar – May",
    avgCost: "$70–120/day",
  },
  {
    city: "Marrakech",
    country: "Morocco",
    emoji: "🕌",
    region: "Africa",
    type: "Culture",
    budget: "Budget",
    desc: "Labyrinthine medinas, colorful souks, and spice-laden air.",
    highlights: ["Jemaa el-Fna", "Majorelle Garden", "Atlas Mountains"],
    bestSeason: "Mar – May",
    avgCost: "$40–70/day",
  },
  {
    city: "Maldives",
    country: "Maldives",
    emoji: "🐠",
    region: "Asia",
    type: "Wellness",
    budget: "Luxury",
    desc: "Overwater bungalows, crystal lagoons, and pristine coral reefs.",
    highlights: ["Overwater Villas", "Snorkeling & Diving", "Sunset Cruises"],
    bestSeason: "Nov – Apr",
    avgCost: "$300–600/day",
  },
];

export default function DestinationsScreenOriginal() {
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState("All");
  const [type, setType] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = destinations.filter((d) => {
    return (
      (region === "All" || d.region === region) &&
      (budget === "All" || d.budget === budget) &&
      (type === "All" || d.type === type) &&
      (search === "" ||
        d.city.toLowerCase().includes(search.toLowerCase()) ||
        d.country.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <main className="min-h-screen bg-[#ecedf8]">
      <Navbar />

      <section className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1">
            🌍 Explore Destinations
          </h1>
          <p className="text-sm text-gray-500">
            Browse our curated collection of travel destinations worldwide. Click any to plan a trip.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-8 flex flex-col gap-4">
          {/* Search */}
          <input
            type="text"
            placeholder="🔍 Search destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-indigo-300 focus:ring-2 focus:ring-indigo-50 outline-none"
          />

          {/* Region filter */}
          <div>
            <div className="text-xs text-gray-500 font-medium mb-2">Region</div>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`px-3 py-1 text-xs rounded-xl transition font-medium ${
                    region === r
                      ? "bg-indigo-500 text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Budget filter */}
            <div>
              <div className="text-xs text-gray-500 font-medium mb-2">Budget</div>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`px-3 py-1 text-xs rounded-xl transition font-medium ${
                      budget === b
                        ? "bg-indigo-500 text-white"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Type filter */}
            <div>
              <div className="text-xs text-gray-500 font-medium mb-2">Type</div>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`px-3 py-1 text-xs rounded-xl transition font-medium ${
                      type === t
                        ? "bg-indigo-500 text-white"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {filtered.length} destination{filtered.length !== 1 ? "s" : ""} found
          </p>
          <button
            onClick={() => { setRegion("All"); setBudget("All"); setType("All"); setSearch(""); }}
            className="text-xs text-indigo-500 hover:underline"
          >
            Clear filters
          </button>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((dest) => (
              <div
                key={dest.city}
                className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 hover:border-indigo-100 hover:shadow-sm transition group"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100 flex items-center justify-center text-2xl">
                      {dest.emoji}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800 text-sm">
                        {dest.city}
                      </h3>
                      <p className="text-xs text-gray-400">{dest.country}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="bg-gray-50 border border-gray-100 text-gray-500 rounded-full px-2 py-0.5 text-xs">
                      {dest.type}
                    </span>
                    <span className="bg-indigo-50 text-indigo-500 border border-indigo-100 rounded-full px-2 py-0.5 text-xs">
                      {dest.budget}
                    </span>
                  </div>
                </div>

                {/* Desc */}
                <p className="text-xs text-gray-500 leading-relaxed">
                  {dest.desc}
                </p>

                {/* Highlights */}
                <div className="flex flex-col gap-1">
                  {dest.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="text-indigo-400">📍</span> {h}
                    </div>
                  ))}
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-50 pt-2">
                  <span>🗓 Best: {dest.bestSeason}</span>
                  <span>💰 {dest.avgCost}</span>
                </div>

                {/* CTA */}
                <Link
                  href={`/planner?city=${dest.city}`}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl py-2 text-xs font-medium transition text-center"
                >
                  Plan Trip to {dest.city} →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-base font-medium text-gray-700 mb-1">
              No destinations match your filters
            </h3>
            <p className="text-sm text-gray-400">
              Try adjusting your filters or clearing them.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
