export const runtime = "nodejs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { interests = ["Nature"], budget = "Mid-range", top_k = 9 } = body;

    // 1. Try Python FastAPI ML Recommendation Service first
    try {
      const mlRes = await fetch("http://localhost:8000/recommend/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests,
          budget,
          top_k: Number(top_k),
        }),
        signal: AbortSignal.timeout(2500),
      });

      if (mlRes.ok) {
        const mlData = await mlRes.json();
        return NextResponse.json({ ...mlData, source: "python_fastapi_ml" });
      }
    } catch {
      // Python FastAPI service offline or timed out, continue to Next.js fallback engine
    }

    // 2. High-precision Vector Fallback Engine
    const corpus = [
      {
        city: "Bali",
        country: "Indonesia",
        region: "Southeast Asia",
        matchScore: 96,
        desc: "An ethereal sanctuary weaving verdant jungle terraces, holistic spiritual sanctuaries, and radiant coastal surf breaks.",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuC7uqpPR2s-7JsRaObM4YXKYSr5DbrYGMwH_ElWYj1KEZuOfcxOZaBIK8O-95oyzyfpSuyyzMnFP8TWT5QFp7csNsspgXjLA1nnwT3g8qXXFzorRIFJOmnE9ceGiGK-XXdyduxlFstgA0hYozHq1kOewSLU5xPIEYD3O0YgY_vNX5GBdvrAhxVaE5IK0WKgqIboanVROrLhDRIEKq2DOLKxdxnNLiSUABijG_biQTQ",
        tags: ["Beach", "Nature", "Wellness"],
        budgets: ["Budget", "Mid-range"],
        travelers: "Couples & Solo",
        climate: "Tropical (28°C)",
        spendVector: "Mid-range",
        coordinates: { lat: -8.4095, lng: 115.1889 },
      },
      {
        city: "Cappadocia",
        country: "Turkey",
        region: "Central Anatolia",
        matchScore: 94,
        desc: "Surreal honeycombed geological spires, subterranean sanctuaries, and panoramic dawn balloon flights over sculpted valleys.",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuAvZgvxLL4vQLbqjv8kEWhG8qY2eLo9f55Zxxf9XWaZpmrYIs7tmsSDwJfdfhYovByVz-EnL1hGoafXD3FvFmECIaLCgOMGA3LfR-3_7VyOqw2a-h7elPCqkLtyK1jS4YcwloQD5RkmAXYzqLZsJvBQ6tE0Nyubsytlz7hK-caKpLrbThiiemh0xPxXgBX2uUSZsonI4HmVw_jSknUi2LdrOpgxbgL3wlIMSm2OZRs",
        tags: ["Nature", "History", "Adventure"],
        budgets: ["Budget", "Mid-range"],
        travelers: "Explorers & Couples",
        climate: "Semi-arid (22°C)",
        spendVector: "Budget",
        coordinates: { lat: 38.6431, lng: 34.8289 },
      },
      {
        city: "Kyoto",
        country: "Japan",
        region: "Kansai Region",
        matchScore: 91,
        desc: "Timeless imperial heritage, meditative moss rock gardens, secluded cedar temples, and transcendent tea ceremonies.",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuC3hiVUh79fLdRUZvoSM-JBrCHPQWfuC0zHXpxLW66CIwAXHxVYUD32_Px13fGNu4I0o0IeN-ygn-4aDlOLioWucXWUL6TWIWBXGeIQtu7pFmclfQyCs9QyigBjEKMOWAtImHfF7ody1ZQ8D8SSslWBEEhTiGcZujhVpfDT7JKoGVWmOmyiKnM-gnO6BdBqqht-kWGOsENHZP-RBdMhS1jH5l3uFT6eGpf8zF26TAQ",
        tags: ["Culture", "Nature", "Wellness"],
        budgets: ["Mid-range", "Premium"],
        travelers: "Mindful Wanderers",
        climate: "Temperate (19°C)",
        spendVector: "Mid-range",
        coordinates: { lat: 35.0116, lng: 135.7681 },
      },
      {
        city: "Medellín",
        country: "Colombia",
        region: "Antioquia",
        matchScore: 89,
        desc: "The City of Eternal Spring: visionary hillside cable transit, vibrant artistic enclaves, and spirited nightlife.",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuC76yiwN4fYMyQdXRk5sXRp7JyXr9mnRahU98MPQHdC76L8sbIjEj6BUg--eu9YvbejapOU-HlkRC54uy75_84vV1K_EkZ9AD2MY0uGDnIaE8ri178MRCoGjAkf4umhKDN0EAxbilYjwMT72fFruFqia7Emu1E917w48zuv-ZKclc6JjVFAHFrtfaH2Dt-88DfHQe2-NsgGNUg5g2dD5a4k6zF5_ElKNLwm_QOkjo0",
        tags: ["Nature", "Culture", "Nightlife"],
        budgets: ["Budget", "Mid-range"],
        travelers: "Solo & Social",
        climate: "Springlike (24°C)",
        spendVector: "Budget",
        coordinates: { lat: 6.2442, lng: -75.5812 },
      },
      {
        city: "Tokyo",
        country: "Japan",
        region: "Kanto Region",
        matchScore: 95,
        desc: "Ultramodern neon cityscape meets centuries-old shrines, world-famous gastronomy, and boundless subterranean shopping avenues.",
        image:
          "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
        tags: ["Food", "History", "Shopping", "Nightlife"],
        budgets: ["Mid-range", "Premium", "Luxury"],
        travelers: "Urban Explorers",
        climate: "Temperate (20°C)",
        spendVector: "Premium",
        coordinates: { lat: 35.6762, lng: 139.6503 },
      },
      {
        city: "Paris",
        country: "France",
        region: "Western Europe",
        matchScore: 93,
        desc: "The City of Light: monumental Haussmannian boulevards, Louvre masterworks, legendary bistro terraces, and romantic riverwalks.",
        image:
          "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
        tags: ["Museums", "Food", "History"],
        budgets: ["Premium", "Luxury"],
        travelers: "Romantics & Art Lovers",
        climate: "Oceanic (18°C)",
        spendVector: "Premium",
        coordinates: { lat: 48.8566, lng: 2.3522 },
      },
      {
        city: "Santorini",
        country: "Greece",
        region: "Cyclades Archipelago",
        matchScore: 92,
        desc: "Iconic whitewashed cliffside villas perched over azure Aegean caldera waters, volcanic vineyards, and fiery Aegean sunsets.",
        image:
          "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
        tags: ["Beach", "Wellness", "Food"],
        budgets: ["Premium", "Luxury"],
        travelers: "Couples & Honeymooners",
        climate: "Mediterranean (26°C)",
        spendVector: "Luxury",
        coordinates: { lat: 36.3932, lng: 25.4615 },
      },
      {
        city: "Dubai",
        country: "UAE",
        region: "Arabian Gulf",
        matchScore: 90,
        desc: "Miraculous desert metropolis featuring soaring spires, private yacht marinas, dune safari camps, and luxury retail sanctuaries.",
        image:
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
        tags: ["Shopping", "Nightlife", "Beach"],
        budgets: ["Premium", "Luxury"],
        travelers: "Luxury Seekers",
        climate: "Desert (32°C)",
        spendVector: "Luxury",
        coordinates: { lat: 25.2048, lng: 55.2708 },
      },
      {
        city: "Rome",
        country: "Italy",
        region: "Southern Europe",
        matchScore: 93,
        desc: "Ancient Roman colosseums, cinematic piazzas, candlelit trattorias, and sacred Renaissance masterworks in the Eternal City.",
        image:
          "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
        tags: ["History", "Culture", "Food"],
        budgets: ["Mid-range", "Premium"],
        travelers: "History & Food Lovers",
        climate: "Mediterranean (23°C)",
        spendVector: "Mid-range",
        coordinates: { lat: 41.9028, lng: 12.4964 },
      },
      {
        city: "Barcelona",
        country: "Spain",
        region: "Catalonia",
        matchScore: 92,
        desc: "Gaudí's fantastical Sagrada Família, golden Mediterranean beaches, bustling tapas alleys, and vibrant Gothic Quarter nights.",
        image:
          "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80",
        tags: ["Beach", "Culture", "Nightlife", "Food"],
        budgets: ["Budget", "Mid-range"],
        travelers: "Social Wanderers",
        climate: "Sunny Coastal (25°C)",
        spendVector: "Mid-range",
        coordinates: { lat: 41.3879, lng: 2.1699 },
      },
      {
        city: "Bangkok",
        country: "Thailand",
        region: "Southeast Asia",
        matchScore: 89,
        desc: "Gilded riverside temples, world-renowned street food markets, vibrant tuk-tuk avenues, and dazzling rooftop lounges.",
        image:
          "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80",
        tags: ["Food", "Culture", "Shopping"],
        budgets: ["Budget", "Mid-range"],
        travelers: "Adventurers & Foodies",
        climate: "Tropical (31°C)",
        spendVector: "Budget",
        coordinates: { lat: 13.7563, lng: 100.5018 },
      },
      {
        city: "Zermatt",
        country: "Switzerland",
        region: "Swiss Alps",
        matchScore: 94,
        desc: "Pristine alpine wonderland framed by the iconic Matterhorn, crystal glacial lakes, panoramic cogwheel railways, and fresh mountain air.",
        image:
          "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
        tags: ["Nature", "Adventure", "Wellness"],
        budgets: ["Premium", "Luxury"],
        travelers: "Alpine Explorers",
        climate: "Alpine (14°C)",
        spendVector: "Luxury",
        coordinates: { lat: 45.9765, lng: 7.7491 },
      },
    ];

    const ranked = corpus.map((dest) => {
      const overlap = dest.tags.filter((t) => interests.includes(t)).length;
      let score = dest.matchScore;
      if (budget && dest.budgets.includes(budget)) {
        score = Math.min(98, score + 2);
      }
      if (overlap > 0) {
        score = Math.min(98, score + overlap * 2);
      }
      return { ...dest, matchScore: score };
    }).sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json({
      status: "success",
      source: "nextjs_vector_fallback",
      algorithm: "Content-Based Overlap Model",
      destinations: ranked.slice(0, Number(top_k) || 9),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Recommendation engine failure" },
      { status: 500 }
    );
  }
}
