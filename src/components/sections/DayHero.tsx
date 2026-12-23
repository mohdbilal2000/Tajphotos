"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DayStop {
  /** Minutes after midnight; the clock runs between stops as the visitor drags. */
  minutes: number;
  place: string;
  note: string;
  image: StaticImageData;
  alt: string;
  credit: string;
  /** Colour of the light at this hour: tints the sky and fills the slider's sun. */
  light: string;
}

const HOLD_MS = 4600;
const GLIDE_MS = 1500;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function clock(minutes: number) {
  const m = Math.round(minutes / 5) * 5;
  const h = Math.floor(m / 60);
  return { time: `${h % 12 || 12}:${String(m % 60).padStart(2, "0")}`, half: h < 12 ? "AM" : "PM" };
}

/**
 * The homepage's signature: the Taj Mahal changes colour through the day, so the visitor drags
 * through the day. The slider is continuous — photographs dissolve into one another and the clock
 * runs with the thumb — then settles on the nearest hour when let go. On phones the photograph fills
 * the upper part of the screen and fades into ink, so the whole monument is in frame and the words
 * never sit on marble. It plays by itself until touched, and holds still for reduced motion.
 */
export function DayHero({ stops, title }: { stops: DayStop[]; title: string }) {
  const last = stops.length - 1;
  const [pos, setPos] = useState(0);
  const [warm, setWarm] = useState(false); // later photographs load only once the first has had the network to itself
  const posRef = useRef(0);
  const frame = useRef(0);
  const touched = useRef(false);

  const move = useCallback((p: number) => { posRef.current = p; setPos(p); }, []);

  const glide = useCallback((to: number, ms: number) => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return move(to);
    const from = posRef.current;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      move(from + (to - from) * ease(t));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [move]);

  useEffect(() => {
    const id = setTimeout(() => setWarm(true), 1200);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!warm || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (touched.current || document.hidden) return;
      const at = Math.round(posRef.current);
      glide(at >= last ? 0 : at + 1, GLIDE_MS);
    }, HOLD_MS);
    return () => { clearInterval(id); cancelAnimationFrame(frame.current); };
  }, [warm, last, glide]);

  const take = () => { touched.current = true; setWarm(true); cancelAnimationFrame(frame.current); };
  const goTo = (n: number) => { take(); glide(Math.max(0, Math.min(last, n)), 700); };

  const near = Math.round(pos);
  const s = stops[near];
  const a = Math.floor(pos);
  const b = Math.min(last, a + 1);
  const now = clock(stops[a].minutes + (stops[b].minutes - stops[a].minutes) * (pos - a));
  // The caption belongs to one hour, so it dims while the light is between two.
  const settled = 1 - Math.min(1, Math.abs(pos - near) * 2.2);

  return (
    <section className="relative isolate flex min-h-[calc(100svh-11rem)] flex-col justify-end overflow-hidden bg-ink text-white lg:min-h-[calc(100svh-8.25rem)]">
      <div className="day-photo absolute inset-x-0 top-0 -z-20 h-[68%] lg:h-full">
        {stops.map((st, n) => (n === 0 || warm) && (
          <Image
            key={st.minutes}
            src={st.image}
            alt={n === near ? st.alt : ""}
            aria-hidden={n !== near}
            fill
            sizes="(max-width: 640px) 160vw, 100vw"
            preload={n === 0}
            fetchPriority={n === 0 ? "high" : "low"}
            placeholder="empty"
            className="object-cover"
            // Each photograph sits above the one before it and fades in as the slider approaches.
            style={{ opacity: Math.max(0, Math.min(1, pos - n + 1)), visibility: pos - n + 1 <= 0 ? "hidden" : "visible" }}
          />
        ))}
        <div aria-hidden className="absolute inset-0 opacity-25 mix-blend-soft-light transition-colors duration-700" style={{ backgroundColor: s.light }} />
      </div>
      <div aria-hidden className="day-shade absolute inset-0 -z-10" />

      <div className="container-site stagger relative pb-2 pt-32 lg:pb-10 lg:pt-28">
        <p aria-hidden className="flex items-end gap-3 font-display text-[clamp(4.5rem,11vw,9rem)] font-light leading-[0.8] tracking-[-0.045em] tabular-nums">
          {now.time}
          <span className="pb-0.5 font-sans text-[0.9375rem] font-semibold leading-tight tracking-normal lg:pb-2 lg:text-lg">
            <span className="block font-normal text-white/75">{now.half}</span>
            <span style={{ opacity: 0.2 + settled * 0.8 }}>{s.place}</span>
          </span>
        </p>
        <h1 className="mt-5 max-w-xl font-sans text-[1.375rem] leading-snug tracking-tight sm:text-3xl" style={{ fontWeight: 600 }}>{title}</h1>
        <p className="mt-2.5 hidden max-w-md text-[0.9375rem] leading-relaxed text-white/80 sm:block" style={{ opacity: 0.25 + settled * 0.75 }}>
          {s.note}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
          <Link href="/tours" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[0.9375rem] font-semibold text-ink transition hover:-translate-y-0.5 active:scale-95">
            See the tours <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/plan-my-trip" className="py-2 text-[0.9375rem] font-semibold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white">Plan my trip</Link>
        </div>

        <div className="mt-4 lg:mt-10">
          <label htmlFor="day-scrub" className="sr-only">Drag through the day at the Taj Mahal</label>
          <input
            id="day-scrub"
            type="range"
            min={0}
            max={last}
            step={0.01}
            value={pos}
            aria-valuetext={`${clock(s.minutes).time} ${clock(s.minutes).half}, ${s.place}`}
            onPointerDown={take}
            onChange={(e) => { take(); move(Number(e.target.value)); }}
            onPointerUp={() => glide(Math.round(posRef.current), 450)}
            onKeyDown={(e) => {
              const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
              if (!step) return;
              e.preventDefault();
              goTo(Math.round(posRef.current) + step);
            }}
            className="day-scrub block w-full"
            style={{ "--at": `${(pos / last) * 100}%`, "--light": s.light } as React.CSSProperties}
          />
          <ol className="flex justify-between text-[0.6875rem] font-medium tabular-nums text-white/60 sm:text-xs" aria-hidden>
            {stops.map((st, n) => (
              <li key={st.minutes}>
                <button type="button" tabIndex={-1} onClick={() => goTo(n)} className={cn("py-2 transition-colors hover:text-white", n === near && "font-semibold text-white")}>{clock(st.minutes).time}</button>
              </li>
            ))}
          </ol>
          <p className="mt-2 hidden text-[0.6875rem] text-white/50 lg:block">Photo: {s.credit}</p>
        </div>
      </div>
    </section>
  );
}
