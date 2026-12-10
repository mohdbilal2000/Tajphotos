"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Map as LMap, LayerGroup } from "leaflet";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";
import type { AtlasStop, AtlasRoute } from "./AtlasClient";

/**
 * Real map, no key, no cost: Leaflet on OpenStreetMap tiles (attribution shown, as the tile policy
 * asks; fine at our traffic, move to a hosted tile plan if the site grows a lot). Pick a route and it is drawn between the real city centres; tap a pin for the place, its
 * tours and its guides. The map loads on the client only, so the page still renders without it.
 */
export function LeafletAtlas({ stops, routes }: { stops: AtlasStop[]; routes: AtlasRoute[] }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const lib = useRef<typeof import("leaflet") | null>(null);
  const [route, setRoute] = useState(routes[0].key);
  const [pick, setPick] = useState<string>("agra");
  const [ready, setReady] = useState(false);
  const active = routes.find((r) => r.key === route) ?? routes[0];
  const stop = stops.find((s) => s.key === pick) ?? stops[0];

  useEffect(() => {
    let dead = false;
    (async () => {
      const L = await import("leaflet");
      if (dead || !el.current || map.current) return;
      lib.current = L;
      const m = L.map(el.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([26.6, 76.2], 6);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 14,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(m);
      layer.current = L.layerGroup().addTo(m);
      map.current = m;
      setReady(true);
    })();
    return () => { dead = true; map.current?.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    const L = lib.current, m = map.current, g = layer.current;
    if (!ready || !L || !m || !g) return;
    g.clearLayers();
    const byKey = new Map(stops.map((s) => [s.key, s]));
    const pts = active.path.map((k) => byKey.get(k)).filter((s): s is AtlasStop => Boolean(s));
    const latlngs = pts.map((s) => [s.lat, s.lng] as [number, number]);
    L.polyline(latlngs, { color: "#8a3b22", weight: 4, opacity: 0.85, dashArray: undefined }).addTo(g);
    stops.forEach((s) => {
      const on = active.path.includes(s.key);
      const icon = L.divIcon({
        className: "",
        html: `<span style="display:block;width:${on ? 18 : 12}px;height:${on ? 18 : 12}px;border-radius:9999px;background:${on ? "#1b3a34" : "#fff"};border:3px solid ${on ? "#fff" : "#1b3a34"};box-shadow:0 2px 8px rgb(0 0 0/.35)"></span>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      L.marker([s.lat, s.lng], { icon, title: s.name })
        .bindTooltip(s.name, { permanent: on, direction: "top", offset: [0, -10], className: "atlas-tip" })
        .on("click", () => setPick(s.key))
        .addTo(g);
    });
    m.fitBounds(L.latLngBounds(latlngs), { padding: [48, 48], maxZoom: 8 });
  }, [ready, active, stops]);

  return (
    <div>
      <div role="tablist" aria-label="Routes" className="flex flex-wrap gap-2">
        {routes.map((r) => (
          <button key={r.key} type="button" role="tab" aria-selected={r.key === route} onClick={() => setRoute(r.key)}
            className={cn("rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-95", r.key === route ? "bg-ink text-white" : "bg-surface text-ink ring-1 ring-border hover:ring-ink/40")}>
            {r.label}{r.days ? <span className="ml-2 font-normal opacity-70">{r.days}</span> : null}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative overflow-hidden rounded-[2rem] bg-surface-2 ring-1 ring-border">
          <div ref={el} className="h-[26rem] w-full sm:h-[34rem]" role="region" aria-label={`Map of the ${active.label} route`} />
          {!ready && <p className="absolute inset-0 grid place-items-center text-sm text-muted">Loading map…</p>}
        </div>

        <div className="flex flex-col gap-5 rounded-[2rem] bg-surface p-5 sm:p-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
            <Image src={stop.image} alt={stop.alt} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <p className="absolute bottom-3 left-4 font-display text-3xl text-white">{stop.name}<span className="ml-2 font-sans text-sm text-white/80">{stop.caption}</span></p>
          </div>
          <p className="text-[0.9375rem] leading-relaxed text-ink/85">{stop.line}</p>
          {stop.tours.length > 0 && (
            <ul className="space-y-1.5 text-sm">
              {stop.tours.map((t) => <li key={t.slug}><Link href={`/tours/${t.slug}`} className="link font-medium">{t.title}</Link> <span className="text-muted">· {t.meta}</span></li>)}
            </ul>
          )}
          <div className="mt-auto flex flex-wrap gap-3">
            {stop.href && <Link href={stop.href as "/destinations"} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-fg">{stop.name} guide <ArrowRight className="size-4" aria-hidden /></Link>}
            <a href={whatsappLink(`Hi TajPhotos! I'd like to plan a trip including ${stop.name}. My dates: `)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-bg px-5 py-3 text-sm font-semibold text-whatsapp-ink ring-1 ring-border"><MessageCircle className="size-4" aria-hidden />Ask on WhatsApp</a>
          </div>
        </div>
      </div>

      <ol className="mt-6 grid gap-3 sm:grid-cols-3">
        {active.legs.map((l, i) => (
          <li key={l.from + l.to} className="rounded-3xl bg-surface px-5 py-4 text-sm">
            <span className="text-muted">Leg {i + 1}</span>
            <p className="mt-0.5 font-semibold text-ink">{l.from} → {l.to}</p>
            <p className="text-muted">{l.info}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-muted">Drive times are from our own itineraries. <Link href={`/tours/${active.tour}`} className="link">See the {active.label} tour</Link>.</p>
    </div>
  );
}
