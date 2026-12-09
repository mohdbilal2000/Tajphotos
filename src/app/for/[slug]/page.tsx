import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getMarket, markets } from "@/content/markets";
import { getGuide, getTour } from "@/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Theme } from "@/components/ui/Theme";
import { JsonLd } from "@/components/JsonLd";
import { TourCard } from "@/components/tours/TourCard";
import { ArticleCard } from "@/components/guides/ArticleCard";
import { FaqList } from "@/components/content/RichText";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { buildMetadata, faqJsonLd, graph, webPageJsonLd } from "@/lib/seo";
import type { Guide, Tour } from "@/content/types";

export function generateStaticParams() {
  return markets.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getMarket((await params).slug);
  if (!m) return {};
  return buildMetadata({ title: m.title, description: m.description, path: `/for/${m.slug}` });
}

export default async function MarketPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMarket((await params).slug);
  if (!m) notFound();
  const tours = m.tours.map(getTour).filter((t): t is Tour => Boolean(t));
  const guides = m.guides.map(getGuide).filter((g): g is Guide => Boolean(g));
  const message = `Hi TajPhotos! I'm planning a trip to India from ${m.country}. My dates: ___. Travellers: ___. Interests: ___.`;

  return (
    <Theme name={m.theme}>
      <JsonLd data={graph(webPageJsonLd({ path: `/for/${m.slug}`, name: m.title, description: m.description }), faqJsonLd(m.faqs))} />
      <PageHeader
        image={m.image}
        crumbs={[{ name: "Plan from your country", path: "/for" }, { name: m.country, path: `/for/${m.slug}` }]}
        eyebrow={`${m.flag} ${m.eyebrow}`}
        title={m.heading}
        text={m.lead}
      />

      <Section>
        <SectionHeader eyebrow="What changes for you" title={`Planning from ${m.country}`} />
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {m.whatChanges.map((w) => (
            <li key={w} className="flex gap-3 rounded-2xl border border-border bg-surface p-4 text-sm leading-relaxed text-ink/90">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden /> {w}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppLink message={message} event="whatsapp_click_market" className="btn-whatsapp">Plan my trip on WhatsApp</WhatsAppLink>
          <Link href="/plan-my-trip" className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/40">Use the planning form</Link>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeader eyebrow="Journeys that fit" title="Where to start" text="Every tour is private and custom-quoted. The price shown is where your quote starts." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((t) => <TourCard key={t.slug} tour={t} blur={false} />)}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Read first" title="Guides picked for this trip" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g) => <ArticleCard key={g.slug} guide={g} />)}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeader eyebrow="Questions" title="Asked by travellers planning from here" />
        <FaqList items={m.faqs} className="mt-8 max-w-3xl" />
        <p className="mt-10 text-sm text-muted">
          Other countries: {markets.filter((x) => x.slug !== m.slug).map((x, i, a) => (
            <span key={x.slug}><Link href={`/for/${x.slug}` as "/for"} className="link">{x.flag} {x.country}</Link>{i < a.length - 1 ? " · " : ""}</span>
          ))}
        </p>
      </Section>
    </Theme>
  );
}
