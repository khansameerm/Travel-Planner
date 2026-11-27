export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  rateToUSD: number; // 1 USD = rateToUSD in target currency
  flag: string;
  countryCode: string; // ISO 3166-1 alpha-2 code for flag image (flagcdn)
  isInternational?: boolean;
}

export const SUPPORTED_CURRENCIES: Record<string, CurrencyInfo> = {
  USD: { code: "USD", name: "US Dollar", symbol: "$", rateToUSD: 1.0, flag: "🇺🇸", countryCode: "us", isInternational: true },
  PKR: { code: "PKR", name: "Pakistani Rupee", symbol: "Rs", rateToUSD: 278.5, flag: "🇵🇰", countryCode: "pk" },
  EUR: { code: "EUR", name: "Euro", symbol: "€", rateToUSD: 0.95, flag: "🇪🇺", countryCode: "eu", isInternational: true },
  GBP: { code: "GBP", name: "British Pound", symbol: "£", rateToUSD: 0.79, flag: "🇬🇧", countryCode: "gb", isInternational: true },
  AED: { code: "AED", name: "UAE Dirham", symbol: "AED", rateToUSD: 3.67, flag: "🇦🇪", countryCode: "ae" },
  SAR: { code: "SAR", name: "Saudi Riyal", symbol: "SAR", rateToUSD: 3.75, flag: "🇸🇦", countryCode: "sa" },
  JPY: { code: "JPY", name: "Japanese Yen", symbol: "¥", rateToUSD: 154.5, flag: "🇯🇵", countryCode: "jp" },
  CAD: { code: "CAD", name: "Canadian Dollar", symbol: "CA$", rateToUSD: 1.41, flag: "🇨🇦", countryCode: "ca", isInternational: true },
  AUD: { code: "AUD", name: "Australian Dollar", symbol: "AU$", rateToUSD: 1.54, flag: "🇦🇺", countryCode: "au", isInternational: true },
  CHF: { code: "CHF", name: "Swiss Franc", symbol: "CHF", rateToUSD: 0.88, flag: "🇨🇭", countryCode: "ch", isInternational: true },
  TRY: { code: "TRY", name: "Turkish Lira", symbol: "₺", rateToUSD: 34.8, flag: "🇹🇷", countryCode: "tr" },
  THB: { code: "THB", name: "Thai Baht", symbol: "฿", rateToUSD: 34.5, flag: "🇹🇭", countryCode: "th" },
  SGD: { code: "SGD", name: "Singapore Dollar", symbol: "SG$", rateToUSD: 1.34, flag: "🇸🇬", countryCode: "sg", isInternational: true },
  INR: { code: "INR", name: "Indian Rupee", symbol: "₹", rateToUSD: 84.5, flag: "🇮🇳", countryCode: "in" },
  IDR: { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", rateToUSD: 15950, flag: "🇮🇩", countryCode: "id" },
  CNY: { code: "CNY", name: "Chinese Yuan", symbol: "¥", rateToUSD: 7.24, flag: "🇨🇳", countryCode: "cn" },
  MYR: { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", rateToUSD: 4.45, flag: "🇲🇾", countryCode: "my" },
  QAR: { code: "QAR", name: "Qatari Riyal", symbol: "QAR", rateToUSD: 3.64, flag: "🇶🇦", countryCode: "qa" },
};

export const INTERNATIONAL_CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD", "CHF", "SGD"];

export function getLocalCurrencyForCity(city: string): CurrencyInfo {
  const c = (city || "").toLowerCase();
  if (c.includes("japan") || c.includes("kyoto") || c.includes("tokyo") || c.includes("osaka")) return SUPPORTED_CURRENCIES.JPY;
  if (c.includes("france") || c.includes("paris") || c.includes("italy") || c.includes("rome") || c.includes("spain") || c.includes("barcelona") || c.includes("germany") || c.includes("berlin") || c.includes("amsterdam") || c.includes("greece") || c.includes("santorini") || c.includes("positano")) return SUPPORTED_CURRENCIES.EUR;
  if (c.includes("uk") || c.includes("united kingdom") || c.includes("london") || c.includes("scotland") || c.includes("edinburgh")) return SUPPORTED_CURRENCIES.GBP;
  if (c.includes("bali") || c.includes("indonesia") || c.includes("jakarta") || c.includes("ubud")) return SUPPORTED_CURRENCIES.IDR;
  if (c.includes("dubai") || c.includes("uae") || c.includes("abu dhabi") || c.includes("emirates")) return SUPPORTED_CURRENCIES.AED;
  if (c.includes("pakistan") || c.includes("lahore") || c.includes("karachi") || c.includes("islamabad") || c.includes("rawalpindi")) return SUPPORTED_CURRENCIES.PKR;
  if (c.includes("thailand") || c.includes("bangkok") || c.includes("phuket") || c.includes("chiang mai")) return SUPPORTED_CURRENCIES.THB;
  if (c.includes("turkey") || c.includes("istanbul") || c.includes("cappadocia") || c.includes("antalya")) return SUPPORTED_CURRENCIES.TRY;
  if (c.includes("australia") || c.includes("sydney") || c.includes("melbourne") || c.includes("brisbane")) return SUPPORTED_CURRENCIES.AUD;
  if (c.includes("canada") || c.includes("toronto") || c.includes("vancouver") || c.includes("montreal")) return SUPPORTED_CURRENCIES.CAD;
  if (c.includes("switzerland") || c.includes("zurich") || c.includes("geneva") || c.includes("lucerne")) return SUPPORTED_CURRENCIES.CHF;
  if (c.includes("singapore")) return SUPPORTED_CURRENCIES.SGD;
  if (c.includes("saudi") || c.includes("riyadh") || c.includes("jeddah") || c.includes("makkah") || c.includes("medina")) return SUPPORTED_CURRENCIES.SAR;
  if (c.includes("india") || c.includes("delhi") || c.includes("mumbai") || c.includes("goa") || c.includes("jaipur")) return SUPPORTED_CURRENCIES.INR;
  if (c.includes("china") || c.includes("beijing") || c.includes("shanghai") || c.includes("hong kong")) return SUPPORTED_CURRENCIES.CNY;
  if (c.includes("iceland") || c.includes("reykjavik")) return SUPPORTED_CURRENCIES.EUR;
  return SUPPORTED_CURRENCIES.USD;
}

export function convertCurrency(
  amount: number,
  fromCode: string,
  toCode: string
): number {
  if (fromCode === toCode) return amount;
  const from = SUPPORTED_CURRENCIES[fromCode] || SUPPORTED_CURRENCIES.USD;
  const to = SUPPORTED_CURRENCIES[toCode] || SUPPORTED_CURRENCIES.USD;
  // Convert fromCode -> USD -> toCode
  const inUSD = amount / from.rateToUSD;
  const inTarget = inUSD * to.rateToUSD;
  return inTarget;
}

export function formatCurrencyAmount(
  amount: number,
  code: string,
  options: { maximumFractionDigits?: number; compact?: boolean } = {}
): string {
  const curr = SUPPORTED_CURRENCIES[code] || SUPPORTED_CURRENCIES.USD;
  const isHighDenom = curr.rateToUSD > 50; // JPY, IDR, PKR, etc.

  if (options.compact && amount >= 1000000) {
    return `${curr.symbol}${(amount / 1000000).toFixed(1)}M ${curr.code}`;
  }

  const maxDecimals =
    options.maximumFractionDigits !== undefined
      ? Math.max(0, options.maximumFractionDigits)
      : isHighDenom
      ? 0
      : 2;
  const minDecimals = Math.min(
    maxDecimals,
    isHighDenom ? 0 : amount % 1 === 0 ? 0 : 2
  );

  const formattedNum = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: minDecimals,
    maximumFractionDigits: maxDecimals,
  }).format(amount);

  const separator = curr.symbol.length > 1 ? " " : "";
  return `${curr.symbol}${separator}${formattedNum} ${curr.code}`;
}
