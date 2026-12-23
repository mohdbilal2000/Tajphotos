import { UtensilsCrossed, BedDouble, Car } from "lucide-react";
import type { ItineraryDay } from "@/content/types";
import { InlineText } from "@/components/content/RichText";

/** Splits "05:45 AM - Pickup from your hotel" into its time and its text; lines without a time stay whole. */
function parseLine(line: string) {
  const m = line.match(/^0?(\d{1,2}:\d{2}\s?[AP]M)\s*[-–—:]\s*(.+)$/i);
  return m ? { time: m[1], text: m[2].charAt(0).toUpperCase() + m[2].slice(1) } : { time: null, text: line };
}

export function ItineraryTimeline({ days, className }: { days: ItineraryDay[]; className?: string }) {
  const multiDay = days.length > 1;
  return (
    <ol className={`space-y-4 ${className ?? ""}`}>
      {days.map((d) => (
        <li key={d.day} className="rounded-[2rem] bg-surface p-5 sm:p-8">
          <div className="flex items-start gap-4">
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-primary font-sans text-base font-semibold text-primary-fg">{d.day}</span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-accent">{multiDay ? `Day ${d.day}` : "Your day"}</p>
              <h3 className="font-sans text-xl font-semibold leading-snug tracking-tight text-ink">{d.title}</h3>
            </div>
          </div>
          <p className="mt-4 leading-relaxed text-muted"><InlineText text={d.summary} /></p>
          <ul className="mt-5">
            {d.details.map((line, i) => {
              const { time, text } = parseLine(line);
              return (
                <li key={i} className="relative flex gap-4 pb-5 pl-6 text-[0.9375rem] leading-relaxed text-ink/90 last:pb-0 before:absolute before:left-[0.1875rem] before:top-[0.6rem] before:h-full before:w-px before:bg-border last:before:hidden after:absolute after:left-0 after:top-[0.55rem] after:size-[0.4375rem] after:rounded-full after:bg-primary">
                  {time && <span className="w-[4.5rem] shrink-0 font-semibold tabular-nums text-ink">{time}</span>}
                  <span className="min-w-0"><InlineText text={text} /></span>
                </li>
              );
            })}
          </ul>
          {(d.meals || d.stay || d.drive) && (
            <div className="mt-5 flex flex-wrap gap-2 text-[0.8125rem] text-ink/85">
              {d.drive && <span className="inline-flex items-center gap-1.5 rounded-2xl bg-bg px-3.5 py-2"><Car className="size-4 shrink-0 text-primary" aria-hidden /> {d.drive}</span>}
              {d.meals && <span className="inline-flex items-center gap-1.5 rounded-2xl bg-bg px-3.5 py-2"><UtensilsCrossed className="size-4 shrink-0 text-primary" aria-hidden /> {d.meals}</span>}
              {d.stay && <span className="inline-flex items-center gap-1.5 rounded-2xl bg-bg px-3.5 py-2"><BedDouble className="size-4 shrink-0 text-primary" aria-hidden /> {d.stay}</span>}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
