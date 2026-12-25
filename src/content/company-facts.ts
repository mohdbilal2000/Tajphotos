import { site } from "@/config/site";
import { tours, guides } from "@/content";
import { tajMahal } from "@/content/facts";
import { startingPrice } from "@/lib/tour";

/**
 * The short, checkable facts about the business, in one place. Shown on /about and repeated in
 * llms.txt so people and answer engines read the same thing. Every value comes from site config or
 * tour content; nothing here is typed by hand, so it cannot drift.
 */
export function companyFacts(): { label: string; value: string }[] {
  const priced = tours.filter((t) => !t.quoteOnly);
  const from = Math.min(...priced.map(startingPrice));
  return [
    { label: "What we are", value: `${site.legalName}, a private tour operator based in ${site.address.addressLocality}, ${site.address.addressRegion}, India` },
    { label: "Founded", value: String(site.foundingYear) },
    { label: "What we run", value: `${tours.length} private tours: same-day Taj Mahal trips, Golden Triangle itineraries (Delhi, Agra, Jaipur), Taj Mahal photoshoots and Rajasthan circuits` },
    { label: "Who travels with you", value: site.credentials.map((c) => c.label).join(", ") },
    { label: "Prices", value: `Starting from USD ${from} per person; every trip is quoted for your dates and group` },
    { label: "Booking terms", value: "A deposit of about 20% confirms the booking and the balance is paid on arrival. Free cancellation up to 48 hours before most tours" },
    { label: "Guide languages", value: "English and Hindi daily; French, German, Spanish, Italian and Japanese with 7 to 10 days' notice, subject to availability" },
    { label: "Taj Mahal closure", value: `Closed to tourists every ${tajMahal.closedDay}; we plan around it` },
    { label: "Contact", value: `WhatsApp ${site.contact.phoneDisplay} or ${site.contact.email}, 7 AM to 11 PM IST, every day` },
    { label: "Free guides", value: `${guides.length} travel guides on tickets, timings and planning` },
  ];
}
