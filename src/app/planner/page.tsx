"use client";

import { Suspense } from "react";
import Navbar from "../../components/Navbar";
import PlannerPanel from "../../components/PlannerPanel";

export default function PlannerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6e6fa] via-surface to-[#e0f7fa] font-body-md text-body-md text-on-surface flex flex-col relative antialiased selection:bg-primary-container selection:text-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full border-3 border-primary border-t-transparent animate-spin" />
            <span className="font-label-md text-label-md text-on-surface-variant">
              Loading AI Trip Architect...
            </span>
          </div>
        }
      >
        <PlannerPanel />
      </Suspense>
    </div>
  );
}
