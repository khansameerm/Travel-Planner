export interface TimeSlot {
  activity: string;
  location: string;
  lat: number;
  lng: number;
  est_cost_usd?: number;
  image?: string;
}

export interface Day {
  day: number;
  morning: TimeSlot;
  afternoon: TimeSlot;
  evening: TimeSlot;
}

export interface Itinerary {
  city: string;
  days: Day[];
  startDate?: string;
  endDate?: string;
  estimated_budget_usd?: number;
  predicted_ml_breakdown?: any;
  is_offline?: boolean;
}

export interface SavedTrip {
  id: string;
  city: string;
  days: number;
  interests: string[];
  itinerary: Itinerary;
  createdAt: string;
}
