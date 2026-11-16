"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../hooks/useAuth";
import Link from "next/link";

const INTERESTS = ["Food", "Museums", "Nature", "Nightlife", "History", "Shopping", "Beach", "Wellness"];
const BUDGET_STYLES = ["Budget", "Mid-range", "Premium", "Luxury"];

export default function ProfilePage() {
  const { user, loading, signInWithGoogle, signInDemo, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<"profile" | "preferences" | "stats">("profile");

  const [preferences, setPreferences] = useState({
    interests: ["Food", "History"],
    budgetStyle: "Mid-range",
    notifications: true,
  });

  if (loading) {
    return (
      <main className="min-h-screen bg-[#ecedf8]">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#ecedf8]">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-3xl">
            👤
          </div>
          <h2 className="text-xl font-semibold text-gray-800">Sign in to view your profile</h2>
          <p className="text-sm text-gray-500 text-center max-w-xs">
            Your profile, preferences, and travel stats will appear here after signing in.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={signInWithGoogle}
              className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-6 py-3 text-sm text-gray-700 hover:bg-gray-50 transition shadow-sm"
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign in with Google
            </button>
            <button
              onClick={signInDemo}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100 rounded-xl px-5 py-3 text-sm font-medium transition"
            >
              Demo Login
            </button>
          </div>
          <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition">
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const initials = (user.user_metadata?.full_name || user.email || "U")
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const toggleInterest = (interest: string) => {
    setPreferences((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  return (
    <main className="min-h-screen bg-[#ecedf8]">
      <Navbar />

      <section className="p-6 max-w-4xl mx-auto">
        {/* Profile Header Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              {user.user_metadata?.avatar_url ? (
                <img
                  src={user.user_metadata.avatar_url}
                  alt="avatar"
                  className="w-16 h-16 rounded-2xl object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-white text-xl font-semibold">
                  {initials}
                </div>
              )}
              <div>
                <h1 className="text-lg font-semibold text-gray-800">
                  {user.user_metadata?.full_name || "Traveler"}
                </h1>
                <p className="text-sm text-gray-400">{user.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="bg-indigo-50 text-indigo-500 border border-indigo-100 rounded-full px-2.5 py-0.5 text-xs font-medium">
                    ✈ Active Traveler
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={signOut}
              className="text-xs text-gray-400 hover:text-red-500 border border-gray-200 hover:border-red-100 rounded-xl px-4 py-2 transition"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1 bg-gray-100/60 p-1 rounded-xl mb-6 w-fit">
          {(["profile", "preferences", "stats"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-xs font-medium rounded-lg transition capitalize ${
                activeTab === tab
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab === "profile" ? "👤 Profile" : tab === "preferences" ? "⚙️ Preferences" : "📊 Stats"}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: "Full Name", value: user.user_metadata?.full_name || "—", icon: "👤" },
              { label: "Email Address", value: user.email || "—", icon: "📧" },
              { label: "Account Provider", value: "Google OAuth", icon: "🔐" },
              { label: "Member Since", value: new Date(user.created_at || Date.now()).toLocaleDateString("en", { year: "numeric", month: "long" }), icon: "📅" },
            ].map((field) => (
              <div key={field.label} className="bg-white border border-gray-100 rounded-2xl p-5">
                <div className="text-lg mb-2">{field.icon}</div>
                <div className="text-xs text-gray-400 mb-1">{field.label}</div>
                <div className="text-sm font-medium text-gray-800">{field.value}</div>
              </div>
            ))}

            {/* Quick links */}
            <div className="md:col-span-2 bg-gradient-to-br from-violet-50 to-indigo-50 border border-indigo-100 rounded-2xl p-5">
              <h3 className="text-sm font-medium text-gray-800 mb-3">Quick Actions</h3>
              <div className="flex flex-wrap gap-2">
                <Link href="/planner" className="bg-indigo-500 text-white rounded-xl px-4 py-2 text-xs font-medium hover:bg-indigo-600 transition">
                  ✈ Plan a Trip
                </Link>
                <Link href="/budget" className="bg-white border border-gray-200 text-gray-600 rounded-xl px-4 py-2 text-xs font-medium hover:bg-gray-50 transition">
                  💰 Estimate Budget
                </Link>
                <Link href="/saved-trips" className="bg-white border border-gray-200 text-gray-600 rounded-xl px-4 py-2 text-xs font-medium hover:bg-gray-50 transition">
                  🧳 My Saved Trips
                </Link>
                <Link href="/recommendations" className="bg-white border border-gray-200 text-gray-600 rounded-xl px-4 py-2 text-xs font-medium hover:bg-gray-50 transition">
                  ✨ Get Recommendations
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Preferences Tab */}
        {activeTab === "preferences" && (
          <div className="flex flex-col gap-4">
            {/* Interests */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5">
              <h3 className="text-sm font-medium text-gray-800 mb-1">Travel Interests</h3>
              <p className="text-xs text-gray-400 mb-4">These help us personalize your recommendations.</p>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => {
                  const isSelected = preferences.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition ${
                        isSelected
                          ? "bg-indigo-500 text-white"
                          : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Style */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5">
              <h3 className="text-sm font-medium text-gray-800 mb-1">Default Budget Style</h3>
              <p className="text-xs text-gray-400 mb-4">Your preferred travel budget tier.</p>
              <div className="flex flex-wrap gap-2">
                {BUDGET_STYLES.map((style) => (
                  <button
                    key={style}
                    onClick={() => setPreferences((p) => ({ ...p, budgetStyle: style }))}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition ${
                      preferences.budgetStyle === style
                        ? "bg-indigo-500 text-white"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-800">In-App Notifications</h3>
                  <p className="text-xs text-gray-400 mt-0.5">Travel tips and smart alerts</p>
                </div>
                <button
                  onClick={() => setPreferences((p) => ({ ...p, notifications: !p.notifications }))}
                  className={`w-10 h-5 rounded-full transition relative ${
                    preferences.notifications ? "bg-indigo-500" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
                      preferences.notifications ? "left-5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>

            <button className="bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-xl py-3 text-sm font-medium hover:from-violet-600 hover:to-indigo-600 transition">
              Save Preferences
            </button>
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === "stats" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: "Trips Planned", value: "0", icon: "✈️", desc: "AI-generated itineraries" },
              { label: "Trips Saved", value: "0", icon: "🧳", desc: "Stored in your account" },
              { label: "Countries Explored", value: "0", icon: "🌍", desc: "Unique destinations" },
              { label: "Total Days Planned", value: "0", icon: "🗓", desc: "Across all itineraries" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-indigo-100 flex items-center justify-center text-2xl">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-semibold text-gray-800">{stat.value}</div>
                  <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                  <div className="text-xs text-gray-400">{stat.desc}</div>
                </div>
              </div>
            ))}

            <div className="md:col-span-2 bg-indigo-50 border border-indigo-100 rounded-2xl p-5 text-center">
              <div className="text-3xl mb-2">🚀</div>
              <h3 className="text-sm font-medium text-gray-800 mb-1">Start Your Journey!</h3>
              <p className="text-xs text-gray-500 mb-3">
                Plan your first trip to see your travel stats grow.
              </p>
              <Link
                href="/planner"
                className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl px-5 py-2 text-xs font-medium transition"
              >
                Plan First Trip →
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
