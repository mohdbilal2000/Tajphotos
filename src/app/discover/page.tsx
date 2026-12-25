import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { DiscoverFeed } from "@/components/discover/DiscoverFeed";
import { buildMetadata, graph, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import { buildFeed } from "@/lib/feed";

export const metadata: Metadata = buildMetadata({
  title: "Discover the Taj Mahal, Agra & Rajasthan: Guides and Tours",
  description: "Browse photo-led guides and private tours for the Taj Mahal, Agra, Delhi, Jaipur and Udaipur. Filter by interest, save your favourites, plan on WhatsApp.",
  path: "/discover",
});

export default function DiscoverPage() {
  const unique = buildFeed();

  return (
    <>
      <JsonLd data={graph(webPageJsonLd({ path: "/discover", type: "CollectionPage", name: "Discover the Taj Mahal, Agra & Rajasthan", description: "Photo-led guides and private tours, filterable by interest." }), itemListJsonLd("Guides and tours", unique.filter((i) => i.kind !== "photo").map((i) => ({ name: i.title, path: i.href }))))} />
      <PageHeader
        image="taj-mahal-sunrise-2"
        crumbs={[{ name: "Discover", path: "/discover" }]}
        eyebrow="Your feed"
        title="Discover Taj Mahal tours, guides and places"
        text="Every guide, journey and place in one wall. Filter by what you care about, save tours with the heart, and send the shortlist to us on WhatsApp."
      />
      <Section>
        <DiscoverFeed items={unique} />
      </Section>
    </>
  );
}
