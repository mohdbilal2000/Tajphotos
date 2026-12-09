"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { ArrowUpRight, BookOpen, Map } from "lucide-react";
import { ShortlistButton } from "@/components/shortlist/ShortlistButton";
import { cn } from "@/lib/utils";

export interface FeedItem {
  kind: "guide" | "tour";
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

// Varied heights are what make a masonry wall read as a feed rather than a grid of rectangles.
const SHAPES = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[2/3]", "aspect-[5/6]"];
const shape = (slug: string) => SHAPES[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % SHAPES.length];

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

      <ul className="mt-4 columns-2 gap-4 sm:columns-3 lg:columns-4">
        {shown.map((it) => (
          <li key={it.href} className="group relative mb-4 break-inside-avoid">
            <article className="overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-soft transition duration-500 hover:-translate-y-0.5 hover:shadow-lift">
              <div className={cn("relative overflow-hidden", shape(it.slug))}>
                <Image src={it.image} alt={it.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 31vw, 46vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-105" />
                <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wide text-white backdrop-blur">
                  {it.kind === "tour" ? <Map className="size-3" aria-hidden /> : <BookOpen className="size-3" aria-hidden />}
                  {it.kind === "tour" ? "Journey" : "Guide"}
                </span>
                {it.kind === "tour" && <ShortlistButton item={{ slug: it.slug, name: it.title, usd: it.usd ?? 0 }} className="absolute right-2 top-2 !size-9" />}
              </div>
              <div className="p-3.5">
                <h2 className="font-display text-[1.0625rem] font-normal leading-snug text-ink">
                  <Link href={it.href as "/guides"} className="after:absolute after:inset-0 after:content-['']">{it.title}</Link>
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">{it.blurb}</p>
                <p className="mt-2.5 flex items-center justify-between text-xs font-semibold text-primary">
                  <span>{it.meta ?? (it.kind === "tour" ? "Custom quote" : "Read the guide")}</span>
                  <ArrowUpRight className="size-4" aria-hidden />
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
