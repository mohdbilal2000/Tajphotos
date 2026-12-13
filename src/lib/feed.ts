import { guides, tours, destinations } from "@/content";
import { getImage } from "@/content/images";
import { landmarks } from "@/content/landmarks";
import { startingPrice, isQuoteOnly } from "@/lib/tour";
import { withoutBlur } from "@/lib/utils";
import type { FeedItem } from "@/components/discover/DiscoverFeed";

const has = (text: string, re: RegExp) => re.test(text);

/**
 * The Discover wall: tours, guides and place photos, interleaved so the feed never clusters one kind.
 * Shared by /discover and the homepage preview so both always show the same, current content.
 */
export function buildFeed(): FeedItem[] {
  const tourItems: FeedItem[] = tours.map((t) => {
    const img = getImage(t.heroImage);
    const text = `${t.title} ${t.keywords.join(" ")} ${t.category}`;
    const topics = new Set<string>([...t.destinations, t.category === "photography" ? "photography" : ""].filter(Boolean));
    if (has(text, /taj mahal|sunrise|moonlight/i)) topics.add("taj-mahal");
    if (has(text, /photo|portrait|shoot/i)) topics.add("photography");
    if (has(text, /couple|honeymoon|pre-wedding|romantic/i)) topics.add("couples");
    if (has(text, /fort|palace|history|heritage|mughal/i)) topics.add("history");
    return { kind: "tour", href: `/tours/${t.slug}`, slug: t.slug, title: t.shortTitle ?? t.title, blurb: t.tagline, image: withoutBlur(img.src), alt: img.alt, topics: [...topics], meta: `${t.durationLabel} · ${isQuoteOnly(t) ? "custom quote" : `from $${startingPrice(t)}`}`, usd: isQuoteOnly(t) ? 0 : startingPrice(t) };
  });

  const guideItems: FeedItem[] = guides.map((g) => {
    const img = getImage(g.heroImage);
    const text = `${g.title} ${g.keywords.join(" ")}`;
    const topics = new Set<string>();
    if (["agra", "delhi", "jaipur", "udaipur"].includes(g.category)) topics.add(g.category);
    if (g.category === "taj-mahal" || has(text, /taj mahal/i)) topics.add("taj-mahal");
    if (g.category === "photography" || has(text, /photo|camera|shoot/i)) topics.add("photography");
    if (has(text, /couple|honeymoon|proposal|romantic|wedding/i)) topics.add("couples");
    if (has(text, /history|fort|mughal|palace|heritage|war/i)) topics.add("history");
    if (["planning", "practical"].includes(g.category)) topics.add("planning");
    return { kind: "guide", href: `/guides/${g.slug}`, slug: g.slug, title: g.title, blurb: g.summary, image: withoutBlur(img.src), alt: img.alt, topics: [...topics], meta: "Guide" };
  });

  // Place photos: every destination gallery image not already used as a tour or guide cover.
  const usedHero = new Set([...tours.map((t) => t.heroImage), ...guides.map((g) => g.heroImage)]);
  const photoItems: FeedItem[] = destinations.flatMap((d) =>
    [d.heroImage, ...d.gallery]
      .filter((id) => !usedHero.has(id))
      .map((id) => {
        const img = getImage(id);
        const lm = landmarks.find((l) => l.image === id);
        const topics = [d.slug, ...(has(img.alt, /fort|tomb|palace|gate|mahal|minar|darwaza/i) ? ["history"] : []), ...(has(id, /taj/) ? ["taj-mahal"] : [])];
        return { kind: "photo" as const, href: `/destinations/${d.slug}`, slug: `photo-${id}`, title: lm?.name ?? img.alt, blurb: img.alt, image: withoutBlur(img.src), alt: img.alt, topics, meta: d.name };
      }),
  );

  // Rhythm down the wall: photo, guide, tour, guide, repeated until every list is used up.
  const out: FeedItem[] = [];
  let p = 0, g = 0, t = 0;
  while (p < photoItems.length || g < guideItems.length || t < tourItems.length) {
    if (p < photoItems.length) out.push(photoItems[p++]);
    if (g < guideItems.length) out.push(guideItems[g++]);
    if (t < tourItems.length) out.push(tourItems[t++]);
    if (g < guideItems.length) out.push(guideItems[g++]);
  }
  return out;
}
