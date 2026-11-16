"use client";

import ComingSoonView from "../../components/ComingSoonView";

// Note: Original Full Destinations & Explore UI is preserved in:
// src/components/saved-screens/DestinationsScreenOriginal.tsx

export default function DestinationsPage() {
  return (
    <ComingSoonView
      icon="🌍"
      badge="Coming Soon • Global Directory"
      title="Explore Destinations"
      tagline="Curated Worldwide Travel Guide"
      description="Our worldwide travel discovery catalog is currently being enriched with high-resolution editorial photography, seasonal weather trends, cultural insights, and regional price guides."
      upcomingFeatures={[
        {
          icon: "🔍",
          title: "Multi-Filter Search",
          desc: "Filter by continent, travel style (Beach, Adventure, Culture), and budget tier.",
        },
        {
          icon: "📸",
          title: "Editorial Imagery",
          desc: "Authentic curated galleries and spot highlights for 250+ top global cities.",
        },
        {
          icon: "⚡",
          title: "1-Click Trip Planner",
          desc: "Instantly launch an AI-generated itinerary tailored to any selected destination.",
        },
      ]}
    />
  );
}
