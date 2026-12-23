"use client";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import type { StaticImageData } from "next/image";
import type { Map as MLMap, Marker } from "maplibre-gl";
import {ArrowRight, RotateCcw} from "lucide-react";
import { whatsappLink } from "@/config/site";
import { routeGeometry } from "@/content/route-geometry";
import { cn } from "@/lib/utils";
import "maplibre-gl/dist/maplibre-gl.css";
import type { AtlasStop, AtlasRoute } from "./AtlasClient";

export interface AtlasLandmark { star?: boolean; key: string; name: string; city: string; lat: number; lng: number; image: StaticImageData; alt: string; href: string; note?: string }

const STYLE = "https://tiles.openfreemap.org/styles/liberty";
const LANDMARK_ZOOM = 9.5;
/** 96px thumbnail through Next's own image optimizer, so pins never download a full-size photo. */
const thumb = (img: StaticImageData) => `/_next/image?url=${encodeURIComponent(img.src)}&w=96&q=70`;

/**
 * The Atlas, on a real map: MapLibre with OpenFreeMap vector tiles (free, no key, 3D buildings),
 * route lines that follow the actual roads (pre-built from OpenStreetMap by
 * scripts/build-route-geometry.mjs), city pins, and photo pins for the monuments that appear as you
 * zoom in. Tapping a monument flies to it in 3D. The map loads only when it scrolls into view.
 */
