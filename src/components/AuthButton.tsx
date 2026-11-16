"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "../hooks/useAuth";

export default function AuthButton() {
  const { user, loading, signInWithGoogle, signInDemo, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (loading) {
    return <div className="w-8 h-8 rounded-full bg-surface-container-high/60 animate-pulse" />;
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={signInWithGoogle}
          className="flex items-center gap-2 bg-surface-container-lowest/80 hover:bg-surface-container-lowest border border-surface-container-highest/70 rounded-full px-4 py-2 text-xs font-semibold text-on-surface transition-all shadow-xs"
          title="Sign in with Google via Supabase"
        >
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>Sign In</span>
        </button>

        <button
          onClick={signInDemo}
          className="text-xs bg-primary-container text-on-primary-container hover:bg-primary rounded-full px-3 py-2 font-semibold transition-all shadow-xs"
          title="Quick login with demo user"
        >
          Demo
        </button>
      </div>
    );
  }

  const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "Traveler";

  return (
    <div className="relative" ref={dropdownRef}>
      {/* User Button: Name -> Avatar -> Dropdown Arrow */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 py-1 px-2 rounded-full hover:bg-surface-container-lowest/80 transition-all border border-transparent hover:border-surface-container-highest/60 group"
      >
        {/* User Name BEFORE Avatar */}
        <span className="text-xs font-semibold text-on-surface hidden sm:block max-w-[120px] truncate">
          {displayName}
        </span>

        {/* Avatar */}
        <div className="relative flex items-center justify-center">
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-primary to-secondary group-hover:scale-105 transition-transform">
            {user.user_metadata?.avatar_url ? (
              <img
                src={user.user_metadata.avatar_url}
                alt={displayName}
                className="w-8 h-8 rounded-full object-cover block"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-xs font-bold text-primary">
                {user.email?.[0]?.toUpperCase() || "U"}
              </div>
            )}
          </div>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-surface-container-lowest" />
        </div>

        {/* Dropdown Arrow */}
        <svg
          className={`w-3.5 h-3.5 text-on-surface-variant transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 backdrop-blur-2xl bg-surface-container-lowest/95 border border-surface-container-lowest shadow-[0_20px_48px_-12px_rgba(70,72,212,0.18)] rounded-2xl p-2 z-50">
          {/* Header */}
          <div className="px-3 py-2 border-b border-surface-container-highest/50 mb-1">
            <p className="text-xs font-bold text-on-surface truncate">{displayName}</p>
            <p className="text-[11px] text-on-surface-variant truncate">{user.email}</p>
          </div>

          {/* 1) My Trips */}
          <Link
            href="/saved-trips"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-on-surface hover:text-primary hover:bg-surface-container-low rounded-xl transition-all"
          >
            <span className="material-symbols-outlined text-base text-primary">folder_shared</span>
            <span>My Trips</span>
          </Link>

          {/* 2) Profile */}
          <Link
            href="/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-on-surface hover:text-primary hover:bg-surface-container-low rounded-xl transition-all"
          >
            <span className="material-symbols-outlined text-base text-secondary">person</span>
            <span>Profile</span>
          </Link>

          <div className="h-[1px] bg-surface-container-highest/50 my-1" />

          {/* 3) Sign Out */}
          <button
            onClick={() => {
              setIsOpen(false);
              signOut();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50/80 rounded-xl transition-all text-left"
          >
            <span className="material-symbols-outlined text-base text-red-500">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );
}
