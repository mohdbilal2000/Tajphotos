import type { Metadata } from "next";
import Link from "next/link";
import { markets } from "@/content/markets";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Plan Your India Trip from Your Country",
  description: "Tour planning pages for travellers from the USA, UK, Germany, France, Spain, Mexico and Australia: guide languages, currency, interests and the right tours.",
  path: "/for",
});

export default function ForIndex() {
  return (
    <>
      <PageHeader
        image="taj-mahal-wide-1"
        crumbs={[{ name: "Plan from your country", path: "/for" }]}
        eyebrow="Plan from where you are"
        title="Your country, your interests, one plan"
        text="Choose where you are flying from. Each page shows the guide language we can arrange, the currency, the practicalities, and the tours and reading that fit."
      />
      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {markets.map((m) => (
            <li key={m.slug}>
              <Link href={`/for/${m.slug}` as "/for"} className="group flex h-full flex-col rounded-[1.375rem] border border-border bg-surface p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <span className="text-3xl" aria-hidden>{m.flag}</span>
                <h2 className="mt-3 font-display text-2xl font-normal text-ink">{m.country}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.heading}</p>
                <span className="mt-auto pt-4 text-sm font-semibold text-primary">Plan from {m.country} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
