export interface Destination {
  city: string;
  country: string;
  region: string;
  matchScore: number;
  desc: string;
  image: string;
  tags: string[];
  budgets: string[];
  travelers: string;
  climate: string;
  spendVector: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export type CurrencyType = "USD" | "EUR" | "GBP" | "JPY";
