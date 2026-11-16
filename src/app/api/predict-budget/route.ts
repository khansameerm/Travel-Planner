export const runtime = "nodejs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      days = 7,
      travelers = 2,
      travel_style = "Mid-range",
      accommodation_type = "Hotel",
      transportation_type = "Public",
      city_tier = "Tier1",
    } = body;

    // 1. Try FastAPI ML service first
    try {
      const mlRes = await fetch("http://localhost:8000/predict-budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          days: Number(days),
          travelers: Number(travelers),
          travel_style,
          accommodation_type,
          transportation_type,
          city_tier,
        }),
        signal: AbortSignal.timeout(2500),
      });

      if (mlRes.ok) {
        const mlData = await mlRes.json();
        return NextResponse.json({ ...mlData, source: "ml_service" });
      }
    } catch {
      // FastAPI service offline or timed out, continue to high-precision algorithmic fallback
    }

    // 2. High-precision Algorithmic Estimation Engine (Matching DESIGN.md parameters)
    const styleMultipliers: Record<string, number> = {
      "Budget": 0.7,
      "Mid-range": 1.0,
      "Premium": 1.6,
      "Luxury": 2.3,
    };
    const lodgingBases: Record<string, number> = {
      "Hotel": 160,
      "Hostel": 75,
      "Resort": 340,
      "Villa": 620,
    };
    const transitDailies: Record<string, number> = {
      "Public": 42,
      "Metro": 18,
      "Rental": 90,
      "Chauffeur": 145,
    };
    const tierMultipliers: Record<string, number> = {
      "Tier1": 1.15,
      "GlobalPrime": 1.3,
      "Tier2": 0.9,
      "Tier3": 0.65,
    };

    const sMult = styleMultipliers[travel_style] ?? 1.0;
    const lBase = lodgingBases[accommodation_type] ?? 160;
    const tDaily = transitDailies[transportation_type] ?? 42;
    const tierMult = tierMultipliers[city_tier] ?? 1.15;

    const d = Math.max(1, Number(days) || 7);
    const p = Math.max(1, Number(travelers) || 2);
    const rooms = Math.ceil(p / 2);

    const acc = Math.round(lBase * rooms * d * tierMult * 100) / 100;
    const food = Math.round(45 * sMult * tierMult * p * d * 100) / 100;
    const act = Math.round(32 * sMult * tierMult * p * d * 100) / 100;
    const trans = Math.round(tDaily * p * (d * 0.7) * tierMult * 100) / 100;

    const grand = Math.round((acc + food + act + trans) * 100) / 100;
    const dailyAvg = Math.round((grand / (d * p)) * 100) / 100;

    return NextResponse.json({
      grand_total_usd: grand,
      breakdown: {
        accommodation: acc,
        food: food,
        activities: act,
        transportation: trans,
      },
      daily_per_person_avg: dailyAvg,
      source: "algorithmic_engine",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to calculate budget" },
      { status: 500 }
    );
  }
}
