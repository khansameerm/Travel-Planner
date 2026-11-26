"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthButton from "./AuthButton";
import CurrencySelector from "./CurrencySelector";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/planner", label: "Plan Trip" },
  { href: "/budget", label: "Budget" },
  { href: "/recommendations", label: "Recommend" },
  { href: "/destinations", label: "Explore" },
  { href: "/nearby", label: "Nearby" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-50 px-margin-mobile md:px-margin-tablet lg:px-margin-desktop mb-4">
      <div className="h-20 backdrop-blur-xl bg-surface-container-lowest/40 border border-surface-container-lowest/60 shadow-[0_16px_36px_-8px_rgba(70,72,212,0.08),0_4px_12px_-2px_rgba(99,102,241,0.05)] rounded-full mx-auto max-w-[1440px] px-space-lg flex items-center justify-between transition-all">
        {/* 1. Left: Brand Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-space-sm group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-sm shadow-md group-hover:scale-105 transition-transform font-bold">
              ✈
            </div>
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface">
              VoyageAI
            </span>
          </Link>
        </div>

        {/* 2. Center: Navigation Action Buttons (Centered, no inner box) */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-space-md py-space-xs rounded-full font-label-lg transition-all ${
                  isActive
                    ? "bg-primary-container text-on-primary-container shadow-sm font-semibold"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* 3. Right: Preferred Currency & User Profile */}
        <div className="flex items-center gap-2.5">
          <CurrencySelector />
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
