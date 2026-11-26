export const runtime = "nodejs";
import { NextResponse } from "next/server";

// Curated city-specific travel knowledge for offline or network-blocked environments
const LOCAL_CITY_KNOWLEDGE: Record<
  string,
  {
    food: string;
    gems: string;
    transport: string;
    weather: string;
    general: string;
  }
> = {
  bali: {
    food: "Don't miss **Babi Guling** (spicy roasted pork) in Gianyar, fresh seafood barbecue on the sands of **Jimbaran Bay**, and authentic **Nasi Campur** at local warungs in Ubud! 🍛🥥",
    gems: "Venture to **Sidemen Valley** for untouched rice terraces without crowds, explore the secret canyon of **Guwang**, and watch the sunrise from **Bukit Cinta** with Mount Agung in the background. 🌿✨",
    transport: "Renting a scooter ($5-7/day) is popular for solo travelers, while hiring a private driver or using the **Grab / Gojek** ride-hailing apps is the safest and most convenient way to explore. 🛵🚗",
    weather: "The dry season from **April to October** is the golden window for sunny beaches, hiking, and clear surf breaks, with tropical temperatures hovering around 27°C-30°C year-round. ☀️🌴",
    general: "Bali blends lush volcanic peaks, tranquil spiritual water temples, and vibrant coastal beach clubs. Be sure to keep small cash (IDR) handy for temple entrance donations! 🌺✨",
  },
  tokyo: {
    food: "Slurp rich tonkotsu ramen in **Shinjuku**, sample fresh nigiri breakfast at **Tsukiji Outer Market**, and grab yakitori skewers under the lanterns of **Omoide Yokocho**! 🍜🍣",
    gems: "Wander the bohemian vintage alleys of **Shimokitazawa**, visit the serene **Nezu Shrine** with its vermilion torii tunnel, and explore the retro Showa vibes of **Yanaka Ginza**. 🏮⛩️",
    transport: "Tokyo's subway and **JR Yamanote Line** are world-class. Get a digital **Suica or Pasmo** transit IC card on your phone for seamless tap-and-go travel across all trains and buses. 🚆🎫",
    weather: "Spring (**March to May**) for cherry blossoms and Autumn (**October to November**) for brilliant red maple foliage are the most comfortable and scenic times to visit. 🌸🍁",
    general: "Tokyo is remarkably safe, hyper-efficient, and endlessly fascinating. Remember that many traditional shops and shrines prefer cash or IC cards! 🗾🏙️",
  },
  paris: {
    food: "Savor warm buttery croissants at **Du Pain et des Idées**, indulge in steak frites in **Le Marais**, and enjoy artisanal cheese with wine along the Canal Saint-Martin! 🥐🍷",
    gems: "Stroll the secret gardens of **Palais-Royal**, climb the rooftop terrace of **Institut du Monde Arabe** for skyline views, and browse indie bookshops along the Latin Quarter. 🏛️🎨",
    transport: "The **Paris Métro** connects every corner within 5 minutes walk. Buy contactless Navigo Easy passes or 10-ticket carnet passes for fast, economical transit. 🚇🎟️",
    weather: "Late spring (**May to June**) and early autumn (**September to October**) offer mild sunny days, outdoor terrace cafe weather, and fewer tourist lines than peak summer. ⛅🍂",
    general: "Always greet shopkeepers with a polite *'Bonjour'* upon entering. Wear comfortable walking shoes—Paris is best experienced by wandering its grand boulevards on foot! 🥖🗼",
  },
  dubai: {
    food: "Taste traditional Emirati **Al Machboos** spiced rice, savor fresh mezze at **Al Fanar**, and enjoy sunset dining along the yacht-lined Dubai Marina Promenade! 🍢✨",
    gems: "Take a 1-dirham wooden Abra boat ride across **Dubai Creek**, explore the historic coral-stone alleyways of **Al Fahidi Historical Neighborhood**, and visit Hatta mountain dam. ⛵🏜️",
    transport: "The automated **Dubai Metro** is clean and fast along Sheikh Zayed Road. For outer beaches and desert spots, **Careem** and taxis are readily available and air-conditioned. 🚊🚕",
    weather: "The cooler winter months from **November to March** (20°C-28°C) offer idyllic beach weather, desert starlight camping, and outdoor rooftop festivals. ☀️🏖️",
    general: "Dress respectfully in shopping malls and government buildings. Book Burj Khalifa and Museum of the Future tickets at least 1-2 weeks in advance! 🏙️🐪",
  },
  rome: {
    food: "Order authentic **Cacio e Pepe** or Carbonara in Trastevere, crunch on Roman thin-crust pizza in Testaccio, and grab pistachio gelato at **Frigidarium**! 🍝🍕",
    gems: "Discover the keyhole view of St. Peter's on the **Aventine Hill**, explore the tranquil orange garden **Giardino degli Aranci**, and visit the subterranean Basilica di San Clemente. 🏛️🌿",
    transport: "Rome's historic center is very walkable. For longer hops, use the **ATAC Metro Lines A & B** or the vintage tram lines with contactless bank card tap. 🚋👟",
    weather: "April to May and September to October bring pleasant sunshine and breezy evenings, dodging the scorching 38°C heat of July and August. 🌤️🏛️",
    general: "Carry a reusable water bottle—Rome has hundreds of historic *Nasoni* fountains flowing with free, ice-cold potable spring water across every piazza! ⛲🇮🇹",
  },
  lahore: {
    food: "Feast on steaming **Waris Nihari** in Anarkali, succulent grilled chops at **Fort Road Food Street**, and traditional doodh patti chai at **Pak Tea House**! 🍲☕",
    gems: "Explore the exquisite mosaic frescoes of **Wazir Khan Mosque**, walk the quiet courtyards of **Shalimar Gardens**, and discover the underground hamam baths in the Walled City. 🕌🏰",
    transport: "The **Lahore Metro Orange Line** and Speedo buses connect main arteries, while **Careem, Yango, and Bykea** are great for hassle-free door-to-door rides. 🚇🛺",
    weather: "The winter season from **November to February** is crisp, vibrant, and festive with outdoor barbecue, wedding festivities, and cultural events. 🧥✨",
    general: "Lahoris are world-renowned for their hospitality and love for food. Always leave room for dessert, especially traditional Falooda or Kulfi! 🍨🇵🇰",
  },
};

