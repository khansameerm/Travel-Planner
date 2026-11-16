"use client";

import ComingSoonView from "../../components/ComingSoonView";

// Note: Original Full Budget Estimator UI is preserved in:
// src/components/saved-screens/BudgetScreenOriginal.tsx

export default function BudgetPage() {
  return (
    <ComingSoonView
      icon="💳"
      badge="Coming Soon • Financial Intelligence"
      title="Smart Budget Estimator"
      tagline="Algorithmic Trip Financial Predictor"
      description="We are upgrading our ML-driven budget calculation engine to deliver real-time currency conversions, localized seasonal pricing indexes, and itemized daily expenditure forecasts."
      upcomingFeatures={[
        {
          icon: "🧠",
          title: "ML Predictive Costing",
          desc: "Benchmarked across 2.4M validated itineraries with dynamic inflation calibration.",
        },
        {
          icon: "📊",
          title: "Itemized Breakdown",
          desc: "Granular cost distribution across lodging, flights, street food, and transit tickets.",
        },
        {
          icon: "📑",
          title: "Export & Sync",
          desc: "Save expense sheets directly to your cloud profile or export instant PDF summaries.",
        },
      ]}
    />
  );
}
