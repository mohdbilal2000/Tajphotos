import type { FAQ } from "@/content/types";
import type { ThemeName } from "@/components/ui/Theme";

/**
 * Landing pages by where a traveller is flying from. Each one leads with an interest angle we can
 * genuinely serve (couples, heritage, photography), names the guide language we can arrange, and
 * links the tours and reading that fit. Nothing here says what a nationality is "like": it says
 * what we have built for someone starting from that country.
 */
export interface Market {
  slug: string;
  country: string;
  flag: string;
  /** "for Americans" style label used in titles. */
  demonym: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  image: string;
  theme: ThemeName;
  /** Guide language we can arrange, subject to availability. English is always available. */
  guideLanguage?: string;
  currency: "USD" | "EUR" | "GBP";
  whatChanges: string[];
  tours: string[];
  guides: string[];
  faqs: FAQ[];
}

const VISA = "India needs an e-Tourist Visa (US$25 for 30 days from July to March, US$10 April to June), applied for at indianvisaonline.gov.in at least 4 days ahead, plus the free e-Arrival card within 72 hours before landing.";

export const markets: Market[] = [
  {
    slug: "usa", country: "the USA", flag: "🇺🇸", demonym: "Americans",
    title: "Taj Mahal & Golden Triangle Tours for Americans",
    description: "Private Golden Triangle and Taj Mahal trips for couples and families flying from the USA: honeymoon routes, luxury sunrise tours and clear costs in USD.",
    eyebrow: "Planning from the USA", heading: "A first India trip, planned like a honeymoon",
    lead: "For couples on a first trip to India, often with ten days or fewer, we build the route around the Taj Mahal at sunrise, add Rajasthan's palaces if you want them, and quote everything in dollars with the costs spelled out.",
    image: "taj-mahal-sunrise-1", theme: "sandstone", currency: "USD",
    whatChanges: ["Prices are shown in USD by default.", "Nonstops to Delhi fly from New York JFK, Newark and San Francisco as of late 2026; most land between late evening and 3 AM, and your driver waits whatever the delay.", "Sockets are 230V Type C, D and M: bring an adapter, and leave single-voltage 110V appliances at home.", VISA, "Our reply window on WhatsApp (7 AM to 11 PM IST) overlaps the US morning and evening, so you can plan after work."],
    tours: ["golden-triangle-tour-7-days-with-udaipur", "taj-mahal-sunrise-luxury-tour-from-delhi", "taj-mahal-pre-wedding-photoshoot"],
    guides: ["flights-to-india-from-usa", "india-e-visa", "india-honeymoon-golden-triangle-itinerary", "india-trip-cost-from-usa", "india-travel-checklist-for-americans", "private-vs-group-golden-triangle-tour"],
    faqs: [
      { q: "How long should Americans plan for a first trip to India?", a: "Seven to ten days covers the Golden Triangle comfortably, and ten days adds Udaipur or Rajasthan without rushing. Because flights from the USA are long, many couples treat the first day as arrival and rest. Our itinerary guides show both lengths." },
      { q: "Can you quote the whole trip in US dollars?", a: "Yes. Every tour is custom-quoted, and the price is shown in USD on the site and in your quote. The final figure depends on your dates, group size and hotels, and we confirm it on WhatsApp before you pay anything." },
    ],
  },
  {
    slug: "uk", country: "the UK", flag: "🇬🇧", demonym: "British travellers",
    title: "Taj Mahal & Heritage Tours for British Travellers",
    description: "Private Delhi, Agra and Jaipur tours for travellers from the UK with a heritage and history focus: Mughal forts, the Raj-era capital and the 1857 story.",
    eyebrow: "Planning from the UK", heading: "Mughal India and the Raj, with a guide who knows both",
    lead: "For travellers from the UK, India's history is in part a shared one. We shape Delhi and Agra around the Mughal fortresses, Lutyens' Delhi and the 1857 uprising, led by a Government-licensed guide who is happy to go deep.",
    image: "delhi-red-fort-1", theme: "indigo", currency: "GBP",
    whatChanges: ["Prices can be shown in pounds from the currency selector.", "Sockets differ from UK Type G: bring an adapter (voltage matches, so no converter).", VISA, "The five-year e-Tourist Visa costs US$484 for UK passports, so most visitors take the 30-day version.", "Delhi is 4.5 to 5.5 hours ahead of the UK depending on the season, so early WhatsApp messages from you reach us in the afternoon."],
    tours: ["golden-triangle-tour-4-days", "delhi-full-day-city-tour", "agra-city-tour"],
    guides: ["india-trip-cost-from-uk", "india-travel-checklist-for-uk-travellers", "india-e-visa", "india-war-and-military-history-delhi-agra", "solo-golden-triangle-private-tour"],
    faqs: [
      { q: "Can you build a Delhi and Agra trip around history?", a: "Yes. A history-led route links the Red Fort, Humayun's Tomb, India Gate and the 1857 sites in Delhi with Agra Fort and the Taj Mahal. Tell us how deep you want to go, and we match you with a Government-licensed guide comfortable with political and military history." },
      { q: "Do I need a visa for India as a UK passport holder?", a: "Yes. UK passport holders apply online for the e-Tourist Visa: US$25 for 30 days from July to March, US$10 from April to June, and US$484 for five years. Apply only at indianvisaonline.gov.in at least 4 days before you fly, and file the free e-Arrival card within 72 hours before landing." },
    ],
  },
  {
    slug: "germany", country: "Germany", flag: "🇩🇪", demonym: "German-speaking travellers",
    title: "Taj Mahal & History Tours with German-Speaking Guides",
    description: "Private India tours with German-speaking licensed guides on request: Mughal architecture, Delhi's 1857 and world-war history, and the Taj Mahal at sunrise.",
    eyebrow: "Planning from Germany, Austria or Switzerland", heading: "Architecture and history, in German if you prefer",
    lead: "We can arrange a licensed German-speaking guide, who also speaks English, subject to availability. The routes lean on what a history traveller wants: Mughal military architecture, the 1857 uprising, the First and Second World War memorials, and the story behind the Taj Mahal.",
    image: "agra-fort-1", theme: "studio", guideLanguage: "German", currency: "EUR",
    whatChanges: ["A German-speaking licensed guide is available on request, from ₹6,000 a day (about US$63), subject to availability. Book early in peak season.", "Prices can be shown in euros from the currency selector.", "Sockets are 230V, like at home, but the shape differs: bring an adapter.", VISA],
    tours: ["golden-triangle-tour-4-days", "agra-city-tour", "delhi-full-day-city-tour"],
    guides: ["india-e-visa", "private-vs-group-golden-triangle-tour", "private-driver-india-questions-before-you-pay", "india-war-and-military-history-delhi-agra"],
    faqs: [
      { q: "Can I book a German-speaking guide in India?", a: "Yes, subject to availability. We arrange licensed German-speaking guides, who also speak English, and languages other than English start from ₹6,000 a day. German guides are a small pool, so give us your dates as early as you can." },
      { q: "Was kostet das Indien-Visum für deutsche Staatsbürger?", a: "The 30-day e-Tourist Visa costs US$25 for arrivals from July to March and US$10 from April to June, applied for only at indianvisaonline.gov.in at least 4 days before arrival; the five-year version is US$200 for German passports. Within 72 hours before landing you also file the free e-Arrival card online." },
      { q: "How do we pay, and in which currency?", a: "A written quote comes first, in US dollars with an indicative euro figure, listing every inclusion. A card deposit of about 20% confirms the booking, the balance is paid on arrival by card or cash, and no Indian bank transfer is needed. Cancellation is free up to 48 hours before the tour starts." },
      { q: "Which sites cover India's war history?", a: "Delhi has the Red Fort and the 1857 sites, India Gate and the National War Memorial, and the Delhi War Cemetery; Agra has Agra Fort, and the Taj Mahal's wartime camouflage is a story in itself. Our war-history guide lays out the route." },
    ],
  },
  {
    slug: "france", country: "France", flag: "🇫🇷", demonym: "French-speaking travellers",
    title: "Taj Mahal & Rajasthan Tours with French-Speaking Guides",
    description: "Private India tours with French-speaking licensed guides on request: Mughal architecture, Jaipur's craft traditions, Udaipur's palaces and the Taj Mahal.",
    eyebrow: "Planning from France, Belgium or Switzerland", heading: "Palaces, craft and architecture, in French if you prefer",
    lead: "We can arrange a licensed French-speaking guide, who also speaks English, subject to availability. Routes lean on architecture and craft: pietra dura at the Taj Mahal, Jaipur's block-printing and jewellery lanes, and Udaipur's lake palaces.",
    image: "udaipur-lake-pichola-1", theme: "rose", guideLanguage: "French", currency: "EUR",
    whatChanges: ["A French-speaking licensed guide is available on request, from ₹6,000 a day (about US$63), subject to availability.", "Prices can be shown in euros from the currency selector.", "Sockets are 230V Type C, D and M; French Type E plugs usually need an adapter.", VISA],
    tours: ["golden-triangle-tour-7-days-with-udaipur", "jaipur-jodhpur-udaipur-tour", "taj-mahal-moonlight-tour"],
    guides: ["india-e-visa", "jaipur-in-2-days", "udaipur-in-3-days", "where-to-stay-in-agra"],
    faqs: [
      { q: "Est-il possible d'avoir un guide francophone ?", a: "Yes, subject to availability. We arrange licensed French-speaking guides, who also speak English, from ₹6,000 a day. The French-speaking pool is small, so send your dates early. The site can also be read in French with the language selector at the top right." },
      { q: "Combien coûte le visa indien pour les Français ?", a: "The 30-day e-Tourist Visa is US$25 for arrivals from July to March and US$10 from April to June, applied for only at indianvisaonline.gov.in at least 4 days ahead; the five-year version is US$200 for French passports. A free e-Arrival card is filed online within 72 hours before landing. Steps are in our e-Visa guide." },
      { q: "How does payment work from France?", a: "You confirm with a small card deposit, about 20%, and settle the rest in India by card or cash. Prices can be shown in euros with the currency selector, and the written quote names the hotels and every inclusion, so nothing is added later." },
      { q: "What suits a craft and architecture trip?", a: "Agra for Mughal inlay and marble work, Jaipur for textiles, jewellery and block-printing workshops, and Udaipur for miniature painting and palace architecture. A seven-day Golden Triangle with Udaipur covers all three." },
    ],
  },
  {
    slug: "spain", country: "Spain", flag: "🇪🇸", demonym: "Spanish-speaking travellers",
    title: "Taj Mahal & Mughal Architecture Tours in Spanish",
    description: "Private India tours with Spanish-speaking licensed guides on request: Mughal and Islamic architecture, the Taj Mahal at sunrise, Fatehpur Sikri and Jaipur.",
    eyebrow: "Planning from Spain", heading: "Islamic architecture, a world away from Andalusia",
    lead: "If you know the Alhambra, Mughal architecture makes a rewarding comparison: courtyards, water gardens and geometry on a different scale. We can arrange a licensed Spanish-speaking guide, who also speaks English, subject to availability.",
    image: "agra-fatehpur-sikri-1", theme: "palace", guideLanguage: "Spanish", currency: "EUR",
    whatChanges: ["A Spanish-speaking licensed guide is available on request, from ₹6,000 a day (about US$63), subject to availability.", "Prices can be shown in euros from the currency selector.", "Sockets are 230V Type C, D and M; Europlugs often fit, but bring an adapter to be safe.", VISA],
    tours: ["agra-city-tour", "golden-triangle-tour-4-days", "taj-mahal-sunrise-tour-with-photographer"],
    guides: ["agra-fort-vs-red-fort", "fatehpur-sikri-guide", "taj-mahal-best-photo-spots", "best-time-to-visit-taj-mahal"],
    faqs: [
      { q: "¿Hay guías en español?", a: "Yes, subject to availability. We arrange licensed Spanish-speaking guides, who also speak English, from ₹6,000 a day. Spanish-speaking guides are a small pool, so share your dates early. The site can be read in Spanish with the language selector at the top right." },
      { q: "Which monuments compare with Spain's Islamic heritage?", a: "The Taj Mahal and Agra Fort for Mughal marble and red sandstone, Fatehpur Sikri for courtyards and water planning, and Humayun's Tomb in Delhi as the precursor to the Taj Mahal. A guide can draw the comparisons if you ask." },
    ],
  },
  {
    slug: "mexico", country: "Mexico", flag: "🇲🇽", demonym: "Mexican travellers",
    title: "Taj Mahal Photography Tours with Spanish-Speaking Guides",
    description: "Photography-led India tours with Spanish-speaking guides on request: Taj Mahal sunrise, Jaipur and Udaipur, with an authorised photographer.",
    eyebrow: "Planning from Mexico", heading: "A photographer's route, planned around the light",
    lead: "Our photography itineraries put the golden hours first: the Taj Mahal at sunrise, Hawa Mahal in the morning, Lake Pichola at sunset. A Government-authorised photographer can join you, and a licensed Spanish-speaking guide, who also speaks English, can be arranged subject to availability.",
    image: "jaipur-hawa-mahal-1", theme: "studio", guideLanguage: "Spanish", currency: "USD",
    whatChanges: ["A Spanish-speaking licensed guide is available on request, from ₹6,000 a day (about US$63), subject to availability.", "Prices are shown in US dollars by default.", "Sockets are 230V Type C, D and M; Mexican 120V plugs need an adapter and a voltage check for chargers.", VISA],
    tours: ["taj-mahal-guided-tour-with-photographer", "taj-mahal-solo-portrait-photoshoot", "golden-triangle-tour-7-days-with-udaipur"],
    guides: ["india-photography-itinerary-taj-jaipur-udaipur", "taj-mahal-best-photo-spots", "taj-mahal-camera-rules", "taj-mahal-sunrise-vs-sunset"],
    faqs: [
      { q: "Can you plan a trip around photography?", a: "Yes. We build each day around the best light, include time at the vantage points, and can add a Government-authorised photographer for portraits. Our photography itinerary guide shows a seven-day route through Agra, Jaipur and Udaipur." },
      { q: "¿Se puede leer el sitio en español?", a: "Yes: use the language selector at the top right of any page. It is machine translation, so for anything important confirm details with us on WhatsApp." },
    ],
  },
  {
    slug: "australia", country: "Australia", flag: "🇦🇺", demonym: "Australians",
    title: "Golden Triangle & Rajasthan Tours for Australians",
    description: "Private India tours for couples and small groups flying from Australia: Golden Triangle, Udaipur and Ranthambore routes, with clear costs and flexible length.",
    eyebrow: "Planning from Australia", heading: "Ten days, two weeks or a long weekend: your call",
    lead: "From Australia the flight is long, so the route should earn it. We plan Golden Triangle trips with Udaipur or Ranthambore's tigers, at a pace that leaves room for rest, and we quote in the currency you prefer.",
    image: "udaipur-city-palace-1", theme: "lake", currency: "USD",
    whatChanges: ["Prices are shown in USD by default and can be switched from the currency selector.", "Sockets are 230V Type C, D and M: the Australian Type I plug needs an adapter.", VISA, "Delhi is 4.5 to 5.5 hours behind eastern Australia, so your evening is our morning."],
    tours: ["golden-triangle-tour-7-days-with-udaipur", "golden-triangle-tour-6-days-with-ranthambore", "jaipur-jodhpur-udaipur-tour"],
    guides: ["10-day-india-itinerary-for-couples", "best-time-for-honeymoon-in-india", "ranthambore-safari-zones-booking", "india-travel-checklist-for-americans"],
    faqs: [
      { q: "How long should Australians plan for India?", a: "Ten days is the usual minimum to make the flight worthwhile: Delhi, Agra, Jaipur and Udaipur with rest built in. Two weeks adds Jodhpur or Ranthambore. Shorter trips work if you accept fewer cities." },
      { q: "What is the best season to visit from Australia?", a: "October to March is cool and dry, which also lines up with the Australian summer holidays. It is peak season, so book hotels early. April to June is very hot and July to September is monsoon." },
    ],
  },
];

export const getMarket = (slug: string) => markets.find((m) => m.slug === slug);
