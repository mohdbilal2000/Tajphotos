import type { ImageId } from "@/content/types";

/**
 * The homepage stories. Every line restates a fact already published on the linked page; every
 * `cta` goes to a real page. Add a story or slide here and the viewer picks it up.
 */
export interface StorySlide { image: ImageId; text: string; cta: { label: string; href: string } }
export interface Story { key: string; label: string; cover: ImageId; slides: StorySlide[] }

export const stories: Story[] = [
  { key: "taj-mahal", label: "Taj Mahal", cover: "taj-mahal-sunrise-1", slides: [
    { image: "taj-mahal-sunrise-1", text: "The gate opens before the sun does. First light is the quietest hour.", cta: { label: "Sunrise tour", href: "/tours/taj-mahal-sunrise-tour-from-delhi" } },
    { image: "taj-mahal-wide-1", text: "The front-on frame at the reflecting pool, and where to stand for it.", cta: { label: "Best photo spots", href: "/guides/taj-mahal-best-photo-spots" } },
    { image: "taj-mahal-mist-1", text: "Across the Yamuna from Mehtab Bagh as the light softens.", cta: { label: "Mehtab Bagh guide", href: "/guides/mehtab-bagh-taj-mahal-view" } },
  ] },
  { key: "photography", label: "Photography", cover: "taj-photoshoot-couple-1", slides: [
    { image: "taj-photoshoot-couple-1", text: "A Government-authorised photographer walks with you at the Taj Mahal.", cta: { label: "Taj Mahal photoshoot", href: "/tours/taj-mahal-photoshoot" } },
    { image: "taj-photoshoot-dance-1", text: "Natural, unhurried portraits, edited and delivered afterwards.", cta: { label: "Pre-wedding shoot", href: "/tours/taj-mahal-pre-wedding-photoshoot" } },
    { image: "taj-photoshoot-lehenga-1", text: "Bring an outfit you love. We find the light that suits it.", cta: { label: "Solo portrait", href: "/tours/taj-mahal-solo-portrait-photoshoot" } },
  ] },
  { key: "couples", label: "Couples", cover: "taj-photoshoot-proposal-1", slides: [
    { image: "taj-photoshoot-proposal-1", text: "Proposing at the reflecting pool? We plan the moment with you.", cta: { label: "Proposal guide", href: "/guides/taj-mahal-proposal-guide" } },
    { image: "taj-photoshoot-arch-1", text: "A quiet walk through a sandstone arch, reflected after rain.", cta: { label: "Couple photoshoot", href: "/tours/taj-mahal-pre-wedding-photoshoot" } },
    { image: "taj-photoshoot-steps-1", text: "A week that takes it slowly: Delhi, Agra, Jaipur and the lakes.", cta: { label: "Honeymoon itinerary", href: "/guides/india-honeymoon-golden-triangle-itinerary" } },
  ] },
  { key: "agra", label: "Agra", cover: "agra-fort-1", slides: [
    { image: "agra-fort-1", text: "Agra Fort, the red sandstone fortress above the river.", cta: { label: "Agra guide", href: "/destinations/agra" } },
    { image: "agra-itimad-1", text: "Itimad-ud-Daulah, the jewel box that came before the Taj.", cta: { label: "Agra in one day", href: "/guides/agra-in-one-day" } },
    { image: "agra-fatehpur-sikri-1", text: "Fatehpur Sikri, Akbar's abandoned capital, a stop on the road to Jaipur.", cta: { label: "Fatehpur Sikri", href: "/guides/fatehpur-sikri-guide" } },
  ] },
  { key: "delhi", label: "Delhi", cover: "delhi-humayun-tomb-1", slides: [
    { image: "delhi-humayun-tomb-1", text: "Humayun's Tomb, often called the blueprint for the Taj.", cta: { label: "Delhi guide", href: "/destinations/delhi" } },
    { image: "delhi-red-fort-1", text: "The Red Fort, the Mughal capital's palace-fortress.", cta: { label: "Delhi day tour", href: "/tours/delhi-full-day-city-tour" } },
    { image: "delhi-india-gate-1", text: "India Gate, the war memorial arch at the heart of New Delhi.", cta: { label: "History sites", href: "/guides/india-war-and-military-history-delhi-agra" } },
  ] },
  { key: "jaipur", label: "Jaipur", cover: "jaipur-hawa-mahal-1", slides: [
    { image: "jaipur-hawa-mahal-1", text: "Hawa Mahal, the Palace of Winds, best at first light.", cta: { label: "Jaipur guide", href: "/destinations/jaipur" } },
    { image: "jaipur-amber-fort-1", text: "Amber Fort above the hills, reached by jeep.", cta: { label: "Amber Fort tips", href: "/guides/amber-fort-tips" } },
    { image: "jaipur-jal-mahal-1", text: "Jal Mahal at sunset, floating on its lake.", cta: { label: "Jaipur city tour", href: "/tours/jaipur-full-day-city-tour" } },
  ] },
  { key: "udaipur", label: "Udaipur", cover: "udaipur-lake-pichola-1", slides: [
    { image: "udaipur-lake-pichola-1", text: "Lake Pichola, the Rajasthan extension people wish they had planned.", cta: { label: "Udaipur guide", href: "/destinations/udaipur" } },
    { image: "udaipur-city-palace-1", text: "The City Palace above the water.", cta: { label: "Udaipur in 3 days", href: "/guides/udaipur-in-3-days" } },
    { image: "udaipur-jag-mandir-1", text: "Jag Mandir, a palace on its own island.", cta: { label: "Udaipur city tour", href: "/tours/udaipur-city-tour" } },
  ] },
  { key: "history", label: "History", cover: "delhi-red-fort-1", slides: [
    { image: "delhi-red-fort-1", text: "Mughal forts, the 1857 uprising and the world wars, in one route.", cta: { label: "War and history sites", href: "/guides/india-war-and-military-history-delhi-agra" } },
    { image: "taj-mahal-couple-1", text: "The window view of the Taj from Agra Fort, said to be Shah Jahan's.", cta: { label: "Agra Fort vs Red Fort", href: "/guides/agra-fort-vs-red-fort" } },
  ] },
  { key: "last-minute", label: "Last-minute", cover: "india-private-car-1", slides: [
    { image: "india-private-car-1", text: "Landing in a day or two? We take late bookings, subject to availability.", cta: { label: "Last-minute tour", href: "/tours/last-minute-golden-triangle-tour" } },
    { image: "taj-mahal-sunrise-2", text: "A licensed guide, a professional driver and the hotels, arranged fast.", cta: { label: "Booking guide", href: "/guides/last-minute-golden-triangle-booking" } },
  ] },
];