function generateFallbackAnswer(question: string, city: string): string {
  const q = question.toLowerCase();
  const c = (city || "").toLowerCase().trim();
  const cityKey = Object.keys(LOCAL_CITY_KNOWLEDGE).find((k) => c.includes(k));
  const data = cityKey ? LOCAL_CITY_KNOWLEDGE[cityKey] : null;

  if (q.includes("food") || q.includes("eat") || q.includes("restaurant") || q.includes("dish")) {
    if (data?.food) return data.food;
    return `In ${city || "this city"}, head to the bustling central food markets and heritage neighborhoods! Ask locals for their favorite family-run bistro or street food stall to experience authentic traditional specialties. 🍲🍴`;
  }

  if (q.includes("hidden") || q.includes("gem") || q.includes("secret") || q.includes("off the beaten")) {
    if (data?.gems) return data.gems;
    return `For hidden gems in ${city || "this destination"}, step away from main tourist plazas into the historic artisan quarters, tranquil city hill viewpoints, and scenic botanical parks. 🌿✨`;
  }

  if (q.includes("get around") || q.includes("transport") || q.includes("metro") || q.includes("bus") || q.includes("taxi")) {
    if (data?.transport) return data.transport;
    return `Navigating ${city || "the area"} is easiest with local rapid transit and verified ride-hailing apps. We recommend grabbing a local rechargeable transit pass for smooth journeys. 🚆🚕`;
  }

  if (q.includes("time") || q.includes("weather") || q.includes("season") || q.includes("when")) {
    if (data?.weather) return data.weather;
    return `The shoulder seasons (spring and autumn) typically offer the most pleasant weather and fewer crowds in ${city || "this region"}. Always check local seasonal events before packing! 🌤️✈️`;
  }

  if (data?.general) {
    return data.general;
  }

  return `${city ? `Traveling to ${city}` : "Your trip"} is going to be unforgettable! Be sure to wander early in the morning for crowd-free photos, keep cash handy for small vendors, and embrace local customs. Let me know if you need specific spot recommendations! ✈️🗺️`;
}

export async function POST(req: Request) {
  try {
    const { messages, city } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Valid messages array is required" },
        { status: 400 }
      );
    }

    const destination = city || "global travel destinations";
    const systemPrompt = `You are VoyageAI Concierge, an in-app smart travel assistant specializing in ${destination}. Never mention Groq, Grok, OpenAI, ChatGPT, LLaMA, or any third-party AI provider or model names.
Provide short, practical, inspiring, and friendly recommendations. Keep your response concise (maximum 3-4 sentences), actionable, and formatted cleanly with bold highlights. Add relevant emojis.`;

    const lastUserMessage =
      [...messages].reverse().find((m: any) => m.role === "user")?.content || "";

    // -------------------------------------------------------------
    // Tier 1: Try Groq API (if key exists and network allows)
    // -------------------------------------------------------------
    if (process.env.GROQ_API_KEY) {
      try {
        const groqRes = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
            },
            body: JSON.stringify({
              model: "openai/gpt-oss-120b",
              messages: [
                { role: "system", content: systemPrompt },
                ...messages,
              ],
              temperature: 0.7,
            }),
            signal: AbortSignal.timeout(6000),
          }
        );

        if (groqRes.ok) {
          const data = await groqRes.json();
          const reply = data.choices?.[0]?.message?.content;
          if (reply && reply.trim()) {
            return NextResponse.json({ message: reply.trim(), provider: "voyage_ai" });
          }
        }
      } catch {
        // Groq timed out or blocked (e.g. 403 Cloudflare network restriction)
      }
    }

    // -------------------------------------------------------------
    // Tier 2: Free High-Speed Cloud LLM (Pollinations AI)
    // Works worldwide with zero Cloudflare 403 blocks & zero auth setup
    // -------------------------------------------------------------
    try {
      const cloudRes = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: systemPrompt },
            ...messages,
          ],
          model: "openai",
          temperature: 0.7,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (cloudRes.ok) {
        const replyText = await cloudRes.text();
        if (replyText && replyText.trim() && !replyText.includes("<!DOCTYPE")) {
          return NextResponse.json({
            message: replyText.trim(),
            provider: "cloud_llm",
          });
        }
      }
    } catch {
      // Cloud service offline or internet dropped
    }

    // -------------------------------------------------------------
    // Tier 3: Intelligent Knowledge Base (100% Offline Resilient)
    // -------------------------------------------------------------
    const fallbackAnswer = generateFallbackAnswer(lastUserMessage, destination);
    return NextResponse.json({
      message: fallbackAnswer,
      provider: "smart_assistant_engine",
    });
  } catch (error: any) {
    console.error("Chat route caught error:", error);
    // Never send 500 error to user — deliver helpful travel guidance
    return NextResponse.json({
      message:
        "Here are a few quick tips: start your day early to beat peak lines, savor street food from busy local stalls, and check weather forecasts each morning! Ask me about specific sights, food, or transit anytime! ✈️🌟",
      provider: "fallback_recovery",
    });
  }
}
