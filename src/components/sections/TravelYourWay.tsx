import Link from "next/link";
import { ArrowUpRight, Heart, User, Users, Camera, Timer } from "lucide-react";

/**
 * Who you are decides the trip more than where you go. Five travellers we actually plan for, each
 * with the tour and the guide written for them, then the three service levels: the same licensed
 * guides and professional drivers at every level, only hotels, vehicles and pace change.
 */
const travellers = [
  { icon: Heart, who: "Couples & honeymoons", line: "Sunrise at the Taj, palace nights in Jaipur and Udaipur, a photographer when it matters.", tour: { href: "/tours/golden-triangle-tour-7-days-with-udaipur", label: "7 days with Udaipur" }, guide: { href: "/guides/india-honeymoon-golden-triangle-itinerary", label: "Honeymoon itinerary" } },
  { icon: User, who: "Solo travellers", line: "One accountable local contact, a licensed guide, and portraits that are not selfies.", tour: { href: "/tours/taj-mahal-solo-portrait-photoshoot", label: "Solo portrait session" }, guide: { href: "/guides/is-india-safe-for-couples", label: "Honest safety guide" } },
  { icon: Users, who: "Families & groups", line: "One vehicle for everyone, pacing that works for children and grandparents alike.", tour: { href: "/tours/taj-mahal-group-luxury-coach-tour-from-delhi", label: "Group tour by luxury coach" }, guide: { href: "/guides/golden-triangle-with-kids", label: "Golden Triangle with kids" } },
  { icon: Camera, who: "Photographers", line: "The right gate at the right minute, the legal vantage points, and no tripod surprises.", tour: { href: "/tours/taj-mahal-guided-tour-with-photographer", label: "Guide + photographer" }, guide: { href: "/guides/taj-mahal-best-photo-spots", label: "Best photo spots" } },
  { icon: Timer, who: "Short on time", line: "A layover, a free day in Delhi, or a booking made two days out.", tour: { href: "/tours/last-minute-golden-triangle-tour", label: "Last-minute Golden Triangle" }, guide: { href: "/guides/taj-mahal-layover-tour-from-delhi-airport", label: "Taj on a layover" } },
] as const;

const levels = [
  { name: "Luxury", text: "Palace and five-star hotels, a private Innova or luxury coach, a Government-authorised photographer, every ticket arranged." },
  { name: "Classic", text: "Hand-picked four-star and heritage hotels, a private air-conditioned car with a professional driver, a licensed guide in each city." },
  { name: "Backpacker", text: "Your own stay and transport, our people: an English-speaking licensed guide for a full day at ₹5,000, or from ₹6,000 for a French, Spanish or German guide." },
];

export function TravelYourWay() {
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {travellers.map((t) => (
          <li key={t.who} className="relative flex flex-col rounded-[2rem] bg-surface p-6 transition-transform duration-500 active:scale-[0.98] hover:-translate-y-1">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-fg"><t.icon className="size-5" aria-hidden /></span>
            <h3 className="mt-4 font-display text-xl font-normal text-ink">{t.who}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.line}</p>
            <div className="mt-auto space-y-1.5 pt-4 text-sm font-semibold">
              <Link href={t.tour.href as "/tours"} className="flex items-center justify-between gap-2 text-primary after:absolute after:inset-0 after:content-[''] hover:underline underline-offset-4">{t.tour.label} <ArrowUpRight className="size-4 shrink-0" aria-hidden /></Link>
              <Link href={t.guide.href as "/guides"} className="relative z-10 flex items-center justify-between gap-2 text-ink/80 hover:text-ink hover:underline underline-offset-4">{t.guide.label} <ArrowUpRight className="size-4 shrink-0" aria-hidden /></Link>
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {levels.map((l) => (
          <div key={l.name} className="bg-bg px-6 py-6">
            <dt className="text-label font-semibold uppercase text-accent">{l.name}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink/85">{l.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-muted">Every level is private and custom-quoted. Cars are priced by model and size; guides and drivers are the same licensed professionals throughout.</p>
    </div>
  );
}
