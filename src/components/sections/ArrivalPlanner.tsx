"use client";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import {ArrowUpRight, RotateCcw} from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { cn } from "@/lib/utils";

/**
 * A short conversation instead of a form: where are you, how long have you got, and an honest
 * answer about what fits. Every reply restates facts already published in the guides it links to
 * (drive times, the Friday closure, the Bengaluru flight pattern) — nothing new is promised here.
 */
type Abroad = "usa" | "uk" | "germany" | "australia" | "abroad";
type Origin = "delhi" | "mumbai" | "bengaluru" | "india" | Abroad;
type Span = "day" | "night" | "short" | "long";

/** Most guests plan from home, so home countries come first; "Already in India" opens the city list. */
const COUNTRIES: { key: Abroad | "here"; label: string }[] = [
  { key: "usa", label: "USA" },
  { key: "uk", label: "UK" },
  { key: "germany", label: "Germany" },
  { key: "australia", label: "Australia" },
  { key: "abroad", label: "Another country" },
  { key: "here", label: "Already in India" },
];

const CITIES: { key: Origin; label: string }[] = [
  { key: "delhi", label: "Delhi" },
  { key: "mumbai", label: "Mumbai" },
  { key: "bengaluru", label: "Bengaluru" },
  { key: "india", label: "Another Indian city" },
];

const SPANS: { key: Span; label: string }[] = [
  { key: "day", label: "Just one day" },
  { key: "night", label: "One night" },
  { key: "short", label: "2–3 days" },
  { key: "long", label: "4 days or more" },
];

/** Countries with their own planning page under /for. */
const COUNTRY: Record<Exclude<Abroad, "abroad">, { name: string; label: string }> = {
  usa: { name: "the USA", label: "Planning from the USA" },
  uk: { name: "the UK", label: "Planning from the UK" },
  germany: { name: "Germany", label: "Planning from Germany" },
  australia: { name: "Australia", label: "Planning from Australia" },
};
const isAbroad = (o: Origin): o is Abroad => o === "abroad" || o in COUNTRY;

interface Reply { text: string[]; links: { href: string; label: string }[] }

const FLIGHT_NOTE = "Flight times change, so send us your flight number and we plan around it.";
const g = (slug: string, label: string) => ({ href: `/guides/${slug}`, label });
const t = (slug: string, label: string) => ({ href: `/tours/${slug}`, label });

function reply(origin: Origin, span: Span): Reply {
  if (!isAbroad(origin) || origin === "abroad") return route(origin, span);
  // Same honest route advice, plus the page written for that country in place of the last generic link.
  const r = route("abroad", span);
  return { text: r.text, links: [...r.links.slice(0, 2), { href: `/for/${origin}`, label: COUNTRY[origin].label }] };
}

