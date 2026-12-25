import { site } from "@/config/site";
import { tours, destinations, guides } from "@/content";
import { absoluteUrl } from "@/lib/utils";
import { companyFacts } from "@/content/company-facts";
import { startingPrice } from "@/lib/tour";

/**
 * llms.txt — a curated, plain-text map of the site for LLM crawlers and agents (llmstxt.org).
 * Kept short: title, one-line description, then grouped links with one-line summaries.
 */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is an Agra-based tour operator running private Golden Triangle tours (Delhi–Agra–Jaipur), same-day Taj Mahal tours from Delhi, Taj Mahal photography experiences, and custom Rajasthan itineraries (Udaipur, Jodhpur, Ranthambore). Prices are per person in USD; enquiries are answered on WhatsApp (${site.contact.phoneDisplay}) and email (${site.contact.email}).`,
    "",
    "## Key facts",
    ...companyFacts().map((f) => `- ${f.label}: ${f.value}`),
    "",
    "A Markdown copy of any tour, guide or destination page is available by adding .md to its URL.",
    "",
    "## Tours",
    ...tours.map((t) => `- [${t.title}](${absoluteUrl(`/tours/${t.slug}`)}): ${t.summary} ${t.quoteOnly ? "Price: custom quote on WhatsApp." : `Starting from USD ${startingPrice(t)}; custom-quoted for your dates and group.`}`),
    "",
    "## Stays & services",
    `- [Where you stay](${absoluteUrl("/stays")}): The palace, heritage and modern luxury hotels we book across Agra, Delhi, Jaipur, Udaipur, Jodhpur and Ranthambore, with what each building actually is.`,
    `- [Services & availability](${absoluteUrl("/services")}): Private cars and chauffeurs, the Gatimaan Express, licensed guides by language, Taj Mahal sunrise and night-viewing access, photography, accessibility, each with the lead time we need and the days it is genuinely available.`,
    "",
    "## Destinations",
    ...destinations.map((d) => `- [${d.title}](${absoluteUrl(`/destinations/${d.slug}`)}): ${d.summary}`),
    "",
    "## Travel guides",
    ...guides.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.summary}`),
    "",
    "## Company",
    `- [About & team](${absoluteUrl("/about")}): Who we are and how we work: a new (2026) Agra travel company using Government-licensed guides, professional drivers and Government-authorised photographers.`,
    `- [Contact](${absoluteUrl("/contact")}): WhatsApp, phone and email.`,
    `- [Plan my trip](${absoluteUrl("/plan-my-trip")}): Custom itinerary enquiry form.`,
    `- [FAQ](${absoluteUrl("/faq")}): Answers on tickets, timings, safety, payments and cancellations.`,
    `- [Reviews](${absoluteUrl("/reviews")}): Traveller reviews, published unedited as they arrive (the business launched in 2026).`,
    "",
    "## Optional",
    `- [Full text version](${absoluteUrl("/llms-full.txt")}): Every page's full content in one file.`,
    `- [Tours as JSON](${absoluteUrl("/tours.json")}): Structured tour data (price, duration, destinations).`,
    `- [RSS feed](${absoluteUrl("/feed.xml")}): New and updated travel guides.`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600, s-maxage=86400" } });
}
