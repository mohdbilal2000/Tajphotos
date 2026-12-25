import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Wallet, BadgeCheck, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { guides, tours, destinations, latestGuides, reviews, tourCategories } from "@/content";
import { getImage } from "@/content/images";
import { DayHero, type DayStop } from "@/components/sections/DayHero";
import { transport, tajMahal } from "@/content/facts";
import { JourneyStory, type Chapter } from "@/components/sections/JourneyStory";
import { StoriesRow } from "@/components/sections/StoriesRow";
import { GuestWall } from "@/components/sections/GuestWall";
import { PinGrid } from "@/components/discover/DiscoverFeed";
import { buildFeed } from "@/lib/feed";
import { ArrivalPlanner } from "@/components/sections/ArrivalPlanner";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TourCard } from "@/components/tours/TourCard";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { ArticleCard } from "@/components/guides/ArticleCard";
import { TestimonialGrid } from "@/components/sections/Testimonial";
import { FaqList } from "@/components/content/RichText";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, faqJsonLd, graph, webPageJsonLd } from "@/lib/seo";
import { withoutBlur } from "@/lib/utils";

const homeTitle = `Private Taj Mahal & Golden Triangle Tours | ${site.name}`;

export const metadata: Metadata = buildMetadata({
  title: homeTitle, // already branded; buildMetadata emits it without a second suffix
  description: "Private Taj Mahal and Golden Triangle tours from Agra, with Government-licensed guides, professional drivers and authorised photographers.",
  path: "/",
});

/**
 * Four promises, each one already made elsewhere on the site (terms, booking flow, contact hours) —
 * restated here as icon cards. Nothing new is promised.
 */
const promises = [
  { icon: CalendarCheck, title: "Free cancellation", body: "Cancel free up to 48 hours before most tours. The exact window is on every tour card." },
  { icon: Wallet, title: "Small deposit, balance on arrival", body: "A deposit holds your car, guide and hotels. The rest is paid in Agra, in cash, card or transfer." },
  { icon: BadgeCheck, title: "Licensed local guides", body: "Government-licensed guides, professional chauffeur-drivers and Government-authorised photographers, not drivers doubling as guides. No commission stops, ever." },
  { icon: MessageCircle, title: "A reply in about 15 minutes", body: `A real person on WhatsApp, ${site.contact.hoursNote.match(/\((.*)\)/)?.[1] ?? "7 AM – 11 PM IST"}. No ticket numbers.` },
];

const homeFaqs = [
  { q: "Is the Taj Mahal closed on Fridays?", a: "Yes. The Taj Mahal is closed to tourists every Friday, though local Muslims may enter for prayers. We route Friday visitors to Agra Fort, Mehtab Bagh and Fatehpur Sikri instead, or suggest a nearby day." },
  { q: "How far is Agra from Delhi, and how do you get there?", a: "Agra is about 230 km from Delhi, roughly 3–4 hours by private car on the Yamuna Expressway, or 1 hour 40 minutes on the Gatimaan Express train (which does not run on Fridays)." },
  { q: "Do you really include a professional photographer?", a: "On our photography and sunrise tours, yes. A local photographer walks with you at the Taj Mahal and hands over edited photos afterwards. It's optional on standard tours and can always be added." },
  { q: "Can you book palace hotels like Rambagh or the Lake Palace?", a: "Yes. We hold and confirm rooms at palace, heritage and modern luxury properties across Agra, Delhi, Jaipur, Udaipur and Jodhpur before you pay anything. We are not the hotel and take no affiliate fee. If a property is full on your dates we say so and offer the nearest equivalent." },
  { q: "Is it safe to book directly instead of through a marketplace?", a: "We're a new Agra-based company, so judge us on what you can check: you talk to a real person on WhatsApp, you get your driver's and guide's details before the trip, and nothing is paid in full up front. You can reach us on WhatsApp before paying anything, and we take a modest deposit with the balance due on arrival." },
];