function route(origin: Origin, span: Span): Reply {
  if (span === "long") {
    const viaFlight = origin === "mumbai" || origin === "bengaluru" || origin === "india";
    return {
      text: [
        "Four days is the comfortable Golden Triangle: Delhi, Agra and Jaipur, a day in each and unhurried drives between them.",
        viaFlight
          ? "Fly into Delhi and home from Jaipur. That saves a full day of driving back to where you started."
          : "With six or seven days you can add tigers at Ranthambore or the lakes of Udaipur.",
      ],
      links: [t("golden-triangle-tour-4-days", "4-day Golden Triangle"), t("golden-triangle-tour-7-days-with-udaipur", "7 days with Udaipur"), origin === "mumbai" ? g("golden-triangle-from-mumbai-flights-itinerary", "Planning from Mumbai") : g("golden-triangle-itinerary", "How the route works")],
    };
  }
  if (origin === "delhi") {
    if (span === "day") return {
      text: ["One day works well from Delhi. Agra is about 230 km away, three to four hours by private car, or 1 hour 40 minutes on the Gatimaan Express.", "You see the Taj Mahal and Agra Fort and are back in Delhi by evening. Any day except Friday, when the Taj Mahal is closed."],
      links: [t("same-day-taj-mahal-tour-by-car", "Same-day tour by car"), t("taj-mahal-tour-by-gatimaan-express", "By Gatimaan Express"), g("delhi-to-agra", "Delhi to Agra, compared")],
    };
    if (span === "night") return {
      text: ["One night is the better way to do it. Drive down in the afternoon, watch the sunset from Mehtab Bagh, and be at the Taj Mahal gate when it opens at sunrise.", "That first hour is the quietest and the best light of the day."],
      links: [t("taj-mahal-sunrise-tour-from-delhi", "Sunrise tour from Delhi"), t("taj-mahal-sunrise-tour-with-photographer", "With a photographer"), g("taj-mahal-sunrise-vs-sunset", "Sunrise or sunset?")],
    };
    return {
      text: ["With two or three days you can do Agra properly and add Jaipur: the Taj Mahal at sunrise, Fatehpur Sikri on the road, then Amber Fort.", "If you are booking only a day or two ahead, that is fine. We usually have cars and guides available, subject to availability."],
      links: [t("last-minute-golden-triangle-tour", "Last-minute Golden Triangle"), t("golden-triangle-tour-4-days", "4-day Golden Triangle"), g("jaipur-in-2-days", "Jaipur in 2 days")],
    };
  }
  if (origin === "bengaluru") {
    if (span === "day") return {
      text: ["Honest answer: same-day from Bengaluru is hard. The direct IndiGo flight reaches Agra around midday and the same aircraft flies back soon after.", "It can be done through Delhi, but that is about 20 hours door to door. One night in Agra is the trip we would recommend."],
      links: [g("taj-mahal-from-bangalore-flights-itinerary", "Bangalore to Agra: flights and plan")],
    };
    if (span === "night") return {
      text: ["One night is the sweet spot from Bengaluru. Land in Agra around midday on the direct flight, see Agra Fort and the sunset from Mehtab Bagh, then the Taj Mahal at sunrise before your afternoon flight home.", `Avoid landing on a Thursday, because the Taj Mahal is closed on Fridays. ${FLIGHT_NOTE}`],
      links: [g("taj-mahal-from-bangalore-flights-itinerary", "Bangalore to Agra: flights and plan"), t("agra-city-tour", "Agra city tour"), g("where-to-stay-in-agra", "Where to stay")],
    };
    return {
      text: ["With two or three days, fly direct to Agra, see the Taj Mahal at sunrise and Fatehpur Sikri, then drive on to Jaipur or Delhi and fly home from there.", FLIGHT_NOTE],
      links: [g("taj-mahal-from-bangalore-flights-itinerary", "Bangalore to Agra: flights and plan"), t("last-minute-golden-triangle-tour", "Last-minute Golden Triangle"), t("private-car-and-driver-india", "Car and driver")],
    };
  }
  if (origin === "mumbai") {
    if (span === "day") return {
      text: ["Honest answer: one day from Mumbai is a stretch. It means the first flight to Delhi, three to four hours of driving each way, and a late flight back.", "Tell us your date and we will check whether a direct Agra flight runs. If not, one night is the plan that works."],
      links: [g("golden-triangle-from-mumbai-flights-itinerary", "Planning from Mumbai")],
    };
    if (span === "night") return {
      text: ["One night works. Take a morning flight to Delhi, about two hours, and we drive you to Agra for Agra Fort and the sunset. The Taj Mahal at sunrise, then back to Delhi for an evening flight.", FLIGHT_NOTE],
      links: [g("golden-triangle-from-mumbai-flights-itinerary", "Planning from Mumbai"), t("taj-mahal-sunrise-tour-from-delhi", "Sunrise tour from Delhi")],
    };
    return {
      text: ["Three days covers the whole Golden Triangle if you fly into Delhi and home from Jaipur. With two days, do Delhi and Agra.", "Set the Agra day first, because the Taj Mahal is closed on Fridays, and we build the rest around it."],
      links: [g("golden-triangle-from-mumbai-flights-itinerary", "Planning from Mumbai"), t("last-minute-golden-triangle-tour", "Last-minute Golden Triangle"), t("golden-triangle-tour-4-days", "4-day Golden Triangle")],
    };
  }
  if (origin === "india") {
    if (span === "day" || span === "night") return {
      text: ["From most Indian cities the route is a flight to Delhi and a three-to-four-hour drive to Agra, so plan on one night rather than a same-day return.", "A few cities also have direct flights to Agra on some days. Tell us where you are and we will check what runs on your date."],
      links: [g("agra-in-one-day", "Agra in one day"), t("taj-mahal-sunrise-tour-from-delhi", "Sunrise tour from Delhi")],
    };
    return {
      text: ["Fly into Delhi, drive to Agra for the Taj Mahal at sunrise, and carry on to Jaipur if you have the third day. Flying home from Jaipur saves the drive back.", "Booking a day or two ahead is fine. We usually have cars and guides available, subject to availability."],
      links: [t("last-minute-golden-triangle-tour", "Last-minute Golden Triangle"), g("golden-triangle-itinerary", "How the route works")],
    };
  }
  // abroad
  if (span === "day") return {
    text: ["If it is a long layover in Delhi, the Taj Mahal can fit: you need about 14 hours between flights as a practical minimum.", "For a first trip to India, though, give it at least four days."],
    links: [g("taj-mahal-layover-tour-from-delhi-airport", "Taj Mahal on a layover"), g("india-e-visa", "India e-visa")],
  };
  return {
    text: ["Most international flights land in Delhi, and Agra is three to four hours from there by private car. With one night you get the Taj Mahal at sunrise. With three days you can add Jaipur.", "Before you book flights, check the e-visa and avoid putting Agra on a Friday."],
    links: [t("taj-mahal-sunrise-tour-from-delhi", "Sunrise tour from Delhi"), g("india-e-visa", "India e-visa"), g("golden-triangle-itinerary", "How the route works")],
  };
}