export function MapAtlas({ stops, routes, landmarks }: { stops: AtlasStop[]; routes: AtlasRoute[]; landmarks: AtlasLandmark[] }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [route, setRoute] = useState(routes[0].key);
  const [focus, setFocus] = useState<{ type: "city" | "landmark"; key: string }>({ type: "city", key: "agra" });
  const active = routes.find((r) => r.key === route) ?? routes[0];
  const byKey = new Map(stops.map((s) => [s.key, s]));
  const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const routeFeature = useCallback((r: AtlasRoute) => {
    const legs: { coords: [number, number][]; flight: boolean }[] = [];
    for (let i = 0; i < r.path.length - 1; i++) {
      const a = r.path[i], b = r.path[i + 1];
      const geo = routeGeometry[`${a}>${b}`] ?? routeGeometry[`${b}>${a}`]?.slice().reverse();
      const flight = r.flights?.includes(`${a}-${b}`) || !geo;
      const sa = byKey.get(a), sb = byKey.get(b);
      if (!sa || !sb) continue;
      legs.push({ coords: flight ? [[sa.lng, sa.lat], [sb.lng, sb.lat]] : geo!, flight: Boolean(flight) });
    }
    return {
      type: "FeatureCollection" as const,
      features: legs.map((l) => ({ type: "Feature" as const, properties: { flight: l.flight }, geometry: { type: "LineString" as const, coordinates: l.coords } })),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- stops are static props
  }, []);

  const fitRoute = useCallback((r: AtlasRoute) => {
    const m = map.current;
    if (!m) return;
    const pts = r.path.map((k) => byKey.get(k)).filter(Boolean) as AtlasStop[];
    const lngs = pts.map((p) => p.lng), lats = pts.map((p) => p.lat);
    m.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: 60, pitch: 0, bearing: 0, duration: reduce() ? 0 : 1400, maxZoom: 8 });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- stops are static props
  }, []);

  const flyTo = useCallback((lng: number, lat: number, zoom: number, pitch: number) => {
    const m = map.current;
    if (!m) return;
    const opts = { center: [lng, lat] as [number, number], zoom, pitch, bearing: pitch ? -18 : 0 };
    if (reduce()) m.jumpTo(opts);
    else m.flyTo({ ...opts, duration: 2600, essential: true });
  }, []);

  /** Frame a city's monuments (tilted) so the Taj, Hawa Mahal etc. are in view, not just the city centre. */
  const showCity = useCallback((s: AtlasStop) => {
    const m = map.current;
    if (!m) return;
    setFocus({ type: "city", key: s.key });
    const ls = landmarks.filter((l) => l.city === s.key);
    if (ls.length < 2) return flyTo(s.lng, s.lat, 12.3, 40);
    const lngs = ls.map((l) => l.lng), lats = ls.map((l) => l.lat);
    m.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: { top: 90, bottom: 70, left: 50, right: 50 }, pitch: 40, bearing: -10, maxZoom: 14.5, duration: reduce() ? 0 : 2600 });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- landmarks are static props
  }, [flyTo]);

  // Load MapLibre only when the map is about to be seen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let dead = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || map.current) return;
      io.disconnect();
      try {
        const ml = (await import("maplibre-gl")).default;
        if (dead) return;
        const m = new ml.Map({ container: el, style: STYLE, center: [76.6, 27.2], zoom: 5.6, cooperativeGestures: true, attributionControl: { compact: true }, maxPitch: 70 });
        m.addControl(new ml.NavigationControl({ visualizePitch: true }), "top-right");
        map.current = m;
        m.on("error", () => { if (!m.loaded()) setFailed(true); });
        m.on("load", () => {
          m.addSource("route", { type: "geojson", data: routeFeature(routes[0]) });
          m.addLayer({ id: "route-casing", type: "line", source: "route", filter: ["!=", ["get", "flight"], true], paint: { "line-color": "#ffffff", "line-width": ["interpolate", ["linear"], ["zoom"], 5, 5, 12, 10] }, layout: { "line-cap": "round", "line-join": "round" } });
          m.addLayer({ id: "route-line", type: "line", source: "route", filter: ["!=", ["get", "flight"], true], paint: { "line-color": "#8a3b22", "line-width": ["interpolate", ["linear"], ["zoom"], 5, 3, 12, 6] }, layout: { "line-cap": "round", "line-join": "round" } });
          m.addLayer({ id: "route-flight", type: "line", source: "route", filter: ["==", ["get", "flight"], true], paint: { "line-color": "#8a3b22", "line-width": 2.5, "line-dasharray": [2, 2] } });

          // City pins: dark pills, always visible.
          for (const s of stops) {
            const pin = document.createElement("button");
            pin.type = "button";
            pin.className = s.href ? "atlas-city" : "atlas-city atlas-minor";
            pin.style.zIndex = s.href ? "2" : "1";
            pin.textContent = s.name;
            pin.setAttribute("aria-label", `Zoom to ${s.name}`);
            pin.onclick = () => showCity(s);
            markers.current.push(new ml.Marker({ element: pin, anchor: "bottom" }).setLngLat([s.lng, s.lat]).addTo(m));
          }
          // Monument pins: round photos that appear once you are close enough to see them.
          for (const l of landmarks) {
            const pin = document.createElement("button");
            pin.type = "button";
            pin.className = l.star ? "atlas-landmark atlas-star" : "atlas-landmark";
            pin.style.zIndex = l.star ? "3" : "1";
            pin.setAttribute("aria-label", `Show ${l.name}`);
            pin.innerHTML = `<img src="${thumb(l.image)}" alt="" loading="lazy" /><span>${l.name}</span>`;
            pin.onclick = () => { setFocus({ type: "landmark", key: l.key }); flyTo(l.lng, l.lat, 16.2, 60); };
            markers.current.push(new ml.Marker({ element: pin, anchor: "bottom" }).setLngLat([l.lng, l.lat]).addTo(m));
          }
          const sync = () => el.classList.toggle("atlas-near", m.getZoom() >= LANDMARK_ZOOM);
          m.on("zoom", sync);
          sync();
          fitRoute(routes[0]);
          // Keep the credit as the small (i) button; the full credit is also written under the map.
          el.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
          setReady(true);
        });
      } catch {
        setFailed(true);
      }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); markers.current.forEach((mk) => mk.remove()); markers.current = []; map.current?.remove(); map.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once
  }, []);

  // Redraw the line when the route changes.
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    (m.getSource("route") as { setData: (d: unknown) => void } | undefined)?.setData(routeFeature(active));
    fitRoute(active);
  }, [ready, active, routeFeature, fitRoute]);

  const city = focus.type === "city" ? byKey.get(focus.key) : undefined;
  const mark = focus.type === "landmark" ? landmarks.find((l) => l.key === focus.key) : undefined;
  const nearby = landmarks.filter((l) => l.city === (mark?.city ?? city?.key));

  return (
    <div>
      <div role="tablist" aria-label="Routes" className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {routes.map((r) => (
          <button key={r.key} type="button" role="tab" aria-selected={r.key === route} onClick={() => setRoute(r.key)}
            className={cn("shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-95", r.key === route ? "bg-ink text-white" : "bg-surface text-ink ring-1 ring-border hover:ring-ink/40")}>
            {r.label}{r.days ? <span className="ml-2 font-normal opacity-70">{r.days}</span> : null}
          </button>
        ))}
      </div>

      <div className="scrollbar-none -mx-5 mt-3 flex items-center gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Jump to a place">
        <span className="shrink-0 text-sm text-muted">Jump to</span>
        {stops.filter((s) => active.path.includes(s.key)).map((s) => (
          <button key={s.key} type="button" onClick={() => showCity(s)}
            className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium transition active:scale-95", focus.type === "city" && focus.key === s.key ? "bg-primary text-primary-fg" : "bg-bg text-ink ring-1 ring-border")}>
            {s.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="relative min-w-0 overflow-hidden rounded-[2rem] bg-surface-2">
          <div ref={box} className="isolate h-[28rem] w-full sm:h-[36rem]" role="region" aria-label={`Map of the ${active.label} route`} />
          {!ready && !failed && <p className="absolute inset-0 grid place-items-center text-sm text-muted">Loading the map…</p>}
          {failed && <p className="absolute inset-0 grid place-items-center px-8 text-center text-sm text-muted">The map could not load. The route and drive times are listed below.</p>}
          {ready && (
            <button type="button" onClick={() => { setFocus({ type: "city", key: "agra" }); fitRoute(active); }} className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-lift active:scale-95">
              <RotateCcw className="size-4" aria-hidden /> Whole route
            </button>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-4 rounded-[2rem] bg-surface p-5 sm:p-6">
          {(() => {
            const img = mark?.image ?? city?.image;
            const alt = mark?.alt ?? city?.alt ?? "";
            const title = mark?.name ?? city?.name ?? "";
            const sub = mark ? byKey.get(mark.city)?.name : city?.caption;
            return img ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image key={title} src={img} alt={alt} fill sizes="(min-width:1024px) 30vw, 90vw" className="animate-fade-up object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
                <p className="absolute bottom-3 left-4 right-4 font-display text-3xl font-light text-white">{title}<span className="ml-2 font-sans text-sm text-white/80">{sub}</span></p>
              </div>
            ) : null;
          })()}
          <p className="text-[0.9375rem] leading-relaxed text-ink/85">{mark?.note ?? city?.line ?? "Tap a monument on the map to fly to it."}</p>

          {nearby.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-ink">Fly to</p>
              <div className="scrollbar-none mt-2 flex gap-2 overflow-x-auto">
                {nearby.map((l) => (
                  <button key={l.key} type="button" onClick={() => { setFocus({ type: "landmark", key: l.key }); flyTo(l.lng, l.lat, 16.2, 60); }}
                    className={cn("inline-flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-3.5 text-sm font-medium transition active:scale-95", mark?.key === l.key ? "bg-ink text-white" : "bg-bg text-ink ring-1 ring-border")}>
                    <span className="relative size-7 overflow-hidden rounded-full"><Image src={l.image} alt="" fill sizes="28px" className="object-cover" /></span>{l.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {city && !mark && city.tours.length > 0 && (
            <ul className="space-y-1.5 text-sm">
              {city.tours.map((t) => <li key={t.slug}><Link href={`/tours/${t.slug}`} className="link font-medium">{t.title}</Link> <span className="text-muted">· {t.meta}</span></li>)}
            </ul>
          )}

          <div className="mt-auto flex flex-wrap gap-3">
            {(mark?.href ?? city?.href) && (
              <Link href={(mark?.href ?? city?.href) as Route} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-fg active:scale-95">
                {mark ? `About ${mark.name}` : `${city?.name} guide`} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
            <a href={whatsappLink(`Hi TajPhotos! I'd like to plan a trip including ${mark?.name ?? city?.name}. My dates: `)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-bg px-5 py-3 text-sm font-semibold text-whatsapp-ink ring-1 ring-border active:scale-95">
              <WhatsappIcon className="size-4" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <ol className="mt-5 grid gap-3 sm:grid-cols-3">
        {active.legs.map((l, i) => (
          <li key={l.from + l.to} className="rounded-3xl bg-surface px-5 py-4 text-sm">
            <span className="text-muted">Leg {i + 1}</span>
            <p className="mt-0.5 font-semibold text-ink">{l.from} → {l.to}</p>
            <p className="text-muted">{l.info}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-muted">Drive times are from our own itineraries. Map © OpenFreeMap, © OpenStreetMap contributors. <Link href={`/tours/${active.tour}`} className="link">See the {active.label} tour</Link>.</p>
    </div>
  );
}
