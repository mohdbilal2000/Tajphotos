"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Size = "s" | "m" | "l";
type Mode = "day" | "sepia" | "night";
const KEY = "tp-reader";

/**
 * Kindle-style reading settings: text size and page colour. They are set as data attributes on the
 * #reader element (styled in globals.css), remembered per visitor, and the page reads fine without them.
 */
export function ReaderControls() {
  const [size, setSize] = useState<Size>("m");
  const [mode, setMode] = useState<Mode>("day");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as { size?: Size; mode?: Mode };
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore a saved preference once
      if (saved.size) setSize(saved.size);
      if (saved.mode) setMode(saved.mode);
    } catch {}
  }, []);

  useEffect(() => {
    const el = document.getElementById("reader");
    if (!el) return;
    el.dataset.size = size;
    el.dataset.mode = mode;
    try { localStorage.setItem(KEY, JSON.stringify({ size, mode })); } catch {}
  }, [size, mode]);

  const btn = "grid size-9 place-items-center rounded-full text-sm font-semibold transition active:scale-90";
  return (
    <div role="group" aria-label="Reading settings" className="flex items-center gap-1 rounded-full bg-[var(--reader-chip)] p-1 text-[var(--reader-ink)]">
      {(["s", "m", "l"] as const).map((s, i) => (
        <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={size === s} aria-label={["Smaller text", "Medium text", "Larger text"][i]}
          className={cn(btn, size === s && "bg-[var(--reader-ink)] text-[var(--reader-bg)]")} style={{ fontSize: [12, 15, 18][i] }}>A</button>
      ))}
      <span aria-hidden className="mx-1 h-5 w-px bg-current opacity-20" />
      {([["day", "#fdfcfa", "Day"], ["sepia", "#f4ead7", "Sepia"], ["night", "#141210", "Night"]] as const).map(([m, c, label]) => (
        <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m} aria-label={`${label} page`}
          className={cn(btn, "ring-1 ring-current/20", mode === m && "ring-2 ring-[var(--reader-accent)]")}>
          <span className="size-5 rounded-full border border-black/15" style={{ background: c }} />
        </button>
      ))}
    </div>
  );
}
