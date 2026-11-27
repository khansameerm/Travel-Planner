"use client";

import { useState } from "react";
import {
  CurrencyInfo,
  SUPPORTED_CURRENCIES,
  convertCurrency,
  formatCurrencyAmount,
  getLocalCurrencyForCity,
} from "../lib/currency";

interface Props {
  city: string;
  activeCurrency: string;
  onCurrencyChange: (code: string) => void;
  tripBudgetUSD?: number;
  compact?: boolean;
}

export default function CurrencyConverter({
  city,
  activeCurrency,
  onCurrencyChange,
  tripBudgetUSD,
  compact = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const localCurrency = getLocalCurrencyForCity(city);

  // Converter state
  const [fromCode, setFromCode] = useState<string>("USD");
  const [toCode, setToCode] = useState<string>(localCurrency.code);
  const [amountStr, setAmountStr] = useState<string>("100");

  const amount = parseFloat(amountStr) || 0;
  const converted = convertCurrency(amount, fromCode, toCode);

  const fromCurr = SUPPORTED_CURRENCIES[fromCode] || SUPPORTED_CURRENCIES.USD;
  const toCurr = SUPPORTED_CURRENCIES[toCode] || SUPPORTED_CURRENCIES.USD;

  // Rate between the two
  const rateFromTo = convertCurrency(1, fromCode, toCode);
  const rateToFrom = convertCurrency(1, toCode, fromCode);

  // Swap direction (Local <-> International / Vice versa)
  const handleSwap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
    // Convert current converted value to new input
    setAmountStr(
      converted > 0
        ? (toCurr.rateToUSD > 50 ? Math.round(converted).toString() : converted.toFixed(2))
        : "100"
    );
  };

  const handleQuickConvert = (val: number, code: string) => {
    setFromCode(code);
    setAmountStr(val.toString());
  };

  return (
    <div className="relative inline-flex items-center">
      {/* 1. Main Currency Selector Pill */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-surface-container-lowest/80 backdrop-blur-md border border-surface-container-high/60 shadow-xs">
        {/* Quick Dropdown Menu */}
        <div className="flex items-center gap-1.5 px-2.5 py-1">
          <span className="relative flex items-center justify-center w-4.5 h-3 rounded-xs overflow-hidden border border-black/10 shadow-2xs shrink-0 bg-surface-container">
            <img
              src={`https://flagcdn.com/w40/${SUPPORTED_CURRENCIES[activeCurrency]?.countryCode || "us"}.png`}
              alt="Flag"
              className="w-full h-full object-cover"
            />
          </span>
          <select
            value={activeCurrency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            className="bg-transparent text-xs font-bold text-on-surface focus:outline-none cursor-pointer pr-1"
          >
            <optgroup label="International">
              <option value="USD">USD ($) • US Dollar</option>
              <option value="EUR">EUR (€) • Euro</option>
              <option value="GBP">GBP (£) • British Pound</option>
              <option value="CAD">CAD (CA$) • Canadian Dollar</option>
              <option value="AUD">AUD (AU$) • Australian Dollar</option>
              <option value="CHF">CHF (Fr) • Swiss Franc</option>
              <option value="SGD">SGD (SG$) • Singapore Dollar</option>
            </optgroup>
            <optgroup label={`Destination Local (${city || "Local"})`}>
              <option value={localCurrency.code}>
                {localCurrency.code} ({localCurrency.symbol}) • {localCurrency.name}
              </option>
            </optgroup>
            <optgroup label="Other Regional">
              <option value="JPY">JPY (¥) • Japanese Yen</option>
              <option value="IDR">IDR (Rp) • Indonesian Rupiah</option>
              <option value="AED">AED (AED) • UAE Dirham</option>
              <option value="PKR">PKR (Rs) • Pakistani Rupee</option>
              <option value="TRY">TRY (₺) • Turkish Lira</option>
              <option value="THB">THB (฿) • Thai Baht</option>
              <option value="SAR">SAR (SAR) • Saudi Riyal</option>
              <option value="INR">INR (₹) • Indian Rupee</option>
              <option value="CNY">CNY (¥) • Chinese Yuan</option>
            </optgroup>
          </select>
        </div>

        {/* Converter Open Button */}
        <button
          type="button"
          onClick={() => {
            // Pre-seed local and international currencies
            if (activeCurrency === localCurrency.code) {
              setFromCode(localCurrency.code);
              setToCode("USD");
            } else {
              setFromCode(activeCurrency);
              setToCode(localCurrency.code);
            }
            setIsOpen(!isOpen);
          }}
          className={`px-3 py-1.5 rounded-xl font-label-sm text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
            isOpen
              ? "bg-primary text-white shadow-primary/25"
              : "bg-surface-container-low hover:bg-surface-container text-primary"
          }`}
          title="Convert Local ⇄ International Currencies"
        >
          <span className="material-symbols-outlined text-[15px]">
            currency_exchange
          </span>
          {!compact && (
            <span>
              {isOpen ? "Close Converter" : "Local ⇄ International"}
            </span>
          )}
        </button>
      </div>

      {/* 2. Ethereal Currency Converter Dropdown Drawer */}
      {isOpen && (
        <>
          {/* Backdrop on mobile */}
          <div
            className="fixed inset-0 z-40 sm:hidden bg-black/20 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-full mt-2.5 z-50 w-80 sm:w-96 rounded-3xl bg-surface-container-lowest/95 backdrop-blur-2xl p-5 border border-surface-container-high/80 shadow-[0_20px_48px_-10px_rgba(70,72,212,0.2),0_8px_24px_-4px_rgba(0,0,0,0.08)] flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-surface-container-high/60">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-xs font-bold shadow-xs">
                  💱
                </div>
                <div>
                  <h4 className="font-title-sm text-sm font-bold text-on-surface">
                    Currency Converter
                  </h4>
                  <p className="text-[11px] text-on-surface-variant">
                    Local ({localCurrency.code}) ⇄ International ({fromCode !== localCurrency.code ? fromCode : toCode})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Live Exchange Rate Banner */}
            <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-primary-fixed/30 border border-primary/20 text-xs text-primary font-medium">
              <span>
                1 {fromCode} = {rateFromTo < 0.01 ? rateFromTo.toFixed(5) : rateFromTo.toLocaleString(undefined, { maximumFractionDigits: 3 })} {toCode}
              </span>
              <span className="text-[10px] text-outline">• Live peg</span>
            </div>

            {/* Conversion Inputs Section */}
            <div className="flex flex-col gap-3">
              {/* FROM Currency Block */}
              <div className="flex flex-col gap-1 p-3 rounded-2xl bg-surface-container-low/70 border border-surface-container-high/60">
                <div className="flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
                  <span>From: {fromCurr.name}</span>
                  <span>{fromCurr.code === localCurrency.code ? "📍 Local" : "🌐 International"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-primary">
                    {fromCurr.symbol}
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={amountStr}
                    onChange={(e) => setAmountStr(e.target.value)}
                    className="flex-1 bg-transparent font-title-md text-base font-bold text-on-surface focus:outline-none"
                    placeholder="0.00"
                  />
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="relative flex items-center justify-center w-5 h-3.5 rounded-xs overflow-hidden border border-black/10 shadow-2xs shrink-0 bg-surface-container">
                      <img
                        src={`https://flagcdn.com/w40/${fromCurr.countryCode}.png`}
                        alt={`${fromCurr.name} flag`}
                        className="w-full h-full object-cover"
                      />
                    </span>
                    <select
                      value={fromCode}
                      onChange={(e) => setFromCode(e.target.value)}
                      className="px-2 py-1 rounded-lg bg-surface-container-lowest font-bold text-xs text-on-surface border border-outline-variant/60 cursor-pointer"
                    >
                      {Object.values(SUPPORTED_CURRENCIES).map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code} - {c.name} ({c.symbol})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Swap Direction Button */}
              <div className="flex items-center justify-center -my-1.5 relative z-10">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="px-3 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Switch conversion direction (Local ⇄ International)"
                >
                  <span className="material-symbols-outlined text-[15px] rotate-90 sm:rotate-0">
                    swap_horiz
                  </span>
                  <span>Swap Direction</span>
                </button>
              </div>

              {/* TO Currency Block */}
              <div className="flex flex-col gap-1 p-3 rounded-2xl bg-surface-container-low/70 border border-surface-container-high/60">
                <div className="flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
                  <span>To: {toCurr.name}</span>
                  <span>{toCurr.code === localCurrency.code ? "📍 Local" : "🌐 International"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-secondary">
                    {toCurr.symbol}
                  </span>
                  <div className="flex-1 font-title-md text-base font-bold text-on-surface truncate">
                    {toCurr.rateToUSD > 50
                      ? Math.round(converted).toLocaleString()
                      : converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="relative flex items-center justify-center w-5 h-3.5 rounded-xs overflow-hidden border border-black/10 shadow-2xs shrink-0 bg-surface-container">
                      <img
                        src={`https://flagcdn.com/w40/${toCurr.countryCode}.png`}
                        alt={`${toCurr.name} flag`}
                        className="w-full h-full object-cover"
                      />
                    </span>
                    <select
                      value={toCode}
                      onChange={(e) => setToCode(e.target.value)}
                      className="px-2 py-1 rounded-lg bg-surface-container-lowest font-bold text-xs text-on-surface border border-outline-variant/60 cursor-pointer"
                    >
                      {Object.values(SUPPORTED_CURRENCIES).map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code} - {c.name} ({c.symbol})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Conversion Shortcuts */}
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="text-[11px] font-medium text-on-surface-variant">
                Quick Shortcuts:
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleQuickConvert(25, "USD")}
                  className="px-2 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-[11px] font-semibold text-on-surface-variant transition-colors cursor-pointer"
                >
                  $25 USD
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickConvert(100, "USD")}
                  className="px-2 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-[11px] font-semibold text-on-surface-variant transition-colors cursor-pointer"
                >
                  $100 USD
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickConvert(500, "USD")}
                  className="px-2 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-[11px] font-semibold text-on-surface-variant transition-colors cursor-pointer"
                >
                  $500 USD
                </button>
                {tripBudgetUSD && tripBudgetUSD > 0 && (
                  <button
                    type="button"
                    onClick={() => handleQuickConvert(tripBudgetUSD, "USD")}
                    className="px-2 py-1 rounded-lg bg-primary-fixed/40 hover:bg-primary-fixed text-[11px] font-bold text-primary transition-colors cursor-pointer"
                  >
                    Trip Budget (${tripBudgetUSD})
                  </button>
                )}
              </div>
            </div>

            {/* Apply as Active Display Currency Button */}
            <div className="pt-2 border-t border-surface-container-high/60 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onCurrencyChange(toCode);
                  setIsOpen(false);
                }}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-primary to-tertiary text-on-primary font-label-sm text-xs font-bold shadow-sm hover:shadow-md transition-all text-center cursor-pointer"
              >
                Set {toCode} as Display Currency
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
