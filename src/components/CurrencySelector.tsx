"use client";

import { useEffect, useState } from "react";

interface Props {
  value?: string;
  onChange?: (code: string) => void;
  className?: string;
}

export const CURRENCY_OPTIONS = [
  { code: "USD", symbol: "$", flag: "🇺🇸", label: "USD ($)" },
  { code: "EUR", symbol: "€", flag: "🇪🇺", label: "EUR (€)" },
  { code: "GBP", symbol: "£", flag: "🇬🇧", label: "GBP (£)" },
  { code: "JPY", symbol: "¥", flag: "🇯🇵", label: "JPY (¥)" },
  { code: "AED", symbol: "AED", flag: "🇦🇪", label: "AED" },
  { code: "PKR", symbol: "Rs", flag: "🇵🇰", label: "PKR (Rs)" },
  { code: "CAD", symbol: "CA$", flag: "🇨🇦", label: "CAD ($)" },
  { code: "AUD", symbol: "AU$", flag: "🇦🇺", label: "AUD ($)" },
  { code: "CHF", symbol: "Fr", flag: "🇨🇭", label: "CHF" },
  { code: "SAR", symbol: "SAR", flag: "🇸🇦", label: "SAR" },
  { code: "TRY", symbol: "₺", flag: "🇹🇷", label: "TRY (₺)" },
  { code: "THB", symbol: "฿", flag: "🇹🇭", label: "THB (฿)" },
  { code: "SGD", symbol: "SG$", flag: "🇸🇬", label: "SGD ($)" },
  { code: "INR", symbol: "₹", flag: "🇮🇳", label: "INR (₹)" },
  { code: "IDR", symbol: "Rp", flag: "🇮🇩", label: "IDR (Rp)" },
];

export default function CurrencySelector({ value, onChange, className = "" }: Props) {
  const [currency, setCurrency] = useState(value || "USD");

  useEffect(() => {
    if (value) {
      setCurrency(value);
    } else {
      const saved = localStorage.getItem("voyage_preferred_currency");
      if (saved) setCurrency(saved);
    }
  }, [value]);

  const handleChange = (newCode: string) => {
    setCurrency(newCode);
    if (typeof window !== "undefined") {
      localStorage.setItem("voyage_preferred_currency", newCode);
      window.dispatchEvent(new CustomEvent("currency_change", { detail: newCode }));
    }
    onChange?.(newCode);
  };

  const selectedOpt =
    CURRENCY_OPTIONS.find((c) => c.code === currency) || CURRENCY_OPTIONS[0];

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md border border-surface-container-high/70 shadow-xs hover:border-primary/50 transition-all cursor-pointer">
        <span className="text-sm select-none leading-none">
          {selectedOpt.flag}
        </span>
        <select
          value={currency}
          onChange={(e) => handleChange(e.target.value)}
          aria-label="Preferred Currency"
          className="bg-transparent font-label-sm text-xs font-semibold text-on-surface focus:outline-none cursor-pointer pr-1 appearance-none"
        >
          {CURRENCY_OPTIONS.map((c) => (
            <option
              key={c.code}
              value={c.code}
              className="bg-surface-container-lowest text-on-surface text-xs"
            >
              {c.flag} {c.label}
            </option>
          ))}
        </select>
        <span className="material-symbols-outlined text-[15px] text-on-surface-variant pointer-events-none -ml-1">
          expand_more
        </span>
      </div>
    </div>
  );
}
