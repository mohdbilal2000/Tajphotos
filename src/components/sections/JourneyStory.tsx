"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight, BookOpen, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Chapter {
  time: string;
  place: string;
  title: string;
  body: string;
  fact: string;
  image: StaticImageData;
  alt: string;
  destination: { href: string; label: string };
  guide?: { href: string; label: string };
  tour?: { href: string; label: string };
}

/**
 * A swipeable rail of full-height story cards: one photograph, one moment, a fact and three ways
 * onward (city, reading, tour). Native scroll-snap does the swiping, so it is smooth on a phone and
 * works with a trackpad, arrow keys and the two buttons. Cards beyond the active one sit slightly
 * back so the eye lands on one at a time.
 */
export function JourneyStory({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLUListElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const root = rail.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting && e.intersectionRatio > 0.6) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { root, threshold: [0.6] },
    );
    cards.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (n: number) => {
    const el = cards.current[Math.max(0, Math.min(chapters.length - 1, n))];
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <div>
      <ul ref={rail} aria-label="The trip, one stop at a time" className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 scrollbar-none sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        {chapters.map((c, i) => (
          <li
            key={c.title}
            data-i={i}
            ref={(el) => { cards.current[i] = el; }}
            className={cn("relative aspect-[3/5] w-[82vw] max-w-[26rem] shrink-0 snap-center overflow-hidden rounded-[2rem] bg-ink text-white transition-all duration-500 sm:aspect-[3/4.4] sm:w-[24rem]", i === active ? "scale-100" : "scale-[0.96] opacity-80")}
          >
            <Image src={c.image} alt={c.alt} fill sizes="(min-width:640px) 24rem, 82vw" className={cn("object-cover transition-transform duration-[6000ms] ease-out motion-reduce:transition-none", i === active ? "scale-110" : "scale-100")} />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 via-45% to-ink/0" />
            <Link href={(c.tour?.href ?? c.destination.href) as "/tours"} aria-label={`${c.place}: ${c.title}`} tabIndex={-1} className="absolute inset-0" />
            <div className="absolute inset-x-0 top-0 flex gap-1.5 p-4" aria-hidden>
              {chapters.map((x, n) => <span key={x.title} className={cn("h-[3px] flex-1 rounded-full", n <= i ? "bg-white" : "bg-white/30")} />)}
            </div>
            <div className="absolute inset-x-0 top-8 flex items-center justify-between px-5 text-sm font-semibold">
              <span className="rounded-full bg-black/35 px-3 py-1.5 backdrop-blur">{c.time}</span>
              <span className="inline-flex items-center gap-1 text-white/85"><MapPin className="size-3.5" aria-hidden />{c.place}</span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6 [&_a]:pointer-events-auto">
              <h3 className="font-display text-[1.75rem] leading-[1.05] sm:text-[2.125rem]">{c.title}</h3>
              <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-white/90">{c.body}</p>
              <p className="mt-3 hidden text-[0.8125rem] leading-relaxed text-white/65 sm:block">{c.fact}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={c.destination.href as "/destinations"} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold backdrop-blur transition hover:bg-white hover:text-ink">
                  <MapPin className="size-3.5" aria-hidden /> {c.destination.label}
                </Link>
                {c.guide && (
                  <Link href={c.guide.href as "/guides"} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold backdrop-blur transition hover:bg-white hover:text-ink">
                    <BookOpen className="size-3.5" aria-hidden /> Read first
                  </Link>
                )}
                {c.tour && (
                  <Link href={c.tour.href as "/tours"} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink transition hover:-translate-y-0.5">
                    {c.tour.label} <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="group" aria-label="Choose a stop">
          {chapters.map((c, i) => (
            <button key={c.title} type="button" onClick={() => go(i)} aria-label={`${c.place}, ${c.time}`} aria-current={i === active} className={cn("h-2.5 rounded-full transition-all", i === active ? "w-8 bg-ink" : "w-2.5 bg-ink/25 hover:bg-ink/50")} />
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous stop" className="grid size-12 place-items-center rounded-full bg-surface ring-1 ring-border transition hover:bg-ink hover:text-white disabled:opacity-30"><ArrowLeft className="size-5" aria-hidden /></button>
          <button type="button" onClick={() => go(active + 1)} disabled={active === chapters.length - 1} aria-label="Next stop" className="grid size-12 place-items-center rounded-full bg-surface ring-1 ring-border transition hover:bg-ink hover:text-white disabled:opacity-30"><ArrowRight className="size-5" aria-hidden /></button>
        </div>
      </div>
    </div>
  );
}
