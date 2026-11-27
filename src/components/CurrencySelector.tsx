"use client";

import { useEffect, useRef, useState } from "react";
import { SUPPORTED_CURRENCIES, CurrencyInfo } from "../lib/currency";

interface Props {
  value?: string;
  onChange?: (code: string) => void;
  className?: string;
}

const CURRENCY_LIST: CurrencyInfo[] = Object.values(SUPPORTED_CURRENCIES);

export default function CurrencySelector({ value, onChange, className = "" }: Props) {
  const [currency, setCurrency] = useState(value || "USD");
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync with value prop or localStorage
  useEffect(() => {
    if (value) {
      setCurrency(value);
    } else {
      const saved = localStorage.getItem("voyage_preferred_currency");
      if (saved && SUPPORTED_CURRENCIES[saved]) {
        setCurrency(saved);
      }
    }
  }, [value]);

  // Listen to global currency changes from any component or tab
  useEffect(() => {
    const handleCurrencyChange = (e: any) => {
      if (e.detail && SUPPORTED_CURRENCIES[e.detail]) {
        setCurrency(e.detail);
      }
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "voyage_preferred_currency" && e.newValue && SUPPORTED_CURRENCIES[e.newValue]) {
        setCurrency(e.newValue);
      }
    };

    window.addEventListener("currency_change", handleCurrencyChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("currency_change", handleCurrencyChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  // Close dropdown on click outside or escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code: string) => {
    setCurrency(code);
    setIsOpen(false);
    setSearch("");
    if (typeof window !== "undefined") {
      localStorage.setItem("voyage_preferred_currency", code);
      window.dispatchEvent(new CustomEvent("currency_change", { detail: code }));
    }
    onChange?.(code);
  };

  const selectedOpt = SUPPORTED_CURRENCIES[currency] || SUPPORTED_CURRENCIES.USD;

  const filteredCurrencies = CURRENCY_LIST.filter((c) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      c.code.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.symbol.toLowerCase().includes(q)
    );
  });

  return (
    <div ref={dropdownRef} className={`relative inline-flex items-center ${className}`}>
      {/* Trigger Button Pill */}
      <button
        type="button"
        suppressHydrationWarning
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Select Preferred Currency. Current: ${selectedOpt.name} (${selectedOpt.code})`}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-xl border border-surface-container-high/80 shadow-xs hover:border-primary/50 hover:bg-surface-container-lowest hover:shadow-sm active:scale-98 transition-all cursor-pointer group"
      >
        {/* Country Flag Image */}
        <span className="relative flex items-center justify-center w-5 h-3.5 rounded-xs overflow-hidden border border-black/10 shadow-2xs shrink-0 bg-surface-container">
          <img
            src={`https://flagcdn.com/w40/${selectedOpt.countryCode}.png`}
            srcSet={`https://flagcdn.com/w80/${selectedOpt.countryCode}.png 2x`}
            alt={`${selectedOpt.name} flag`}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </span>

        {/* Currency Code & Symbol */}
        <span className="font-bold text-xs text-on-surface tracking-wide group-hover:text-primary transition-colors">
          {selectedOpt.code}
        </span>
        <span className="text-[11px] font-medium text-on-surface-variant/80">
          ({selectedOpt.symbol})
        </span>

        {/* Animated Chevron */}
        <span
          className={`material-symbols-outlined text-[16px] text-on-surface-variant transition-transform duration-200 ${
            isOpen ? "rotate-180 text-primary" : "group-hover:text-primary"
          }`}
        >
          expand_more
        </span>
      </button>

      {/* Glassmorphic Dropdown Popover */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Currencies"
          className="absolute right-0 top-full mt-2 w-80 max-h-[400px] rounded-2xl bg-surface-container-lowest/95 backdrop-blur-2xl border border-surface-container-high/90 shadow-2xl z-50 flex flex-col overflow-hidden animate-in fade-in-0 zoom-in-95 duration-150"
        >
          {/* Header with Search */}
          <div className="p-2.5 border-b border-surface-container-high/60 bg-surface-container-low/50">
            <div className="relative">
              <span className="material-symbols-outlined text-[18px] text-outline absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search currency or country..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-surface-container-lowest text-xs text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-body-sm"
                autoFocus
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-0.5"
                >
                  <span className="material-symbols-outlined text-[14px]">close</span>
                </button>
              )}
            </div>
          </div>

          {/* Options List */}
          <div className="p-1.5 overflow-y-auto max-h-[320px] flex flex-col gap-0.5 scrollbar-thin">
            {filteredCurrencies.length === 0 ? (
              <div className="p-4 text-center text-xs text-outline">
                No matching currency found
              </div>
            ) : (
              filteredCurrencies.map((c) => {
                const isSelected = c.code === currency;
                return (
                  <button
                    key={c.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(c.code)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all cursor-pointer group ${
                      isSelected
                        ? "bg-primary-container text-on-primary-container font-semibold shadow-xs"
                        : "hover:bg-surface-container text-on-surface"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Flag */}
                      <span className="relative flex items-center justify-center w-5 h-3.5 rounded-xs overflow-hidden border border-black/10 shadow-2xs shrink-0 bg-surface-container">
                        <img
                          src={`https://flagcdn.com/w40/${c.countryCode}.png`}
                          srcSet={`https://flagcdn.com/w80/${c.countryCode}.png 2x`}
                          alt={`${c.name} flag`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </span>

                      {/* Code + Full Name */}
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5 leading-tight">
                          <span
                            className={`text-xs font-bold ${
                              isSelected ? "text-on-primary-container" : "text-on-surface"
                            }`}
                          >
                            {c.code}
                          </span>
                          <span
                            className={`text-[11px] truncate ${
                              isSelected ? "text-on-primary-container/85" : "text-on-surface-variant"
                            }`}
                          >
                            {c.name}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Symbol badge & checkmark */}
                    <div className="flex items-center gap-2 shrink-0 pl-2">
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                          isSelected
                            ? "bg-primary text-white"
                            : "bg-surface-container-high/60 text-on-surface-variant group-hover:bg-surface-container-highest"
                        }`}
                      >
                        {c.symbol}
                      </span>
                      {isSelected ? (
                        <span className="material-symbols-outlined text-[16px] text-on-primary-container">
                          check
                        </span>
                      ) : (
                        <span className="w-4" />
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
