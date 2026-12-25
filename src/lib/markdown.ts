import { site } from "@/config/site";
import { getTeamMember } from "@/content";
import type { Block, Destination, FAQ, Guide, Tour } from "@/content/types";
import { absoluteUrl } from "@/lib/utils";
import { startingPrice } from "@/lib/tour";

/**
 * Markdown copies of the content pages, served at the page URL plus ".md" (see next.config.ts).
 * AI agents and answer engines read these far more reliably than rendered HTML: no navigation,
 * no scripts, the answer in the first lines, and every internal link written out in full.
 */
const inline = (text: string) => text.replace(/\]\((\/[^)]*)\)/g, (_, path: string) => `](${absoluteUrl(path)})`);

const faqs = (items: FAQ[]) => items.map((f) => `### ${f.q}\n\n${inline(f.a)}`).join("\n\n");

function blocks(list: Block[]): string {
  return list
    .map((b) => {
      switch (b.type) {
        case "p": return inline(b.text);
        case "h2": return `## ${b.text}`;
        case "h3": return `### ${b.text}`;
        case "ul": return b.items.map((i) => `- ${inline(i)}`).join("\n");
        case "ol": return b.items.map((i, n) => `${n + 1}. ${inline(i)}`).join("\n");
        case "table": return [`| ${b.headers.join(" | ")} |`, `| ${b.headers.map(() => "---").join(" | ")} |`, ...b.rows.map((r) => `| ${r.map(inline).join(" | ")} |`)].join("\n") + (b.caption ? `\n\n${b.caption}` : "");
        case "callout": return `> **${b.title ?? "Note"}:** ${inline(b.text)}`;
        case "quote": return `> ${inline(b.text)}${b.by ? ` (${b.by})` : ""}`;
        case "faq": return faqs(b.items);
        case "cta": return b.tour ? `${b.text ? `${inline(b.text)} ` : ""}[${b.label ?? b.title}](${absoluteUrl(`/tours/${b.tour}`)})` : "";
        default: return "";
      }
    })
    .filter(Boolean)
    .join("\n\n");
}

const footer = (path: string) =>
  ["---", `Source: ${absoluteUrl(path)}`, `Publisher: ${site.legalName}, ${site.address.addressLocality}, India. Enquiries: WhatsApp ${site.contact.phoneDisplay}, ${site.contact.email}.`].join("\n");

export function guideMarkdown(g: Guide): string {
  const author = getTeamMember(g.author);
  return [
    `# ${g.title}`,
    g.summary,
    `By ${author.name} (${author.role}). Published ${g.datePublished}, updated ${g.dateModified}.`,
    `## Key points\n\n${g.keyTakeaways.map((k) => `- ${inline(k)}`).join("\n")}`,
    blocks(g.body),
    `## Questions people ask\n\n${faqs(g.faqs)}`,
    g.sources?.length ? `## Sources\n\n${g.sources.map((s) => `- [${s.title}](${s.url})`).join("\n")}` : "",
    footer(`/guides/${g.slug}`),
  ].filter(Boolean).join("\n\n");
}

export function tourMarkdown(t: Tour): string {
  const price = t.quoteOnly ? "Custom quote on WhatsApp" : `Starting from USD ${startingPrice(t)} ${/per day/i.test(t.priceNote) ? "per day" : "per person"}; quoted for your dates, group size and hotels`;
  return [
    `# ${t.title}`,
    t.summary,
    [`- Duration: ${t.durationLabel}`, `- Starts in ${t.startCity}, ends in ${t.endCity}`, `- Price: ${price}`, `- Group: ${t.groupSize}`, `- Transport: ${t.transport}`, `- Languages: ${t.languages.join(", ")}`, `- Pickup: ${t.pickup}`, `- Cancellation: ${t.cancellation}`, `- Updated: ${t.dateModified}`].join("\n"),
    `## Highlights\n\n${t.highlights.map((h) => `- ${h}`).join("\n")}`,
    blocks(t.description),
    `## Itinerary\n\n${t.itinerary.map((d) => `### ${t.itinerary.length > 1 ? `Day ${d.day}: ` : ""}${d.title}\n\n${inline(d.summary)}\n\n${d.details.map((x) => `- ${inline(x)}`).join("\n")}`).join("\n\n")}`,
    `## Included\n\n${t.inclusions.map((x) => `- ${x}`).join("\n")}`,
    `## Not included\n\n${t.exclusions.map((x) => `- ${x}`).join("\n")}`,
    `## Questions people ask\n\n${faqs(t.faqs)}`,
    footer(`/tours/${t.slug}`),
  ].join("\n\n");
}

export function destinationMarkdown(d: Destination): string {
  return [
    `# ${d.title}`,
    d.summary,
    d.quickFacts.map((q) => `- ${q.label}: ${inline(q.value)}`).join("\n"),
    blocks(d.intro),
    `## What to see\n\n${d.attractions.map((a) => `### ${a.name}\n\n${inline(a.summary)}${a.timings ? `\n\n- Timings: ${a.timings}` : ""}${a.tickets ? `\n- Tickets: ${a.tickets}` : ""}${a.tip ? `\n- Tip: ${inline(a.tip)}` : ""}`).join("\n\n")}`,
    `## Best time to visit\n\n${blocks(d.bestTime)}`,
    `## Getting there\n\n${blocks(d.gettingThere)}`,
    `## Questions people ask\n\n${faqs(d.faqs)}`,
    `Updated ${d.dateModified}.`,
    footer(`/destinations/${d.slug}`),
  ].join("\n\n");
}
