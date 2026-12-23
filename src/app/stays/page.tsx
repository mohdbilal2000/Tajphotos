import type { Metadata } from "next";
import { Theme } from "@/components/ui/Theme";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { stays, staysDisclosure, stayTierLabel } from "@/content/stays";
import { Section, SectionHeader } from "@/components/ui/Section";
import { StayCard } from "@/components/stays/StayCard";
import { CtaCard } from "@/components/sections/CtaCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqList } from "@/components/content/RichText";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, faqJsonLd, graph } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

const faqs = [
  {
    q: "Can you book palace hotels like Rambagh Palace or the Taj Lake Palace?",
    a: "Yes. We hold and confirm rooms at palace, heritage and modern luxury properties across Agra, Delhi, Jaipur, Udaipur, Jodhpur and Ranthambore as part of a private itinerary. We are not the hotel and take no affiliate commission — if a property is full on your dates, we tell you and offer the nearest genuine equivalent rather than quietly substituting a lesser room.",
  },
  {
    q: "How far ahead should I book a palace hotel in Rajasthan?",
    a: "Four to eight weeks for October to March, which is peak season across the Golden Triangle and Rajasthan. Suites at the best-known properties — the island rooms at Taj Lake Palace, the historic suites at Rambagh Palace — go earlier than that, and the shoulder weeks around Diwali and New Year are the hardest of the year.",
  },
  {
    q: "Which Agra hotel actually has a Taj Mahal view?",
    a: "The Oberoi Amarvilas is the only hotel in Agra where every guest room and suite faces the Taj Mahal; it sits roughly 600 metres from the east gate. Several other Agra hotels have a limited number of Taj-view rooms, which is a meaningful difference when you are booking one night — ask us to confirm the specific room category, not just the hotel.",
  },
  {
    q: "Do you charge a fee for booking hotels?",
    a: "Hotel rooms are quoted inside your itinerary price, at the rate the property confirms for your dates. We do not add a separate booking fee, and you are always free to book a hotel direct in your own name and have us plan the transport, guiding and photography around it.",
  },
  {
    q: "Are these hotels suitable for families with children?",
    a: "Several are, and the difference matters. ITC Mughal in Agra, The Leela Palace New Delhi and The Oberoi Udaivilas all have the space, pools and interconnecting rooms families need. Small heritage havelis such as Samode Haveli are beautiful but have stairs, courtyards and few connecting rooms, so we will steer you away from them with a toddler.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Where You Stay: Palace, Heritage & Luxury Hotels We Book",
  description: "The palace, heritage and luxury hotels we book for private Golden Triangle trips in Agra, Delhi, Jaipur and Udaipur, and how to choose between them.",
  path: "/stays",
  keywords: ["luxury hotels Golden Triangle", "palace hotels Rajasthan", "Taj Mahal view hotel Agra", "heritage hotels India", "Taj Lake Palace", "Rambagh Palace", "Oberoi Amarvilas"],
});

const cityOrder = ["Agra", "New Delhi", "Jaipur", "Udaipur", "Jodhpur", "Sawai Madhopur (Ranthambore)"];

export default function StaysPage() {
  const byCity = cityOrder
    .map((city) => ({ city, list: stays.filter((s) => s.city === city) }))
    .filter((g) => g.list.length > 0);

  return (
    <Theme name={"palace"}>
      <JsonLd
        data={graph({
          "@type": "CollectionPage",
          "@id": absoluteUrl("/stays"),
          name: "Where You Stay",
          url: absoluteUrl("/stays"),
          description: metadata.description as string,
          about: stays.map((s) => ({ "@type": "Hotel", name: s.name, address: { "@type": "PostalAddress", addressLocality: s.city, addressCountry: "IN" } })),
        }, faqJsonLd(faqs))}
      />

      {/* An editorial masthead rather than a photo hero with text on it: the page is a list of
          buildings, so the plate sits beside the title instead of underneath it. */}
      <PageHeader
        image="udaipur-city-palace-1"
        crumbs={[{ name: "Where you stay", path: "/stays" }]}
        title="Rooms with a history."
        text="A palace on its own island, a fort restored over years, a hotel where every window frames the Taj Mahal, and a very good calm room ten minutes from the gate."
      />

      {/* How the tiers work, stated plainly, because "luxury" on its own means nothing. */}
      <Section className="pb-0">
        <SectionHeader eyebrow="How to read this list" title="Four kinds of building, not four star ratings" />
        <dl className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {(Object.keys(stayTierLabel) as (keyof typeof stayTierLabel)[]).map((tier) => (
            <div key={tier} className="rounded-2xl bg-surface px-5 py-5">
              <dt className="font-semibold capitalize text-ink">{tier}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{stayTierLabel[tier]}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
          There are no rates and no star counts on this page, deliberately. Rates move by season and
          by date, and a figure published here is one we could not honour in December. Ask and we
          will quote what the property confirms for your dates.
        </p>
      </Section>

      {byCity.map((group, gi) => (
        <Section key={group.city} tone={gi % 2 === 1 ? "surface" : "bg"}>
          <div className="flex items-end justify-between gap-6 border-t border-border pt-4">
            <h2 className="font-display text-display-3 font-normal">{group.city}</h2>
            <p className="shrink-0 text-sm font-semibold text-muted">{group.list.length} {group.list.length === 1 ? "property" : "properties"}</p>
          </div>
          <div className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 scrollbar-none sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {group.list.map((s, i) => (
              <StayCard key={s.slug} stay={s} className={`shrink-0 snap-start sm:w-auto sm:max-w-none ${group.list.length === 1 ? "w-full" : "w-[82vw] max-w-[23rem]"}`} eager={gi === 0 && i === 0} />
            ))}
          </div>
          {group.list[0]?.destination && (
            <Link href={`/destinations/${group.list[0].destination}` as "/destinations"} className="arrow-link mt-12">
              {group.city} travel guide <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
        </Section>
      ))}

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader eyebrow="Questions" title="Booking a hotel through us" className="lg:sticky lg:top-32 lg:self-start" />
          <FaqList items={faqs} />
        </div>
      </Section>

      <Section>
        <p className="mb-14 max-w-3xl border-t border-border pt-5 text-xs leading-relaxed text-muted">{staysDisclosure}</p>
        <CtaCard
          title="Tell us the dates and we'll tell you what's actually free."
          text={`Availability at the palace properties changes daily in season. Send your dates and we'll come back with what we can hold — and what we can't. ${site.contact.hoursNote}.`}
          label="Plan my trip"
        />
      </Section>
    </Theme>
  );
}
