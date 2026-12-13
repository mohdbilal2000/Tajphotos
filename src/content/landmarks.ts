import type { ImageId } from "@/content/types";
import { tajMahal } from "@/content/facts";

/**
 * Landmarks shown on the Atlas when you zoom in. Coordinates are the standard published positions of
 * each monument; `note` only repeats facts published elsewhere on the site.
 */
export interface Landmark { star?: boolean; key: string; name: string; city: string; lat: number; lng: number; image: ImageId; href: string; note?: string }

export const landmarks: Landmark[] = [
  { star: true, key: "taj-mahal", name: "Taj Mahal", city: "agra", lat: 27.1751, lng: 78.0421, image: "taj-mahal-sunrise-1", href: "/guides/taj-mahal-tickets", note: `${tajMahal.hours}. Closed every ${tajMahal.closedDay}.` },
  { key: "agra-fort", name: "Agra Fort", city: "agra", lat: 27.1795, lng: 78.0211, image: "agra-fort-1", href: "/guides/agra-fort-vs-red-fort" },
  { key: "mehtab-bagh", name: "Mehtab Bagh", city: "agra", lat: 27.1797, lng: 78.0434, image: "taj-mahal-mist-1", href: "/guides/mehtab-bagh-taj-mahal-view", note: "The garden across the Yamuna, for the Taj at sunset." },
  { key: "itimad-ud-daulah", name: "Itimad-ud-Daulah", city: "agra", lat: 27.1925, lng: 78.031, image: "agra-itimad-1", href: "/destinations/agra" },
  { key: "fatehpur-sikri", name: "Fatehpur Sikri", city: "fatehpur-sikri", lat: 27.094, lng: 77.6611, image: "agra-fatehpur-sikri-1", href: "/guides/fatehpur-sikri-guide" },
  { star: true, key: "red-fort", name: "Red Fort", city: "delhi", lat: 28.6562, lng: 77.241, image: "delhi-red-fort-1", href: "/guides/agra-fort-vs-red-fort" },
  { key: "humayuns-tomb", name: "Humayun's Tomb", city: "delhi", lat: 28.5933, lng: 77.2507, image: "delhi-humayun-tomb-1", href: "/destinations/delhi" },
  { key: "india-gate", name: "India Gate", city: "delhi", lat: 28.6129, lng: 77.2295, image: "delhi-india-gate-1", href: "/guides/india-war-and-military-history-delhi-agra" },
  { key: "qutub-minar", name: "Qutub Minar", city: "delhi", lat: 28.5245, lng: 77.1855, image: "delhi-qutub-minar-1", href: "/destinations/delhi" },
  { star: true, key: "hawa-mahal", name: "Hawa Mahal", city: "jaipur", lat: 26.9239, lng: 75.8267, image: "jaipur-hawa-mahal-1", href: "/destinations/jaipur" },
  { key: "city-palace-jaipur", name: "City Palace", city: "jaipur", lat: 26.9258, lng: 75.8237, image: "jaipur-city-palace-1", href: "/destinations/jaipur" },
  { star: true, key: "amber-fort", name: "Amber Fort", city: "jaipur", lat: 26.9855, lng: 75.8513, image: "jaipur-amber-fort-1", href: "/guides/amber-fort-tips" },
  { key: "jal-mahal", name: "Jal Mahal", city: "jaipur", lat: 26.9535, lng: 75.846, image: "jaipur-jal-mahal-1", href: "/destinations/jaipur" },
  { key: "ranthambore", name: "Ranthambore", city: "ranthambore", lat: 26.0173, lng: 76.5026, image: "ranthambore-tiger-1", href: "/guides/ranthambore-safari-zones-booking" },
  { key: "mehrangarh", name: "Mehrangarh Fort", city: "jodhpur", lat: 26.298, lng: 73.0184, image: "jodhpur-blue-city-1", href: "/tours/jaipur-jodhpur-udaipur-tour" },
  { star: true, key: "city-palace-udaipur", name: "City Palace", city: "udaipur", lat: 24.5764, lng: 73.6835, image: "udaipur-city-palace-1", href: "/guides/udaipur-in-3-days" },
  { key: "jag-mandir", name: "Jag Mandir", city: "udaipur", lat: 24.5679, lng: 73.6798, image: "udaipur-jag-mandir-1", href: "/destinations/udaipur" },
];