/** "6:12 PM, Thursday" in Agra, plus the one fact that depends on the day: the Friday closure. */
function agraNow() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true }).format(now).toUpperCase();
  const day = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "long" }).format(now);
  const note = day === "Friday" ? "The Taj Mahal is closed today, as it is every Friday." : day === "Thursday" ? "The Taj Mahal is open today and closed tomorrow, Friday." : "The Taj Mahal is open today, sunrise to sunset.";
  return { time, day, note };
}

function Bubble({ from, children, className }: { from: "us" | "you"; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex", from === "you" ? "justify-end" : "justify-start")}>
      <div className={cn(
        "planner-pop max-w-[34rem] px-5 py-3.5 text-[0.9375rem] leading-relaxed",
        from === "us" ? "rounded-[1.5rem] rounded-bl-md bg-surface text-ink shadow-[0_1px_0_var(--color-border)] ring-1 ring-border" : "rounded-[1.5rem] rounded-br-md bg-primary text-primary-fg",
        className,
      )}>{children}</div>
    </div>
  );
}

function Chips<T extends string>({ options, onPick, label }: { options: { key: T; label: string }[]; onPick: (k: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="planner-pop flex flex-wrap justify-end gap-2">
      {options.map((o) => (
        <button key={o.key} type="button" onClick={() => onPick(o.key)} className="rounded-full border border-primary/30 bg-bg px-4 py-2.5 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-fg active:scale-95">
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function ArrivalPlanner() {
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [here, setHere] = useState(false);
  const [span, setSpan] = useState<Span | null>(null);
  const [typing, setTyping] = useState(false);
  const [now, setNow] = useState<ReturnType<typeof agraNow> | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- clock is client-only; the server renders without it
    setNow(agraNow());
    const id = setInterval(() => setNow(agraNow()), 30_000);
    return () => clearInterval(id);
  }, []);

  // A short "typing" beat before each of our replies, so the answer arrives like a message.
  const say = (fn: () => void) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    fn();
    if (reduce) return;
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 650);
  };

  const originLabel = [...COUNTRIES, ...CITIES].find((o) => o.key === origin)?.label;
  const spanLabel = SPANS.find((s) => s.key === span)?.label;
  const answer = origin && span ? reply(origin, span) : null;
  const waMessage = origin && span
    ? `Hi TajPhotos, I'm ${origin === "abroad" ? "travelling from abroad" : isAbroad(origin) ? `travelling from ${COUNTRY[origin].name}` : origin === "india" ? "in India (city: )" : `in ${originLabel}`} and have ${spanLabel?.toLowerCase()}. My dates are: `
    : "Hi TajPhotos, I'd like help planning a Taj Mahal trip.";

  return (
    <section aria-labelledby="planner-title" className="relative overflow-hidden bg-bg py-14 sm:py-20">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-highlight/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="container-site relative">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-fg">
              TP
              <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-2 border-bg bg-whatsapp" />
            </span>
            <div>
              <h2 id="planner-title" className="font-serif text-xl leading-tight text-ink sm:text-2xl">Tell us where you&apos;re coming from. We&apos;ll tell you what fits.</h2>
              <p className="mt-0.5 text-xs text-muted" aria-live="polite">
                {now ? `${now.time} in Agra, ${now.day}. ${now.note}` : "Our team in Agra, on WhatsApp 7 AM to 11 PM IST."}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <Bubble from="us">Hi, welcome. Where are you travelling from?</Bubble>
            {!origin && !here && <Chips label="Where you are travelling from" options={COUNTRIES} onPick={(k) => say(() => (k === "here" ? setHere(true) : setOrigin(k)))} />}
            {here && <Bubble from="you">Already in India</Bubble>}
            {here && !(typing && !origin) && <Bubble from="us">Good. Which city are you in now?</Bubble>}
            {here && !origin && !typing && <Chips label="City you are in" options={CITIES} onPick={(k) => say(() => setOrigin(k))} />}
            {origin && <Bubble from="you">{originLabel}</Bubble>}

            {origin && !(typing && !span) && <Bubble from="us">And how much time can you spare for the Taj Mahal?</Bubble>}
            {origin && !span && !typing && <Chips label="Time you have" options={SPANS} onPick={(k) => say(() => setSpan(k))} />}
            {span && <Bubble from="you">{spanLabel}</Bubble>}

            {typing && (
              <Bubble from="us" className="py-4">
                <span className="flex gap-1.5" aria-label="Typing">
                  {[0, 1, 2].map((i) => <span key={i} className="planner-dot size-2 rounded-full bg-muted" style={{ animationDelay: `${i * 140}ms` }} />)}
                </span>
              </Bubble>
            )}

            {answer && !typing && (
              <>
                <Bubble from="us">
                  <div aria-live="polite" className="space-y-2.5">
                    {answer.text.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </Bubble>
                <div className="planner-pop flex flex-wrap gap-2 pl-1">
                  {answer.links.map((l) => (
                    <Link key={l.href} href={l.href as Route} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink ring-1 ring-border transition hover:-translate-y-0.5 hover:ring-primary">
                      {l.label}<ArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  ))}
                </div>
                <div className="planner-pop flex flex-wrap items-center gap-3 pt-2">
                  <WhatsAppLink message={waMessage} event="planner_whatsapp" className="inline-flex items-center gap-2 rounded-full bg-whatsapp-ink px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 active:scale-95">
                    <WhatsappIcon className="size-4" />Continue on WhatsApp
                  </WhatsAppLink>
                  <button type="button" onClick={() => { setOrigin(null); setHere(false); setSpan(null); }} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:text-ink">
                    <RotateCcw className="size-3.5" aria-hidden />Start again
                  </button>
                </div>
                <p className="pl-1 text-xs text-muted">Every trip is quoted to your timing and budget. A real person replies, usually in about 15 minutes.</p>
              </>
            )}
            <div ref={endRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
