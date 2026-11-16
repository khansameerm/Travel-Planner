"use client";

import { useState } from "react";

interface RecommendationConciergeProps {
  selectedInterests: string[];
  selectedBudget: string;
}

export default function RecommendationConcierge({
  selectedInterests,
  selectedBudget,
}: RecommendationConciergeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "assistant" | "user"; text: string }>>([]);
  const [loading, setLoading] = useState(false);

  const interestStr = selectedInterests.length > 0 ? selectedInterests.join(", ") : "Nature";
  const budgetStr = selectedBudget || "Mid-range";

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");
    const newMessages = [...messages, { role: "user" as const, text: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city: "Global Recommendations",
          message: `User interests: ${interestStr}, Budget: ${budgetStr}. Question: ${userText}`,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages([
          ...newMessages,
          { role: "assistant", text: data.reply || "I recommend checking out Bali or Kyoto for this combination!" },
        ]);
      } else {
        setMessages([
          ...newMessages,
          {
            role: "assistant",
            text: `Based on ${interestStr} and ${budgetStr}, I suggest visiting destinations with strong outdoor culture and comfortable boutique stays!`,
          },
        ]);
      }
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          text: `Based on your selection of ${interestStr} and ${budgetStr}, Bali and Cappadocia are prime picks!`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Chat Flyout Bubble */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 p-4 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-2xl shadow-[0_20px_40px_-8px_rgba(70,72,212,0.25)] border border-surface-container-highest/80 flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-surface-container-high/60">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-label-md text-label-md font-semibold text-on-surface">
                Voyage Assistant
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-on-surface-variant hover:text-on-surface p-1 rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>

          {/* Default prompt or chat history */}
          <div className="max-h-60 overflow-y-auto flex flex-col gap-2 pr-1">
            <div className="p-3 rounded-xl bg-surface-container-low text-on-surface font-body-sm text-xs leading-relaxed">
              Based on your selection of{" "}
              <span className="text-primary font-semibold">{interestStr}</span> &amp;{" "}
              <span className="text-primary font-semibold">{budgetStr}</span>, Bali &amp;
              Cappadocia score highest. Would you like me to calibrate for flight times or travel season?
            </div>

            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl font-body-sm text-xs leading-relaxed ${
                  m.role === "user"
                    ? "bg-primary text-on-primary ml-4"
                    : "bg-surface-container-low text-on-surface mr-4"
                }`}
              >
                {m.text}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-primary p-2">
                <span className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span>Voyage AI is thinking...</span>
              </div>
            )}
          </div>

          {/* Input form */}
          <form onSubmit={handleSend} className="flex gap-2 pt-1 border-t border-surface-container-high/40">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI concierge..."
              className="flex-1 px-3.5 py-1.5 rounded-full bg-surface-container-high/60 font-body-sm text-xs text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-primary/40"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 disabled:opacity-50 hover:bg-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div>
      )}

      {/* Toggle Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-[0_12px_28px_rgba(70,72,212,0.4)] hover:shadow-[0_16px_36px_rgba(70,72,212,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
      >
        <span
          className="material-symbols-outlined text-xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          neurology
        </span>
        <span className="font-label-md text-label-md font-bold tracking-wide">
          Voyage Concierge
        </span>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
        </span>
      </button>
    </aside>
  );
}
