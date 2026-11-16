import { NextResponse } from "next/server";

interface PlaceResult {
  id: string;
  name: string;
  category: "restaurants" | "atms" | "hospitals" | "transport" | "hotels" | "fuel";
  lat: number;
  lon: number;
  address: string;
  distance: string;
  distanceNum: number;
}

// Haversine formula to compute distance in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

// Fallback places for offline/rate-limit scenarios
function getFallbackPlaces(city: string, centerLat: number, centerLon: number): PlaceResult[] {
  return [
    {
      id: "fb-1",
      name: `${city} Central Dining`,
      category: "restaurants",
      lat: centerLat + 0.003,
      lon: centerLon + 0.004,
      address: `Main Boulevard, Downtown ${city}`,
      distance: "0.5 km",
      distanceNum: 0.5,
    },
    {
      id: "fb-2",
      name: `HBL / Global ATM`,
      category: "atms",
      lat: centerLat - 0.002,
      lon: centerLon + 0.003,
      address: `Commercial Market, ${city}`,
      distance: "0.3 km",
      distanceNum: 0.3,
    },
    {
      id: "fb-3",
      name: `${city} General Hospital`,
      category: "hospitals",
      lat: centerLat + 0.007,
      lon: centerLon - 0.005,
      address: `Hospital Road, Health Zone, ${city}`,
      distance: "0.9 km",
      distanceNum: 0.9,
    },
    {
      id: "fb-4",
      name: `${city} Central Transit Station`,
      category: "transport",
      lat: centerLat - 0.005,
      lon: centerLon - 0.003,
      address: `Station Plaza, ${city}`,
      distance: "0.6 km",
      distanceNum: 0.6,
    },
    {
      id: "fb-5",
      name: `Grand Palace Hotel`,
      category: "hotels",
      lat: centerLat + 0.004,
      lon: centerLon + 0.006,
      address: `Executive Suites, ${city}`,
      distance: "0.8 km",
      distanceNum: 0.8,
    },
  ];
}

const CATEGORY_MAP: Record<string, { osmQuery: string; category: PlaceResult["category"] }> = {
  restaurants: { osmQuery: "restaurant", category: "restaurants" },
  atms: { osmQuery: "atm", category: "atms" },
  hospitals: { osmQuery: "hospital", category: "hospitals" },
  transport: { osmQuery: "bus station", category: "transport" },
  hotels: { osmQuery: "hotel", category: "hotels" },
  fuel: { osmQuery: "fuel", category: "fuel" },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city")?.trim() || "Karachi";
  const categoryParam = searchParams.get("category") || "all";
  const reqLat = searchParams.get("lat");
  const reqLon = searchParams.get("lon");

  try {
    let centerLat = reqLat ? parseFloat(reqLat) : 0;
    let centerLon = reqLon ? parseFloat(reqLon) : 0;
    let resolvedCityName = city;

    // 1. Geocode city if lat/lon not explicitly provided
    if (!reqLat || !reqLon) {
      try {
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`,
          { next: { revalidate: 86400 } }
        );
        const geoData = await geoRes.json();
        const loc = geoData.results?.[0];
        if (loc) {
          centerLat = loc.latitude;
          centerLon = loc.longitude;
          resolvedCityName = loc.name;
        }
      } catch (e) {
        console.warn("Geocoding fetch error:", e);
      }
    }

    // Default to Karachi if geocoding failed completely
    if (!centerLat || !centerLon) {
      centerLat = 24.8608;
      centerLon = 67.0104;
    }

    // 2. Determine which categories to query
    const targetCategories =
      categoryParam === "all" || !CATEGORY_MAP[categoryParam]
        ? Object.keys(CATEGORY_MAP).slice(0, 4) // restaurants, atms, hospitals, transport
        : [categoryParam];

    const allPlaces: PlaceResult[] = [];

    // 3. Query OpenStreetMap Nominatim for each category
    await Promise.all(
      targetCategories.map(async (catKey) => {
        const conf = CATEGORY_MAP[catKey];
        if (!conf) return;

        try {
          const searchUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            conf.osmQuery
          )}+near+${encodeURIComponent(resolvedCityName)}&limit=6`;

          const res = await fetch(searchUrl, {
            headers: {
              "User-Agent": "AI-Smart-Travel-Guide/1.0 (Hamdard-FYP)",
              "Accept-Language": "en",
            },
            next: { revalidate: 3600 },
          });

          if (!res.ok) return;

          const data = await res.json();
          if (Array.isArray(data)) {
            data.forEach((item: any, idx: number) => {
              const lat = parseFloat(item.lat);
              const lon = parseFloat(item.lon);
              const dist = calculateDistance(centerLat, centerLon, lat, lon);

              // Clean name: take the first part of the display name
              const parts = (item.display_name || "").split(",");
              let placeName = parts[0]?.trim();
              if (!placeName || placeName.length < 2 || placeName.toLowerCase() === conf.osmQuery) {
                placeName = `${parts[1]?.trim() || conf.category} ${conf.osmQuery.toUpperCase()}`;
              }

              const address = parts.slice(1, 4).join(", ").trim() || `${resolvedCityName}`;

              allPlaces.push({
                id: `${conf.category}-${item.place_id || idx}-${Date.now()}`,
                name: placeName,
                category: conf.category,
                lat,
                lon,
                address,
                distance: `${dist} km`,
                distanceNum: dist,
              });
            });
          }
        } catch (err) {
          console.warn(`Failed to fetch ${catKey}:`, err);
        }
      })
    );

    // 4. If no places found (e.g. rate limit, offline), use curated fallback
    const finalPlaces =
      allPlaces.length > 0
        ? allPlaces.sort((a, b) => a.distanceNum - b.distanceNum)
        : getFallbackPlaces(resolvedCityName, centerLat, centerLon);

    return NextResponse.json({
      success: true,
      city: resolvedCityName,
      center: { lat: centerLat, lon: centerLon },
      total: finalPlaces.length,
      places: finalPlaces,
    });
  } catch (error: any) {
    console.error("Nearby API error:", error);
    const fallbackLat = 24.8608;
    const fallbackLon = 67.0104;
    return NextResponse.json({
      success: true,
      city,
      center: { lat: fallbackLat, lon: fallbackLon },
      total: 5,
      places: getFallbackPlaces(city, fallbackLat, fallbackLon),
    });
  }
}
