"use client";

import Link from "next/link";
import Navbar from "./Navbar";

interface ComingSoonViewProps {
  title: string;
  badge: string;
  icon: string;
  tagline: string;
  description: string;
  upcomingFeatures: {
    icon: string;
    title: string;
    desc: string;
  }[];
}

export default function ComingSoonView({
  title,
  badge,
  icon,
  tagline,
  description,
  upcomingFeatures,
}: ComingSoonViewProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6e6fa] via-surface to-[#e0f7fa] font-body-md text-body-md text-on-surface flex flex-col relative antialiased selection:bg-primary-container selection:text-white">
      {/* Global Navbar */}
      <Navbar />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin-desktop pt-6 pb-20 flex flex-col items-center justify-center relative">
        {/* Ambient Atmospheric Glow Blooms */}
        <div className="absolute top-10 left-1/4 w-[420px] h-[420px] bg-primary-fixed/40 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
        <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-secondary-fixed/40 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Master Center Glass Card */}
        <div className="w-full max-w-3xl backdrop-blur-2xl bg-surface-container-lowest/70 border border-white/80 shadow-[0_24px_48px_-12px_rgba(70,72,212,0.12)] rounded-3xl p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden">
          {/* Top Decorative Shimmer Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary" />

          {/* Icon Orb */}
          <div className="relative mb-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary/15 via-secondary/15 to-primary-container/20 border border-primary/20 flex items-center justify-center text-4xl shadow-inner">
              {icon}
            </div>
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-primary" />
            </span>
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-surface-container-lowest border border-primary/20 shadow-xs mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-label-sm text-label-sm font-semibold tracking-wider uppercase text-primary">
              {badge}
            </span>
          </div>

          {/* Heading & Tagline */}
          <h1 className="font-headline-lg text-headline-lg md:text-4xl font-bold tracking-tight text-on-surface mb-3">
            {title}
          </h1>
          <p className="font-title-md text-title-md font-medium text-primary mb-3">
            {tagline}
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl leading-relaxed mb-8">
            {description}
          </p>

          {/* Upcoming Highlights Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left">
            {upcomingFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-surface-container-lowest/80 border border-surface-container-highest/60 flex flex-col gap-1.5 shadow-xs hover:border-primary/30 transition-all"
              >
                <div className="text-xl mb-1">{feat.icon}</div>
                <h2 className="font-title-sm text-title-sm font-bold text-on-surface">
                  {feat.title}
                </h2>
                <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/planner"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary text-on-primary font-label-lg font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all text-center flex items-center justify-center gap-2"
            >
              <span>Plan Trip Now</span>
              <span className="text-sm">→</span>
            </Link>

            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-surface-container-lowest hover:bg-surface-container-high/60 border border-surface-container-highest text-on-surface font-label-lg font-medium transition-all text-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
