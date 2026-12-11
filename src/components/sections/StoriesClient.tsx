"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import type { StaticImageData } from "next/image";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StoryView {
  key: string;
  label: string;
  cover: StaticImageData;
  slides: { image: StaticImageData; alt: string; text: string; cta: { label: string; href: string } }[];
}

const SEEN_KEY = "tp-stories-seen";
const readSeen = (): string[] => { try { return JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]"); } catch { return []; } };

/**
 * Instagram-style stories: gradient rings (grey once watched), a full-screen viewer with segmented
 * progress, tap right/left to move, press and hold to pause, swipe down or Esc to close. Progress is
 * a CSS animation, so there are no timers to drift; reduced-motion users advance by tapping only.
 */
export function StoriesClient({ stories }: { stories: StoryView[] }) {
  const [open, setOpen] = useState<{ s: number; i: number } | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const [paused, setPaused] = useState(false);
  const press = useRef<{ t: number; y: number; x: number } | null>(null);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setSeen(readSeen()); }, []); // eslint-disable-line react-hooks/set-state-in-effect -- client-only storage

  const markSeen = useCallback((key: string) => {
    setSeen((prev) => {
      if (prev.includes(key)) return prev;
      const next = [...prev, key];
      try { localStorage.setItem(SEEN_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const close = useCallback(() => { setOpen(null); setPaused(false); }, []);
  const go = useCallback((dir: 1 | -1) => {
    setOpen((o) => {
      if (!o) return o;
      const slides = stories[o.s].slides.length;
      const i = o.i + dir;
      if (i >= slides) { markSeen(stories[o.s].key); return o.s + 1 < stories.length ? { s: o.s + 1, i: 0 } : null; }
      if (i < 0) return o.s > 0 ? { s: o.s - 1, i: 0 } : { s: o.s, i: 0 };
      return { s: o.s, i };
    });
  }, [stories, markSeen]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); };
  }, [open, close, go]);

  const onDown = (e: React.PointerEvent) => {
    press.current = { t: Date.now(), y: e.clientY, x: e.clientX };
    holdTimer.current = setTimeout(() => setPaused(true), 180);
  };
  const onUp = (e: React.PointerEvent) => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    setPaused(false);
    const p = press.current; press.current = null;
    if (!p) return;
    if (e.clientY - p.y > 90) return close();
    if (Date.now() - p.t > 260) return; // a hold, not a tap
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    go(e.clientX - rect.left < rect.width * 0.32 ? -1 : 1);
  };

  const cur = open ? stories[open.s] : null;
  const slide = cur && open ? cur.slides[open.i] : null;

  return (
    <>
      <nav aria-label="Stories" className="bg-bg">
        <ul className="container-site scrollbar-none flex gap-4 overflow-x-auto py-5 sm:gap-6">
          {stories.map((s, n) => {
            const watched = seen.includes(s.key);
            return (
              <li key={s.key} className="shrink-0">
                <button type="button" onClick={() => { setOpen({ s: n, i: 0 }); markSeen(s.key); }} className="group flex w-[4.75rem] flex-col items-center gap-2 sm:w-24" aria-label={`Open ${s.label} story`}>
                  <span className={cn("rounded-full p-[3px] transition group-active:scale-90", watched ? "bg-ink/20" : "bg-gradient-to-tr from-highlight via-accent to-primary")}>
                    <span className="block rounded-full bg-bg p-[3px]">
                      <span className="relative block size-[4.1rem] overflow-hidden rounded-full sm:size-[4.9rem]">
                        <Image src={s.cover} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      </span>
                    </span>
                  </span>
                  <span className={cn("max-w-full truncate text-xs font-semibold sm:text-sm", watched ? "text-muted" : "text-ink")}>{s.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {cur && slide && open && (
        <div role="dialog" aria-modal="true" aria-label={`${cur.label} story`} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm">
          <div className="relative h-dvh w-full select-none overflow-hidden bg-ink text-white sm:h-[min(100dvh-2rem,54rem)] sm:max-w-[26rem] sm:rounded-[2rem]" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { if (holdTimer.current) clearTimeout(holdTimer.current); setPaused(false); }} style={{ touchAction: "pan-x" }}>
            <Image key={`${cur.key}-${open.i}`} src={slide.image} alt={slide.alt} fill priority sizes="(min-width:640px) 26rem, 100vw" className="story-zoom object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/90" />

            <div className="absolute inset-x-0 top-0 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <div className="flex gap-1" aria-hidden>
                {cur.slides.map((_, n) => (
                  <span key={n} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                    <span
                      key={n === open.i ? `a${cur.key}${open.i}` : n}
                      onAnimationEnd={n === open.i ? () => go(1) : undefined}
                      className={cn("block h-full origin-left bg-white", n < open.i && "scale-x-100", n > open.i && "scale-x-0", n === open.i && "story-bar")}
                      style={n === open.i ? { animationPlayState: paused ? "paused" : "running" } : undefined}
                    />
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <span className="relative size-9 overflow-hidden rounded-full ring-2 ring-white/70"><Image src={cur.cover} alt="" fill sizes="36px" className="object-cover" /></span>
                  <span className="text-[0.9375rem] font-semibold">{cur.label}</span>
                  <span className="text-sm text-white/60">{open.i + 1}/{cur.slides.length}</span>
                </span>
                <button type="button" onClick={close} onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} aria-label="Close story" className="grid size-11 place-items-center rounded-full bg-black/30 backdrop-blur"><X className="size-5" aria-hidden /></button>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <p className="font-display text-[1.75rem] font-light leading-[1.1]">{slide.text}</p>
              <Link href={slide.cta.href as Route} onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={close} className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[0.9375rem] font-semibold text-ink active:scale-95">
                {slide.cta.label} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
