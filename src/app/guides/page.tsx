import type { Metadata } from "next";
import { guides, latestGuides } from "@/content";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { JumpNav } from "@/components/ui/JumpNav";
import { ArticleCard } from "@/components/guides/ArticleCard";
import { buildMetadata, graph, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Taj Mahal Travel Guides: Tickets, Timings & Tips",
  description: "Practical, up-to-date guides on Taj Mahal tickets, Delhi–Agra logistics, best times to visit, and planning your Golden Triangle trip.",
  path: "/guides",
});

/** Reading order for a first-time visitor: the monument, then the trip, then the details, then the places. */
const SHELVES = [
  { id: "taj-mahal", label: "Taj Mahal", categories: ["taj-mahal"] },
  { id: "planning", label: "Planning a trip", categories: ["planning"] },
  { id: "practical", label: "Practical", categories: ["practical"] },
  { id: "agra", label: "Agra", categories: ["agra"] },
  { id: "photography", label: "Photography", categories: ["photography"] },
  { id: "rajasthan", label: "Jaipur and Rajasthan", categories: ["jaipur", "udaipur", "rajasthan"] },
];

export default function GuidesPage() {
  const ordered = latestGuides(guides.length);
  const shelves = SHELVES.map((s) => ({ ...s, list: ordered.filter((g) => s.categories.includes(g.category)) })).filter((s) => s.list.length);
  // Anything filed under a category added later still gets listed.
  const rest = ordered.filter((g) => !SHELVES.some((s) => s.categories.includes(g.category)));
  if (rest.length) shelves.push({ id: "more", label: "More", categories: [], list: rest });
  return (
    <>
      <JsonLd data={graph(webPageJsonLd({ path: "/guides", type: "CollectionPage", name: "Travel guides", description: "Practical guides on Taj Mahal tickets, timings and Golden Triangle planning." }), itemListJsonLd("Travel guides", ordered.map((g) => ({ name: g.title, path: `/guides/${g.slug}` }))))} />
      <PageHeader
        image="taj-mahal-detail-1"
        crumbs={[{ name: "Guides", path: "/guides" }]}
        eyebrow="The practical reading"
        title="Taj Mahal and Golden Triangle travel guides"
        text="Tickets, timings, closures and costs, written and kept up to date by our team in Agra."
      />
      <JumpNav label="Guide topics" items={shelves.map((s) => ({ id: s.id, label: s.label, count: s.list.length }))} />
      {shelves.map((s, si) => (
        <Section key={s.id} id={s.id} className="scroll-mt-32 !py-10 sm:!py-14 lg:scroll-mt-36">
          <SectionHeader title={s.label} />
          <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">{s.list.map((g, i) => <ArticleCard key={g.slug} guide={g} feature={si === 0 && i === 0} blur={si === 0} />)}</div>
        </Section>
      ))}
    </>
  );
}
