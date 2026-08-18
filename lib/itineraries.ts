import type { Purpose, Style } from "./travel";

export type SavedItinerary = {
  id: string;
  createdAt: string;
  date: string;
  time: string;
  purpose: Purpose;
  style: Style;
  stopNames: string[];
  walkMinutes: number;
  busMinutes: number;
  totalMinutes: number;
};

const KEY = "travel_itineraries";

export function getItineraries(): SavedItinerary[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedItinerary[]) : [];
  } catch {
    return [];
  }
}

export function saveItinerary(itinerary: Omit<SavedItinerary, "id" | "createdAt">): SavedItinerary[] {
  const current = getItineraries();
  const saved: SavedItinerary = {
    ...itinerary,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };
  const next = [saved, ...current];
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function removeItinerary(id: string): SavedItinerary[] {
  const next = getItineraries().filter((it) => it.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
