export const runtime = "nodejs";
import { NextResponse } from "next/server";

// Curated offline knowledge database for instant offline synthesis
interface CitySpot {
  activity: string;
  location: string;
  lat: number;
  lng: number;
  costPct: number;
}

const OFFLINE_CITY_DATABASE: Record<
  string,
  {
    baseLat: number;
    baseLng: number;
    morningSpots: CitySpot[];
    afternoonSpots: CitySpot[];
    eveningSpots: CitySpot[];
  }
> = {
  murree: {
    baseLat: 33.9062,
    baseLng: 73.3903,
    morningSpots: [
      { activity: "Pindi Point Chairlift & Pine Valley Walk", location: "Pindi Point, Murree", lat: 33.898, lng: 73.385, costPct: 0.15 },
      { activity: "Patriata Cable Car & High Ridge Ride", location: "New Murree, Patriata", lat: 33.856, lng: 73.456, costPct: 0.22 },
      { activity: "Bhurban Golf Course & Mountain Trail", location: "Bhurban Valley", lat: 33.955, lng: 73.451, costPct: 0.18 },
    ],
    afternoonSpots: [
      { activity: "Mall Road Stroll & GPO Heritage Center", location: "The Mall, Murree", lat: 33.907, lng: 73.392, costPct: 0.2 },
      { activity: "Ayubia Pipeline Track Forest Walk", location: "Ayubia National Park", lat: 34.032, lng: 73.402, costPct: 0.15 },
      { activity: "Nathia Gali Miranjani Trailhead Excursion", location: "Nathia Gali", lat: 34.068, lng: 73.384, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Kashmir Point Sunset Vista & Kashmiri Chaye", location: "Kashmir Point, Murree", lat: 33.916, lng: 73.401, costPct: 0.3 },
      { activity: "Traditional Shinwari Karahi at Mall Road", location: "Upper Mall Market", lat: 33.905, lng: 73.389, costPct: 0.35 },
      { activity: "Scenic Night Valley View & Pine Wood Bonfire", location: "Changla Gali Lookout", lat: 33.985, lng: 73.378, costPct: 0.28 },
    ],
  },
  tokyo: {
    baseLat: 35.6762,
    baseLng: 139.6503,
    morningSpots: [
      { activity: "Senso-ji Temple & Nakamise Dori Street", location: "Asakusa, Tokyo", lat: 35.7147, lng: 139.7966, costPct: 0.12 },
      { activity: "Meiji Jingu Shrine & Forest Path Walk", location: "Shibuya, Tokyo", lat: 35.6764, lng: 139.6993, costPct: 0.1 },
      { activity: "Tsukiji Outer Fish Market Breakfast", location: "Tsukiji, Tokyo", lat: 35.6654, lng: 139.7707, costPct: 0.2 },
    ],
    afternoonSpots: [
      { activity: "Akihabara Tech & Anime Culture District", location: "Akihabara, Tokyo", lat: 35.6983, lng: 139.773, costPct: 0.25 },
      { activity: "teamLab Planets Digital Art Immersion", location: "Toyosu, Tokyo", lat: 35.6491, lng: 139.7898, costPct: 0.3 },
      { activity: "Ueno Park Museums & Ameyoko Arcade", location: "Ueno, Tokyo", lat: 35.7141, lng: 139.7741, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Shibuya Crossing & Shibuya Sky Sunset", location: "Shibuya, Tokyo", lat: 35.6595, lng: 139.7005, costPct: 0.32 },
      { activity: "Omoide Yokocho Yakitori Alleys", location: "Shinjuku, Tokyo", lat: 35.6938, lng: 139.6999, costPct: 0.35 },
      { activity: "Roppongi Hills Mori Tower Observatory", location: "Roppongi, Tokyo", lat: 35.6605, lng: 139.7292, costPct: 0.28 },
    ],
  },
  kyoto: {
    baseLat: 35.0116,
    baseLng: 135.7681,
    morningSpots: [
      { activity: "Fushimi Inari 10,000 Torii Gate Walk", location: "Fushimi, Kyoto", lat: 34.9671, lng: 135.7727, costPct: 0.1 },
      { activity: "Arashiyama Bamboo Grove & Monkey Park", location: "Arashiyama, Kyoto", lat: 35.017, lng: 135.671, costPct: 0.15 },
      { activity: "Kinkaku-ji (Golden Pavilion) Zen Gardens", location: "Kita Ward, Kyoto", lat: 35.0394, lng: 135.7292, costPct: 0.14 },
    ],
    afternoonSpots: [
      { activity: "Kiyomizu-dera Wooden Stage & Highlands", location: "Higashiyama, Kyoto", lat: 34.9949, lng: 135.785, costPct: 0.2 },
      { activity: "Nishiki Market 400-Year Food Stalls", location: "Nakagyo, Kyoto", lat: 35.005, lng: 135.7649, costPct: 0.25 },
      { activity: "Philosopher's Path Canal Stroll & Temples", location: "Sakyo, Kyoto", lat: 35.0272, lng: 135.795, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Gion District Lantern Walk & Geisha Alleys", location: "Gion, Kyoto", lat: 35.0037, lng: 135.7772, costPct: 0.3 },
      { activity: "Pontocho Alley Kaiseki Riverside Dinner", location: "Kamogawa Riverfront", lat: 35.0058, lng: 135.7712, costPct: 0.4 },
      { activity: "Yasaka Shrine Night Illumination", location: "Higashiyama, Kyoto", lat: 35.0037, lng: 135.7785, costPct: 0.25 },
    ],
  },
  lahore: {
    baseLat: 31.5204,
    baseLng: 74.3587,
    morningSpots: [
      { activity: "Badshahi Mosque & Iqbal Tomb Visit", location: "Walled City, Lahore", lat: 31.588, lng: 74.3106, costPct: 0.1 },
      { activity: "Shalimar Mughal Gardens Morning Walk", location: "Shalimar, Lahore", lat: 31.5867, lng: 74.3822, costPct: 0.12 },
      { activity: "Delhi Gate & Wazir Khan Mosque Heritage Tour", location: "Delhi Gate, Lahore", lat: 31.5828, lng: 74.3228, costPct: 0.15 },
    ],
    afternoonSpots: [
      { activity: "Lahore Fort (Shahi Qila) & Sheesh Mahal", location: "Fort Road, Lahore", lat: 31.5881, lng: 74.3152, costPct: 0.2 },
      { activity: "Anarkali Bazaar & Tollington Market Walk", location: "Mall Road, Lahore", lat: 31.5647, lng: 74.3129, costPct: 0.22 },
      { activity: "Lahore Museum Artifacts & Zamzama Gun", location: "Mall Road, Lahore", lat: 31.5684, lng: 74.3093, costPct: 0.15 },
    ],
    eveningSpots: [
      { activity: "Fort Road Food Street Rooftop Dinner", location: "Fort Road Food Street", lat: 31.5898, lng: 74.3142, costPct: 0.35 },
      { activity: "MM Alam Road Cafes & Gourmet Dining", location: "Gulberg III, Lahore", lat: 31.5135, lng: 74.3546, costPct: 0.38 },
      { activity: "Wagah Border Flag Lowering Ceremony", location: "Wagah Border", lat: 31.6047, lng: 74.5732, costPct: 0.25 },
    ],
  },
  hunza: {
    baseLat: 36.3167,
    baseLng: 74.65,
    morningSpots: [
      { activity: "Baltit Fort 700-Year Heritage Tour", location: "Karimabad, Hunza", lat: 36.3259, lng: 74.6672, costPct: 0.15 },
      { activity: "Attabad Lake Turquoise Boating Voyage", location: "Attabad Lake, Hunza", lat: 36.334, lng: 74.866, costPct: 0.25 },
      { activity: "Altit Fort & Royal Rose Gardens", location: "Altit, Hunza", lat: 36.315, lng: 74.685, costPct: 0.18 },
    ],
    afternoonSpots: [
      { activity: "Passu Cones Viewpoint & Suspension Bridge", location: "Passu, Gojal", lat: 36.467, lng: 74.897, costPct: 0.2 },
      { activity: "Karimabad Bazaar Gemstones & Walnut Cake", location: "Karimabad Bazaar", lat: 36.324, lng: 74.663, costPct: 0.22 },
      { activity: "Hussaini Suspension Bridge Thrill Walk", location: "Hussaini, Gojal", lat: 36.425, lng: 74.887, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Duikar Eagle's Nest Golden Sunset", location: "Duikar, Hunza", lat: 36.342, lng: 74.693, costPct: 0.3 },
      { activity: "Traditional Chapshuro Dinner & Apricot Tea", location: "Karimabad Village", lat: 36.323, lng: 74.662, costPct: 0.35 },
      { activity: "Rakaposhi Viewpoint Cafe Evening Stargazing", location: "Ghizer / Nagar Trail", lat: 36.196, lng: 74.492, costPct: 0.25 },
    ],
  },
  paris: {
    baseLat: 48.8566,
    baseLng: 2.3522,
    morningSpots: [
      { activity: "Louvre Museum & Mona Lisa Wing", location: "1st Arrondissement, Paris", lat: 48.8606, lng: 2.3376, costPct: 0.25 },
      { activity: "Eiffel Tower Champ de Mars Walk", location: "7th Arrondissement, Paris", lat: 48.8584, lng: 2.2945, costPct: 0.22 },
      { activity: "Sainte-Chapelle Stained Glass Windows", location: "Île de la Cité, Paris", lat: 48.8554, lng: 2.345, costPct: 0.18 },
    ],
    afternoonSpots: [
      { activity: "Montmartre & Sacré-Cœur Artist Quarter", location: "18th Arrondissement, Paris", lat: 48.8867, lng: 2.3431, costPct: 0.2 },
      { activity: "Champs-Élysées & Arc de Triomphe", location: "8th Arrondissement, Paris", lat: 48.8738, lng: 2.295, costPct: 0.25 },
      { activity: "Musée d'Orsay Impressionist Masterpieces", location: "7th Arrondissement, Paris", lat: 48.86, lng: 2.3266, costPct: 0.24 },
    ],
    eveningSpots: [
      { activity: "Seine River Twilight Cruise & Illuminations", location: "Pont Neuf, Paris", lat: 48.857, lng: 2.3414, costPct: 0.3 },
      { activity: "Bistro Gourmet French Dinner in Le Marais", location: "Le Marais, Paris", lat: 48.859, lng: 2.361, costPct: 0.4 },
      { activity: "Moulin Rouge & Pigalle Cabaret Evening", location: "Pigalle, Paris", lat: 48.8841, lng: 2.3322, costPct: 0.35 },
    ],
  },
  dubai: {
    baseLat: 25.2048,
    baseLng: 55.2708,
    morningSpots: [
      { activity: "Burj Khalifa At the Top 148th Floor", location: "Downtown Dubai", lat: 25.1972, lng: 55.2744, costPct: 0.3 },
      { activity: "Dubai Miracle Garden Floral Sculptures", location: "Al Barsha, Dubai", lat: 25.0601, lng: 55.2444, costPct: 0.18 },
      { activity: "Al Fahidi Historical Fort & Gold Souk Abra", location: "Old Dubai / Deira", lat: 25.2635, lng: 55.2972, costPct: 0.15 },
    ],
    afternoonSpots: [
      { activity: "The Dubai Mall & Underwater Zoo", location: "Downtown Dubai", lat: 25.1995, lng: 55.2796, costPct: 0.25 },
      { activity: "Museum of the Future Hologram Exhibition", location: "Sheikh Zayed Rd, Dubai", lat: 25.2253, lng: 55.2818, costPct: 0.28 },
      { activity: "Palm Jumeirah & Atlantis Aquaventure", location: "The Palm, Dubai", lat: 25.1304, lng: 55.1171, costPct: 0.35 },
    ],
    eveningSpots: [
      { activity: "Dubai Fountain Spectacle & Lake Ride", location: "Burj Lake, Downtown Dubai", lat: 25.1952, lng: 55.2762, costPct: 0.2 },
      { activity: "Red Dunes Desert Safari & Bedouin BBQ", location: "Lahbab Desert", lat: 24.985, lng: 55.612, costPct: 0.4 },
      { activity: "Dubai Marina Yacht Cruise & Dinner", location: "Dubai Marina Promenade", lat: 25.0805, lng: 55.1403, costPct: 0.38 },
    ],
  },
};

function generateOfflineItinerary(
  city: string,
  days: number,
  interests: string[],
  budget: number | null,
  mlBreakdown: any
) {
  const dCount = Math.max(1, Math.min(Number(days) || 3, 14));
  const totalBudget = budget || mlBreakdown?.grand_total_usd || dCount * 180;
  const dailyBudget = Math.round(totalBudget / dCount);

  // Normalize city key for lookup
  const cleanKey = city.toLowerCase().replace(/[^a-z]/g, "");
  let matchedCityKey = Object.keys(OFFLINE_CITY_DATABASE).find((k) =>
    cleanKey.includes(k)
  );

  const daysList = [];

  if (matchedCityKey && OFFLINE_CITY_DATABASE[matchedCityKey]) {
    const data = OFFLINE_CITY_DATABASE[matchedCityKey];
    for (let i = 1; i <= dCount; i++) {
      const m = data.morningSpots[(i - 1) % data.morningSpots.length];
      const a = data.afternoonSpots[(i - 1) % data.afternoonSpots.length];
      const e = data.eveningSpots[(i - 1) % data.eveningSpots.length];

      daysList.push({
        day: i,
        morning: {
          activity: m.activity,
          location: m.location,
          lat: m.lat,
          lng: m.lng,
          est_cost_usd: Math.round(dailyBudget * m.costPct),
        },
        afternoon: {
          activity: a.activity,
          location: a.location,
          lat: a.lat,
          lng: a.lng,
          est_cost_usd: Math.round(dailyBudget * a.costPct),
        },
        evening: {
          activity: e.activity,
          location: e.location,
          lat: e.lat,
          lng: e.lng,
          est_cost_usd: Math.round(dailyBudget * e.costPct),
        },
      });
    }
  } else {
    // Unlisted city generic fallback
    const genericMorning = [
      "Historic Old Town & Central Landmark Square",
      "Scenic Panoramic Lookout & Valley Vista",
      "Morning Market Tour & Local Bakery Breakfast",
    ];
    const genericAfternoon = [
      "Regional Cultural Heritage & Arts Museum",
      "Local Artisan Bazaar & Traditional Crafts Walk",
      "Famous Botanical Park & Nature Sanctuary",
    ];
    const genericEvening = [
      "Traditional Local Specialty Dinner & Sunset Spot",
      "Evening Market Street & Acoustic Cafe Crawl",
      "City Promenade Walk & Night View Terrace",
    ];

    for (let i = 1; i <= dCount; i++) {
      daysList.push({
        day: i,
        morning: {
          activity: genericMorning[(i - 1) % genericMorning.length],
          location: `${city} Old Town`,
          lat: 34.05 + i * 0.005,
          lng: 73.05 + i * 0.005,
          est_cost_usd: Math.round(dailyBudget * 0.18),
        },
        afternoon: {
          activity: genericAfternoon[(i - 1) % genericAfternoon.length],
          location: `${city} City Center`,
          lat: 34.06 + i * 0.005,
          lng: 73.06 + i * 0.005,
          est_cost_usd: Math.round(dailyBudget * 0.25),
        },
        evening: {
          activity: genericEvening[(i - 1) % genericEvening.length],
          location: `${city} Viewpoint Terrace`,
          lat: 34.07 + i * 0.005,
          lng: 73.07 + i * 0.005,
          est_cost_usd: Math.round(dailyBudget * 0.35),
        },
      });
    }
  }

  return {
    city,
    estimated_budget_usd: totalBudget,
    is_offline: true,
    predicted_ml_breakdown: mlBreakdown?.breakdown || {
      accommodation: Math.round(totalBudget * 0.45),
      food: Math.round(totalBudget * 0.28),
      activities: Math.round(totalBudget * 0.17),
      transportation: Math.round(totalBudget * 0.1),
    },
    days: daysList,
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { city, days, interests } = body;

    const budget = body.budgetUSD ?? body.budget ?? null;
    const travelStyle = body.budgetTier ?? body.travelStyle ?? "Mid-range";

    if (!city || !days || !interests?.length) {
      return NextResponse.json(
        { error: "city, days, and interests are required" },
        { status: 400 }
      );
    }

    // 1. Fetch exact ML cost breakdown from FastAPI local service (Runs 100% offline on localhost:8000)
    let mlBreakdown = null;
    try {
      const mlRes = await fetch("http://localhost:8000/predict-budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          days: Number(days),
          travelers: 1,
          travel_style: travelStyle,
          accommodation_type: budget && Number(budget) < 1000 ? "Hostel" : "Hotel",
          transportation_type: "Public",
          city_tier: "Tier1",
        }),
        signal: AbortSignal.timeout(2000),
      });

      if (mlRes.ok) {
        mlBreakdown = await mlRes.json();
      }
    } catch {
      // Local ML service optional
    }

    const budgetTargetText = budget
      ? `Total USD Budget: $${budget} USD (~$${Math.round(Number(budget) / days)}/day)`
      : `Travel Style: ${travelStyle}`;

    const prompt = `
      Create a ${days}-day travel itinerary for ${city}.
      Traveler interests: ${interests.join(", ")}.
      Target Budget Constraints: ${budgetTargetText} (Style: ${travelStyle}).

      Rules:
      - Return ONLY valid JSON, no extra text or markdown code blocks
      - Ensure all dining and activity suggestions match the targeted budget level ($${budget || "flexible"} USD total)
      - lat/lng must be real geographic coordinates for ${city}
      - Activities must match the user interests
      - Each activity description max 6 words

      Required JSON format:
      {
        "city": "${city}",
        "estimated_budget_usd": ${budget || mlBreakdown?.grand_total_usd || 0},
        "days": [
          {
            "day": 1,
            "morning":   { "activity": "...", "location": "...", "lat": 0.0, "lng": 0.0, "est_cost_usd": 0 },
            "afternoon": { "activity": "...", "location": "...", "lat": 0.0, "lng": 0.0, "est_cost_usd": 0 },
            "evening":   { "activity": "...", "location": "...", "lat": 0.0, "lng": 0.0, "est_cost_usd": 0 }
          }
        ]
      }
    `;

    // 2. Attempt Cloud LLM generation
    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" },
            temperature: 0.7,
          }),
          signal: AbortSignal.timeout(8000),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) {
          let itinerary = JSON.parse(content);

          // Handle potential nested wrapper keys e.g. { itinerary: { days: [...] } } or { plan: { ... } }
          if (!itinerary.days && itinerary.itinerary?.days) {
            itinerary = { ...itinerary, ...itinerary.itinerary };
          } else if (!itinerary.days && itinerary.trip?.days) {
            itinerary = { ...itinerary, ...itinerary.trip };
          } else if (!itinerary.days && itinerary.plan?.days) {
            itinerary = { ...itinerary, ...itinerary.plan };
          }

          // If days array is valid, return normalized itinerary
          if (Array.isArray(itinerary.days) && itinerary.days.length > 0) {
            if (mlBreakdown) {
              itinerary.predicted_ml_breakdown = mlBreakdown.breakdown;
            }
            if (!itinerary.city) {
              itinerary.city = city;
            }
            return NextResponse.json(itinerary);
          }
        }
      }
    } catch {
      // Internet is off or Groq API is unreachable
    }

    // 3. Intelligent Offline Fallback: Synthesize with real curated spots
    const offlineItinerary = generateOfflineItinerary(
      city,
      Number(days),
      interests,
      budget ? Number(budget) : null,
      mlBreakdown
    );

    return NextResponse.json(offlineItinerary);
  } catch (error: any) {
    console.error("Error generating itinerary:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to generate itinerary" },
      { status: 500 }
    );
  }
}
