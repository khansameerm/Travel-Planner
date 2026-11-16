export const runtime = "nodejs";
import { NextResponse } from "next/server";

// In-memory cache to prevent duplicate Unsplash API queries
const photoCache = new Map<string, string>();

const CATEGORY_FALLBACKS: Record<string, string> = {
  temple: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  mountain: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
  beach: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  market: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=600&q=80",
  museum: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=600&q=80",
  food: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
  night: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80",
  cafe: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80",
  park: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
  city: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");
  const slot = searchParams.get("slot") || "morning";

  if (!query) {
    return NextResponse.json({ url: CATEGORY_FALLBACKS.city });
  }

  const cacheKey = query.toLowerCase().trim();
  if (photoCache.has(cacheKey)) {
    return NextResponse.json({ url: photoCache.get(cacheKey) });
  }

  try {
    const accessKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
    if (accessKey) {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          query + " travel landmark"
        )}&per_page=1&orientation=landscape`,
        {
          headers: { Authorization: `Client-ID ${accessKey}` },
          signal: AbortSignal.timeout(3500),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const photoUrl = data.results?.[0]?.urls?.small || data.results?.[0]?.urls?.regular;
        if (photoUrl) {
          photoCache.set(cacheKey, photoUrl);
          return NextResponse.json({ url: photoUrl });
        }
      }
    }
  } catch {
    // Continue to smart keyword matching
  }

  // Keyword match fallback
  const lower = query.toLowerCase();
  let fallback = CATEGORY_FALLBACKS.city;
  if (lower.includes("temple") || lower.includes("shrine") || lower.includes("mosque")) {
    fallback = CATEGORY_FALLBACKS.temple;
  } else if (lower.includes("mountain") || lower.includes("trail") || lower.includes("ridge") || lower.includes("point")) {
    fallback = CATEGORY_FALLBACKS.mountain;
  } else if (lower.includes("beach") || lower.includes("coast") || lower.includes("island") || lower.includes("lake")) {
    fallback = CATEGORY_FALLBACKS.beach;
  } else if (lower.includes("market") || lower.includes("bazaar") || lower.includes("shop")) {
    fallback = CATEGORY_FALLBACKS.market;
  } else if (lower.includes("museum") || lower.includes("fort") || lower.includes("gallery") || lower.includes("castle")) {
    fallback = CATEGORY_FALLBACKS.museum;
  } else if (lower.includes("food") || lower.includes("dining") || lower.includes("dish") || lower.includes("breakfast")) {
    fallback = CATEGORY_FALLBACKS.food;
  } else if (lower.includes("night") || lower.includes("sunset") || lower.includes("bar")) {
    fallback = CATEGORY_FALLBACKS.night;
  } else if (lower.includes("cafe") || lower.includes("coffee") || lower.includes("tea")) {
    fallback = CATEGORY_FALLBACKS.cafe;
  } else if (lower.includes("park") || lower.includes("garden")) {
    fallback = CATEGORY_FALLBACKS.park;
  }

  photoCache.set(cacheKey, fallback);
  return NextResponse.json({ url: fallback });
}
