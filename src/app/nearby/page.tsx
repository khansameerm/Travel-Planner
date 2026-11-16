"use client";

import ComingSoonView from "../../components/ComingSoonView";

// Note: Original Full Interactive Nearby Map UI is preserved in:
// src/components/saved-screens/NearbyScreenOriginal.tsx

export default function NearbyPage() {
  return (
    <ComingSoonView
      icon="📍"
      badge="Coming Soon • Live Discovery"
      title="Nearby Services & Map"
      tagline="Real-Time OpenStreetMap Geospatial Intelligence"
      description="We are fine-tuning the real-time interactive mapping engine to provide hyper-local discovery of dining, ATMs, transit stops, hospitals, and accommodations around your precise location."
      upcomingFeatures={[
        {
          icon: "🗺",
          title: "Interactive Vector Map",
          desc: "Full OpenStreetMap integration with responsive category markers and smooth pan-zoom.",
        },
        {
          icon: "🧭",
          title: "Turn-by-Turn Navigation",
          desc: "Calculates precise Haversine distance and launches 1-click Google Maps directions.",
        },
        {
          icon: "🎯",
          title: "Live GPS Detection",
          desc: "One-tap geolocation to instantly uncover emergency services and nearby restaurants.",
        },
      ]}
    />
  );
}
