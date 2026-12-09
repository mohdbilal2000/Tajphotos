import type { Metadata } from "next";
import { guides, tours } from "@/content";
import { getImage } from "@/content/images";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { DiscoverFeed, type FeedItem } from "@/components/discover/DiscoverFeed";
import { buildMetadata, graph, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import { startingPrice, isQuoteOnly } from "@/lib/tour";
import { withoutBlur } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Discover the Taj Mahal, Agra & Rajasthan: Guides and Tours",
  description: "Browse photo-led guides and private tours for the Taj Mahal, Agra, Delhi, Jaipur and Udaipur. Filter by interest, save your favourites, plan on WhatsApp.",
  path: "/discover",
});

const has = (text: string, re: RegExp) => re.test(text);

export default function DiscoverPage() {
  const items: FeedItem[] = [
    ...tours.map((t) => {
      const img = getImage(t.heroImage);
      const text = `${t.title} ${t.keywords.join(" ")} ${t.category}`;
      const topics = new Set<string>([...t.destinations, t.category === "photography" ? "photography" : ""].filter(Boolean));
      if (has(text, /taj mahal|sunrise|moonlight/i)) topics.add("taj-mahal");
      if (has(text, /photo|portrait|shoot/i)) topics.add("photography");
      if (has(text, /couple|honeymoon|pre-wedding|romantic/i)) topics.add("couples");
      if (has(text, /fort|palace|history|heritage|mughal/i)) topics.add("history");
      return { kind: "tour" as const, href: `/tours/${t.slug}`, slug: t.slug, title: t.shortTitle ?? t.title, blurb: t.tagline, image: withoutBlur(img.src), alt: img.alt, topics: [...topics], meta: `${t.durationLabel} · ${isQuoteOnly(t) ? "custom quote" : `from $${startingPrice(t)}`}`, usd: isQuoteOnly(t) ? 0 : startingPrice(t) };
    }),
    ...guides.map((g) => {
      const img = getImage(g.heroImage);
      const text = `${g.title} ${g.keywords.join(" ")}`;
      const topics = new Set<string>();
      if (["agra", "delhi", "jaipur", "udaipur"].includes(g.category)) topics.add(g.category);
      if (g.category === "taj-mahal" || has(text, /taj mahal/i)) topics.add("taj-mahal");
      if (g.category === "photography" || has(text, /photo|camera|shoot/i)) topics.add("photography");
      if (has(text, /couple|honeymoon|proposal|romantic|wedding/i)) topics.add("couples");
      if (has(text, /history|fort|mughal|palace|heritage|war/i)) topics.add("history");
      if (["planning", "practical"].includes(g.category)) topics.add("planning");
      return { kind: "guide" as const, href: `/guides/${g.slug}`, slug: g.slug, title: g.title, blurb: g.summary, image: withoutBlur(img.src), alt: img.alt, topics: [...topics] };
    }),
  ];
  // Shuffle-free interleave so tours and guides alternate down the wall instead of clustering.
  const t = items.filter((i) => i.kind === "tour"), g = items.filter((i) => i.kind === "guide");
  const feed: FeedItem[] = [];
  for (let i = 0; i < Math.max(t.length, g.length); i++) { if (g[i]) feed.push(g[i]); if (g[i + 1] && i % 2 === 0) feed.push(g[i + 1]); if (t[i]) feed.push(t[i]); }
  const seen = new Set<string>();
  const unique = feed.filter((f) => (seen.has(f.href) ? false : (seen.add(f.href), true)));

  return (
    <>
      <JsonLd data={graph(webPageJsonLd({ path: "/discover", type: "CollectionPage", name: "Discover the Taj Mahal, Agra & Rajasthan", description: "Photo-led guides and private tours, filterable by interest." }), itemListJsonLd("Guides and tours", unique.map((i) => ({ name: i.title, path: i.href }))))} />
      <PageHeader
        image="taj-mahal-sunrise-2"
        crumbs={[{ name: "Discover", path: "/discover" }]}
        eyebrow="Your feed"
        title="Pin what moves you. Plan it later."
        text="Every guide and journey in one wall. Filter by what you care about, save tours with the heart, and send the shortlist to us on WhatsApp."
      />
      <Section>
        <DiscoverFeed items={unique} />
      </Section>
    </>
  );
}
