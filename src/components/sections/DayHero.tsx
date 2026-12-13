"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DayStop {
  time: string;
  place: string;
  note: string;
  image: StaticImageData;
  alt: string;
  credit: string;
  /** Sky tint laid over the photo so each hour of the day feels different. */
  tint: string;
}

/**
 * The homepage's signature: the Taj Mahal changes colour through the day, so the visitor drags
 * through the day. Each stop swaps the photograph, the clock and the caption; the page behind it
 * takes the tint of the hour. Keyboard operable (it is a real range input), auto-advances until the
 * visitor touches it, and stands still for anyone who prefers reduced motion.
 */
export function DayHero({ stops, title }: { stops: DayStop[]; title: string }) {
  const [i, setI] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!touched.current) setI((v) => (v + 1) % stops.length);
    }, 5200);
    return () => clearInterval(id);
  }, [stops.length]);

  const s = stops[i];
  const pick = (n: number) => { touched.current = true; setI(n); };

  return (
    <section className="relative isolate flex min-h-[calc(100svh-6rem)] flex-col justify-end overflow-hidden bg-ink text-white">
      {stops.map((st, n) => (
        <Image
          key={st.time}
          src={st.image}
          alt={n === i ? st.alt : ""}
          aria-hidden={n !== i}
          fill
          sizes="100vw"
          preload={n === 0}
          placeholder="empty"
          className={cn("-z-20 object-cover transition-opacity duration-[1400ms] ease-out", n === i ? "opacity-100" : "opacity-0")}
        />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 transition-colors duration-[1400ms]" style={{ background: `linear-gradient(to top, rgb(10 9 8 / 0.92) 0%, rgb(10 9 8 / 0.35) 45%, ${s.tint} 100%)` }} />

      <div className="container-site stagger relative pb-8 pt-28 sm:pb-12">
        <p className="font-display text-[clamp(3.5rem,10vw,8.5rem)] font-normal leading-[0.82] tracking-tighter" aria-live="polite">
          {s.time}
        </p>
        <h1 className="mt-5 max-w-xl font-sans text-xl leading-snug sm:text-2xl" style={{ fontWeight: 600 }}>{title}</h1>
        <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-white/80">
          <span className="font-semibold text-white">{s.place}.</span> {s.note}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/tours" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[0.9375rem] font-semibold text-ink transition hover:-translate-y-0.5 active:scale-95">
            See the tours <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/discover" className="text-[0.9375rem] font-semibold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white">Browse the feed</Link>
        </div>

        <div className="mt-10">
          <label htmlFor="day-scrub" className="sr-only">Drag through the day at the Taj Mahal</label>
          <input
            id="day-scrub"
            type="range"
            min={0}
            max={stops.length - 1}
            step={1}
            value={i}
            onChange={(e) => pick(Number(e.target.value))}
            className="day-scrub w-full"
          />
          <ol className="mt-3 flex justify-between text-xs font-medium text-white/60" aria-hidden>
            {stops.map((st, n) => (
              <li key={st.time}>
                <button type="button" tabIndex={-1} onClick={() => pick(n)} className={cn("transition hover:text-white", n === i && "text-white")}>{st.time}</button>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[0.6875rem] text-white/45">Photo: {s.credit}</p>
        </div>
      </div>
    </section>
  );
}
