import { WhatsappIcon } from "@/components/ui/BrandIcons";
import Link from "next/link";
import Image from "next/image";
import {Star, BadgeCheck, CalendarCheck, Car, Ticket, Camera} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Tour } from "@/content/types";
import { getImage } from "@/content/images";
import { destinations } from "@/content";
import { ShortlistButton } from "@/components/shortlist/ShortlistButton";
import { Price } from "@/components/ui/Price";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { site } from "@/config/site";
import { cn, withoutBlur } from "@/lib/utils";
import { cancellationShort, startingPrice, isQuoteOnly } from "@/lib/tour";

/**
 * Up to three benefits, each derived from the tour's own data — never a blanket claim stamped on
 * every card. A perk appears only if the tour's `inclusions` or `cancellation` text supports it, so
 * a photoshoot (no car) and a car hire (no guide) show different, accurate lists.
 */
function perksFor(tour: Tour): { icon: LucideIcon; label: string }[] {
  const inc = tour.inclusions.join(" ").toLowerCase();
  const out: { icon: LucideIcon; label: string }[] = [];
  if (/photographer/.test(inc)) out.push({ icon: Camera, label: "Professional photographer" });
  if (/guide/.test(inc)) out.push({ icon: BadgeCheck, label: "Licensed guide" });
  if (/(car|chauffeur|vehicle)/.test(inc) && !/not included/.test(tour.transport.toLowerCase())) out.push({ icon: Car, label: "Private car and driver" });
  if (/entry ticket/.test(inc) && !/not included|payable separately/.test(inc.match(/[^.]*entry ticket[^.]*/)?.[0] ?? "")) out.push({ icon: Ticket, label: "Tickets included" });
  const cancel = cancellationShort(tour);
  // Cancellation is the purchase-risk answer, so it always keeps a slot when the tour offers it.
  const top = out.slice(0, cancel ? 2 : 3);
  if (cancel) top.push({ icon: CalendarCheck, label: cancel });
  return top;
}

/**
 * Journey card — our own implementation of the booking-card pattern, content entirely ours:
 * image with an icon badge and a hover "View tour" pill → duration (+ rating only when real) →
 * title → tagline → map-pin route → divider → derived benefits → "Starting from" price row with a
 * round arrow. The whole card is one click target via a stretched title link; the WhatsApp button
 * sits above it (`relative z-10`) because links cannot nest.
 */
/** `blur={false}` drops the inlined blur placeholder — use it for cards that render below the fold. */
export function TourCard({ tour, className, preload, blur = true, dark = false }: { tour: Tour; className?: string; preload?: boolean; blur?: boolean; dark?: boolean }) {
  const img = getImage(tour.heroImage);
  // Start city first (a Delhi day trip to Agra should read "Delhi · Agra", not just "Agra"), then the
  // destinations in visiting order, de-duplicated.
  const route = [...new Set([tour.startCity, ...tour.destinations.map((s) => destinations.find((d) => d.slug === s)?.name ?? s)])]
    .filter((n) => n && !/anywhere/i.test(n))
    .join(" · ");
  const perks = perksFor(tour);
  const name = tour.shortTitle ?? tour.title;
  const quote = isQuoteOnly(tour);
  return (
    <article className={cn("reveal group relative flex h-full flex-col rounded-[2rem] p-2.5 pb-4 transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98]", dark ? "bg-white/[0.07]" : "bg-surface", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-surface-2">
        <Image
          src={blur ? img.src : withoutBlur(img.src)}
          alt={img.alt}
          placeholder={blur ? "blur" : "empty"}
          preload={preload}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 88vw"
          className="size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/55 to-transparent" />
        {tour.badges?.[0] && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink">{tour.badges[0]}</span>
        )}
        <ShortlistButton item={{ slug: tour.slug, name, usd: quote ? 0 : startingPrice(tour) }} className="absolute right-3 top-3" />
        <p className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-3 text-sm font-medium text-white">
          <span>{tour.durationLabel}</span>
          {tour.rating && (
            <span className="inline-flex items-center gap-1"><Star className="size-3.5 fill-highlight text-highlight" aria-hidden />{tour.rating.value.toFixed(1)} ({tour.rating.count})</span>
          )}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-4">
        <h3 className={cn("font-sans text-lg font-semibold leading-snug tracking-tight", dark ? "text-white" : "text-ink")}>
          <Link href={`/tours/${tour.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:underline group-hover:decoration-ink/30 group-hover:underline-offset-4">
            {name}
          </Link>
        </h3>
        {route && <p className={cn("mt-1 truncate text-sm", dark ? "text-white/60" : "text-muted")}>{route}</p>}
        {perks.length > 0 && <p className={cn("mt-2 text-[0.8125rem] leading-relaxed", dark ? "text-white/70" : "text-ink/80")}>{perks.map((p) => p.label).join(" · ")}</p>}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className={cn("text-sm", dark ? "text-white/60" : "text-muted")}>
            {quote ? (
              <span className={cn("text-base font-semibold", dark ? "text-white" : "text-ink")}>Custom quote</span>
            ) : (
              <>From <span className={cn("text-lg font-bold", dark ? "text-white" : "text-ink")}><Price usd={startingPrice(tour)} /></span> {/per day/i.test(tour.priceNote) ? "a day" : "a person"}</>
            )}
          </p>
          <WhatsAppLink
            message={`Hi ${site.name}! I'm interested in "${name}". Is it available on my dates?`}
            event="whatsapp_click_card"
            className={cn("relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.8125rem] font-semibold transition", dark ? "bg-white text-ink hover:bg-whatsapp hover:text-ink" : "bg-bg text-whatsapp-ink ring-1 ring-border hover:bg-whatsapp-ink hover:text-white hover:ring-whatsapp-ink")}
            aria-label={`Ask about ${name} on WhatsApp`}
          >
            <WhatsappIcon className="size-4" /> Ask
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}

export function TourCardRow({ tours, className }: { tours: Tour[]; className?: string }) {
  return (
    <div className={cn("-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 scrollbar-none sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3", className)}>
      {tours.map((t) => (
        <TourCard key={t.slug} tour={t} className={cn("!h-auto shrink-0 snap-start sm:w-auto sm:max-w-none", tours.length === 1 ? "w-full" : "w-[78vw] max-w-[22rem]")} />
      ))}
    </div>
  );
}
