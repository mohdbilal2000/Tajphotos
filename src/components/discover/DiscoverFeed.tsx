"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { ArrowUpRight, BookOpen, Map } from "lucide-react";
import { ShortlistButton } from "@/components/shortlist/ShortlistButton";
import { cn } from "@/lib/utils";

export interface FeedItem {
  kind: "guide" | "tour" | "photo";
  href: string;
  slug: string;
  title: string;
  blurb: string;
  image: StaticImageData;
  alt: string;
  topics: string[];
  meta?: string;
  /** Tours only: 0 means quote-only. */
  usd?: number;
}

export const TOPICS = [
  { key: "all", label: "All" },
  { key: "taj-mahal", label: "Taj Mahal" },
  { key: "photography", label: "Photography" },
  { key: "couples", label: "Couples" },
  { key: "history", label: "History & heritage" },
  { key: "agra", label: "Agra" },
  { key: "delhi", label: "Delhi" },
  { key: "jaipur", label: "Jaipur" },
  { key: "udaipur", label: "Udaipur" },
  { key: "planning", label: "Planning" },
  { key: "tours", label: "Tours" },
] as const;

/**
 * Real Pinterest proportions: photos keep their own shape (tall or wide, clamped so nothing is a
 * sliver); tours and guides take a varied shape from their slug, so the wall mixes vertical and
 * horizontal pins.
 */
const SHAPES = [3 / 4, 2 / 3, 4 / 5, 1, 4 / 3, 3 / 2];
function ratio(it: FeedItem) {
  if (it.kind === "photo") return Math.min(1.5, Math.max(2 / 3, it.image.width / it.image.height));
  return SHAPES[[...it.slug].reduce((n, c) => n + c.charCodeAt(0), 0) % SHAPES.length];
}

/** The pin wall itself, without filters: used by /discover and the homepage preview. */
export function PinGrid({ items, className }: { items: FeedItem[]; className?: string }) {
  return (
    <ul className={cn("columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4 xl:columns-5", className)}>
      {items.map((it) => (
        <li key={it.href + it.slug} className="group relative mb-3 break-inside-avoid sm:mb-4">
          <div className="relative overflow-hidden rounded-[1.25rem] bg-surface-2 transition-transform duration-300 group-active:scale-[0.98]" style={{ aspectRatio: ratio(it) }}>
            <Image src={it.image} alt={it.alt} fill sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 640px) 31vw, 47vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            {it.kind !== "photo" && (
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold text-ink">
                {it.kind === "tour" ? <Map className="size-3" aria-hidden /> : <BookOpen className="size-3" aria-hidden />}
                {it.kind === "tour" ? "Tour" : "Guide"}
              </span>
            )}
            {it.kind === "photo" && (
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 text-[0.8125rem] font-semibold leading-snug text-white">
                {it.title}<span className="block text-[0.6875rem] font-normal opacity-80">{it.meta}</span>
              </p>
            )}
            {it.kind === "tour" && <ShortlistButton item={{ slug: it.slug, name: it.title, usd: it.usd ?? 0 }} className="absolute right-2 top-2 z-10 !size-9" />}
          </div>
          {it.kind === "photo" ? (
            <Link href={it.href as "/guides"} aria-label={`${it.title}, ${it.meta}`} className="absolute inset-0" />
          ) : (
            <div className="px-1 pt-2">
              <h3 className="line-clamp-2 font-sans text-[0.9375rem] font-semibold leading-snug text-ink">
                <Link href={it.href as "/guides"} className="after:absolute after:inset-0 after:content-['']">{it.title}</Link>
              </h3>
              <p className="mt-0.5 flex items-center justify-between text-xs text-muted">
                <span>{it.meta}</span>
                <ArrowUpRight className="size-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden />
              </p>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export function DiscoverFeed({ items }: { items: FeedItem[] }) {
  const [topic, setTopic] = useState<string>("all");

  useEffect(() => {
    const t = new URLSearchParams(location.search).get("topic");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (t && TOPICS.some((x) => x.key === t)) setTopic(t);
  }, []);

  const pick = (key: string) => {
    setTopic(key);
    const url = new URL(location.href);
    if (key === "all") url.searchParams.delete("topic"); else url.searchParams.set("topic", key);
    history.replaceState(null, "", url);
  };

  const shown = useMemo(() => items.filter((i) => topic === "all" || (topic === "tours" ? i.kind === "tour" : i.topics.includes(topic))), [items, topic]);

  return (
    <div>
      <div className="sticky top-[4.25rem] z-20 -mx-4 border-b border-border bg-bg/90 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-full sm:border sm:px-3" role="tablist" aria-label="Filter by interest">
        <div className="scrollbar-none flex gap-2 overflow-x-auto">
          {TOPICS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={topic === t.key}
              onClick={() => pick(t.key)}
              className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition active:scale-95", topic === t.key ? "bg-ink text-bg" : "bg-surface text-ink hover:bg-surface-2")}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">{shown.length} {shown.length === 1 ? "pin" : "pins"}</p>

      <PinGrid items={shown} className="mt-4" />
    </div>
  );
}
