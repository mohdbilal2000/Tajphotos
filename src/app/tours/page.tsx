import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { tours, tourCategories, toursByCategory } from "@/content";
import type { Tour } from "@/content/types";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { TourCard } from "@/components/tours/TourCard";
import { buildMetadata, graph, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Golden Triangle, Taj Mahal & Rajasthan Tours",
  description: "Private, guided tours of Agra, Delhi, Jaipur and Udaipur, from same-day Taj Mahal trips to multi-day Golden Triangle and Rajasthan itineraries. Starting-from prices; every tour is custom-quoted.",
  path: "/tours",
});

// The homepage WebSite JSON-LD advertises a SearchAction targeting /tours?q={search_term_string}
// (the "sitelinks search box" schema) — this page is what makes that claim true rather than
// aspirational. Reading `q` opts the route out of static generation, an acceptable tradeoff for a
// low-traffic utility page versus emitting structured data for a search feature that doesn't exist.
function matchesQuery(t: Tour, q: string) {
  const haystack = [t.title, t.tagline, t.summary, t.category, ...t.keywords, ...t.destinations].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((word) => haystack.includes(word));
}

export default async function ToursPage({ searchParams }: PageProps<"/tours">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const results = query ? tours.filter((t) => matchesQuery(t, query)) : null;

  return (
    <>
      <JsonLd data={graph(webPageJsonLd({ path: "/tours", type: "CollectionPage", name: "All tours", description: "Private, guided tours of Agra, Delhi, Jaipur and Udaipur." }), itemListJsonLd("Tours", tours.map((t) => ({ name: t.title, path: `/tours/${t.slug}` }))))} />
      <PageHeader
        image="taj-mahal-wide-1"
        crumbs={[{ name: "Tours", path: "/tours" }]}
        eyebrow="The journeys"
        title="Every way we do this"
        text={`${tours.length} private, guided tours across Agra, Delhi, Jaipur and Rajasthan — every one custom-built around your dates and group, with the drives, closures and monument tickets written in. Prices shown are where a quote starts.`}
      >
        <form action="/tours" className="mt-8 flex max-w-md items-center gap-2 rounded-full border border-border bg-bg pl-4 text-ink py-1.5 pr-1.5 focus-within:border-ink/40">
          <Search className="size-4 shrink-0 text-muted" aria-hidden />
          <label htmlFor="tour-search" className="sr-only">Search tours</label>
          <input
            id="tour-search"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search — sunrise, Jaipur, photography"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <button type="submit" className="btn-primary px-4 py-2.5">Search</button>
        </form>
      </PageHeader>

      {results ? (
        <Section>
          <SectionHeader title={`${results.length} result${results.length === 1 ? "" : "s"} for "${query}"`} />
          {results.length ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((t) => <TourCard key={t.slug} tour={t} />)}
            </div>
          ) : (
            <p className="mt-6 text-muted">
              No tours matched that search. Try a destination (Agra, Jaipur, Udaipur) or a theme (sunrise, photography, private car) — or{" "}
              <Link href="/tours" className="link">browse every tour</Link> instead.
            </p>
          )}
        </Section>
      ) : (
        tourCategories.map((cat) => {
          const list = toursByCategory(cat.key);
          if (!list.length) return null;
          return (
            <Section key={cat.key} id={cat.key} className="scroll-mt-20">
              <SectionHeader eyebrow={cat.blurb} title={cat.label} />
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((t) => <TourCard key={t.slug} tour={t} />)}
              </div>
            </Section>
          );
        })
      )}
    </>
  );
}