const dayDefs = [
  { minutes: 345, place: "Sunrise", note: "First light on the marble, before the coaches arrive.", id: "taj-mahal-sunrise-1", light: "#f3b04c" },
  { minutes: 420, place: "The reflecting pool", note: "The front-on frame everyone comes for.", id: "taj-mahal-wide-1", light: "#f6c98a" },
  { minutes: 570, place: "Pietra dura", note: "Semi-precious stone inlay, close enough to touch.", id: "taj-mahal-detail-1", light: "#fff1d6" },
  { minutes: 780, place: "Agra Fort", note: "The window view Shah Jahan is said to have kept.", id: "taj-mahal-couple-1", light: "#ffffff" },
  { minutes: 1050, place: "Mehtab Bagh", note: "Across the Yamuna as the light softens.", id: "taj-mahal-mist-1", light: "#f0975a" },
  { minutes: 1125, place: "After hours", note: "The dome against the last of the sky.", id: "taj-mahal-moonlight-1", light: "#a9b4d6" },
] as const;

export default function Home() {
  const dayStops: DayStop[] = dayDefs.map((d) => {
    const img = getImage(d.id);
    return { minutes: d.minutes, place: d.place, note: d.note, light: d.light, image: img.src, alt: img.alt, credit: `${img.credit.author} / ${img.credit.source}` };
  });
  // Four trips that cover the range: a day, a day with a photographer, the classic circuit, the long one.
  const featured = ["taj-mahal-sunrise-tour-from-delhi", "taj-mahal-sunrise-tour-with-photographer", "golden-triangle-tour-4-days", "golden-triangle-tour-7-days-with-udaipur"]
    .map((slug) => tours.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  // The scroll story: one day at the Taj, then onward through the triangle. Every fact is pulled
  // from facts.ts / content so it can't drift from the rest of the site; every chapter links to a
  // city, a guide and a tour so the story doubles as navigation.
  const guideLink = (slug: string) => {
    const g = guides.find((x) => x.slug === slug);
    return g ? { href: `/guides/${g.slug}`, label: g.title } : undefined;
  };
  const tourLink = (slug: string, label: string) => (tours.some((t) => t.slug === slug) ? { href: `/tours/${slug}`, label } : undefined);
  const ch = (id: string) => getImage(id);
  const chapters: Chapter[] = [
    {
      time: "5:30 AM", place: "Taj Mahal, Agra", title: "The gate opens before the sun does.",
      body: "We are already in the queue when the east gate opens. The first twenty minutes are the only time the reflecting pool is empty and the marble turns pink before it turns white.",
      fact: `${tajMahal.hours}. Closed every ${tajMahal.closedDay}. Entry allows ${tajMahal.visitTimeLimit}.`,
      image: withoutBlur(ch("taj-mahal-sunrise-2").src), alt: ch("taj-mahal-sunrise-2").alt,
      destination: { href: "/destinations/agra", label: "Agra guide" },
      guide: guideLink("best-time-to-visit-taj-mahal"), tour: tourLink("taj-mahal-sunrise-tour-from-delhi", "Sunrise tour"),
    },
    {
      time: "9:00 AM", place: "Agra Fort", title: "The window Shah Jahan looked through.",
      body: "Across the river bend, the red sandstone fort where the emperor who built the Taj spent his last years, with the dome framed in a marble window. Most day trips rush it. We don't.",
      fact: "Agra Fort is a separate UNESCO World Heritage Site, a short drive from the Taj Mahal. Tickets are bought separately.",
      image: withoutBlur(ch("taj-mahal-couple-1").src), alt: ch("taj-mahal-couple-1").alt,
      destination: { href: "/destinations/agra", label: "Agra guide" },
      guide: guideLink("taj-mahal-tickets"), tour: tourLink("agra-city-tour", "Agra city tour"),
    },
    {
      time: "Day 2", place: "Delhi", title: "Seven cities stacked into one.",
      body: "Humayun's Tomb, often called the blueprint for the Taj. Old Delhi's lanes by cycle rickshaw. Then the fastest way back to Agra is a train, not the road.",
      fact: `The ${transport.gatimaanExpress.train} runs Delhi to Agra in ${transport.gatimaanExpress.duration}. ${transport.gatimaanExpress.note}.`,
      image: withoutBlur(ch("delhi-humayun-tomb-1").src), alt: ch("delhi-humayun-tomb-1").alt,
      destination: { href: "/destinations/delhi", label: "Delhi guide" },
      guide: guideLink("gatimaan-express-delhi-agra"), tour: tourLink("delhi-full-day-city-tour", "Delhi day tour"),
    },
    {
      time: "Day 3", place: "Jaipur", title: "The Pink City, from the windows of the wind.",
      body: "Hawa Mahal at first light, Amber Fort by jeep, the bazaars after dark. The third corner of the Golden Triangle, and the one people wish they'd given another day.",
      fact: `Agra to Jaipur is ${transport.agraJaipur.distanceKm} km by road, ${transport.agraJaipur.note.charAt(0).toLowerCase() + transport.agraJaipur.note.slice(1)}, and worth it.`,
      image: withoutBlur(ch("jaipur-hawa-mahal-1").src), alt: ch("jaipur-hawa-mahal-1").alt,
      destination: { href: "/destinations/jaipur", label: "Jaipur guide" },
      guide: guideLink("golden-triangle-itinerary"), tour: tourLink("golden-triangle-tour-4-days", "Golden Triangle, 4 days"),
    },
    {
      time: "Day 5", place: "Udaipur", title: "And then, if you can, the lakes.",
      body: "A palace on its own island, sunset from a boat on Lake Pichola. The week most people say they should have planned from the start.",
      fact: "Udaipur is the usual Rajasthan extension after Jaipur. The 7-day Golden Triangle adds it with a Lake Pichola sunset cruise.",
      image: withoutBlur(ch("udaipur-lake-pichola-1").src), alt: ch("udaipur-lake-pichola-1").alt,
      destination: { href: "/destinations/udaipur", label: "Udaipur guide" },
      guide: guideLink("golden-triangle-tour-cost"), tour: tourLink("golden-triangle-tour-7-days-with-udaipur", "7 days with Udaipur"),
    },
  ];

  return (
    <>
      <JsonLd data={graph({ ...webPageJsonLd({ path: "/", name: homeTitle, description: site.description }), about: { "@id": `${site.url}/#organization` } }, faqJsonLd(homeFaqs))} />

      <DayHero stops={dayStops} title="Private Taj Mahal and Golden Triangle tours, timed to the light." />

      <StoriesRow />
      <ArrivalPlanner />

      {/* -------------------------------- Tours ------------------------------- */}
      <section id="journeys" className="bg-ink py-20 text-white sm:py-28">
        <div className="container-site">
          <h2 className="max-w-[14ch] font-display text-[clamp(2.75rem,8vw,6.5rem)] font-normal leading-[0.92] tracking-tight">Four private tours to start with</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            Every tour is private and quoted for your dates. The price shown is where your quote starts.
          </p>
        </div>
        <div className="container-site mt-12">
          <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {featured.map((t, i) => <TourCard key={t.slug} tour={t} dark blur={false} preload={i === 0} className="!h-auto w-[76vw] shrink-0 snap-start sm:w-auto" />)}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/tours" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5">All {tours.length} tours <ArrowRight className="size-4" aria-hidden /></Link>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              Landing in a day or two? We take late bookings, subject to availability. <Link href={"/tours/last-minute-golden-triangle-tour" as "/tours"} className="font-semibold text-white underline decoration-white/40 underline-offset-4">See the last-minute tour</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------ The wall ------------------------------ */}
      <section className="py-16 sm:py-24">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] tracking-tight">Tours, guides and places to save</h2>
            <Link href="/discover" className="arrow-link">Open the full wall <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <PinGrid items={buildFeed().slice(0, 12)} className="mt-10" />
          <div className="mt-6 text-center">
            <Link href="/discover" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5">See more pins <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </section>

      {/* ------------------------------ Real mornings ------------------------- */}
      <section className="overflow-hidden bg-bg py-20 sm:py-28">
        <div className="container-site">
          <h2 className="max-w-[16ch] font-display text-[clamp(2.5rem,7vw,5.5rem)] font-normal leading-[0.95] tracking-tight">Photos from our Taj Mahal photoshoots</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">Photographs from our own sessions at the Taj Mahal, taken by the photographers who will be walking with you.</p>
        </div>
        <div className="mt-12"><GuestWall /></div>
        <div className="container-site mt-10">
          <Link href="/tours/taj-mahal-photoshoot" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-fg transition hover:-translate-y-0.5">Book a photoshoot <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </section>

      {/* ------------------------------ The story ---------------------------- */}
      <Section id="story" tone="surface">
        <SectionHeader
          title="A Golden Triangle trip, hour by hour"
          text="The trip the way it unfolds, hour by hour. Each stop links to the city, the guide worth reading first and the tour that goes there."
        />
        <div className="mt-12">
          <JourneyStory chapters={chapters} />
        </div>
      </Section>

      {/* ---------------------------- Photography ---------------------------- */}
      <section className="overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="max-w-[14ch] font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-tight">We were photographers before we were a tour company.</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
              Our Government-authorised photographers know which twenty minutes of the morning matter at the Taj,
              and how to frame the dome without a crowd in the shot.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/tours#photography" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5">
                Photography tours <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/tours/taj-mahal-photoshoot" className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white">Sessions from 30 minutes</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {(["taj-photoshoot-proposal-1", "taj-photoshoot-arch-1", "taj-photoshoot-lehenga-1", "taj-photoshoot-steps-1"] as const).map((id, i) => {
              const img = getImage(id);
              return (
                <Link key={id} href="/tours/taj-mahal-photoshoot" className={`group relative overflow-hidden rounded-[1.5rem] ${i % 2 ? "mt-10 aspect-[4/5]" : "aspect-[3/4]"}`}>
                  <Image src={withoutBlur(img.src)} alt={img.alt} fill sizes="(min-width:1024px) 25vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------------------- Destinations --------------------------- */}
      <Section>
        <SectionHeader
          title="Agra, Delhi, Jaipur and Udaipur"
          aside={<Link href="/destinations" className="arrow-link">All destinations <ArrowRight className="size-4" aria-hidden /></Link>}
        />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {destinations.map((d) => <DestinationCard key={d.slug} destination={d} blur={false} />)}
        </div>
        <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted">
          We also hold rooms at <Link href="/stays" className="link font-semibold">palace and heritage hotels</Link>, arrange{" "}
          <Link href="/services" className="link font-semibold">cars, guides and tickets</Link> on their own, and plan trips around{" "}
          <Link href="/for" className="link font-semibold">where you are travelling from</Link>.
        </p>
      </Section>

      {/* ------------------------------ Reviews ------------------------------ */}
      {reviews.length > 0 && (
        <Section tone="surface">
          <SectionHeader title="What travellers say" aside={<Link href="/reviews" className="arrow-link">Read all <ArrowRight className="size-4" aria-hidden /></Link>} />
          <TestimonialGrid reviews={reviews} className="mt-12" />
        </Section>
      )}

      {/* --------------------------- How booking works ------------------------ */}
      <Section tone="surface">
        <SectionHeader
          title="How booking with us works"
          text="Most Golden Triangle pages look identical because most are resold. We drive it, guide it and photograph it ourselves, out of one small office in Agra."
        />
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <li key={p.title} className="grid grid-cols-[2.75rem_1fr] sm:block">
              <p.icon className="row-span-2 mt-0.5 size-6 text-primary" aria-hidden />
              <h3 className="sm:mt-4 font-sans text-lg font-semibold tracking-tight text-ink">{p.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------- Guides ------------------------------ */}
      <Section>
        <SectionHeader
          title="Taj Mahal and India travel guides"
          aside={<Link href="/guides" className="arrow-link">All {guides.length} guides <ArrowRight className="size-4" aria-hidden /></Link>}
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {latestGuides(3).map((g) => <ArticleCard key={g.slug} guide={g} blur={false} />)}
        </div>
      </Section>

      {/* -------------------------------- FAQ -------------------------------- */}
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader title="Taj Mahal tour questions, answered" className="lg:sticky lg:top-32 lg:self-start" />
          <FaqList items={homeFaqs} />
        </div>
      </Section>

      {/* Static category anchors so /tours#golden-triangle etc. exist even before hydration */}
      <div className="sr-only">{tourCategories.map((c) => <span key={c.key} id={c.key} />)}</div>
    </>
  );
}
