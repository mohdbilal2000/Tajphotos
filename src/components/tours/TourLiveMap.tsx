"use client";
import { useEffect, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { routeGeometry } from "@/content/route-geometry";
import "maplibre-gl/dist/maplibre-gl.css";

export interface TourPoint { key: string; name: string; lat: number; lng: number }
export interface TourPin { key: string; name: string; lat: number; lng: number; image: StaticImageData; star?: boolean }

const STYLE = "https://tiles.openfreemap.org/styles/liberty";
const thumb = (img: StaticImageData) => `/_next/image?url=${encodeURIComponent(img.src)}&w=96&q=70`;

/**
 * Live map for a tour page: real streets (OpenFreeMap, no key), numbered stops, the road route where
 * we have it, and photo pins for monuments in the cities visited. Loads only when scrolled into view.
 * `fallback` (the static SVG) shows if the map cannot load.
 */
export function TourLiveMap({ stops, order, pins, fallback }: { stops: TourPoint[]; order: string[]; pins: TourPin[]; fallback: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let dead = false;
    let map: import("maplibre-gl").Map | null = null;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || map) return;
      io.disconnect();
      try {
        const ml = (await import("maplibre-gl")).default;
        if (dead) return;
        const byKey = new Map(stops.map((s) => [s.key, s]));
        const m = (map = new ml.Map({ container: el, style: STYLE, center: [stops[0].lng, stops[0].lat], zoom: 10, cooperativeGestures: true, attributionControl: { compact: true }, maxPitch: 60 }));
        m.addControl(new ml.NavigationControl({ visualizePitch: true }), "top-right");
        m.on("error", () => { if (!m.loaded()) setFailed(true); });
        m.on("load", () => {
          const lines: [number, number][][] = [];
          const flights: [number, number][][] = [];
          for (let i = 0; i < order.length - 1; i++) {
            const a = byKey.get(order[i]), b = byKey.get(order[i + 1]);
            if (!a || !b || a.key === b.key) continue;
            const geo = routeGeometry[`${a.key}>${b.key}`] ?? routeGeometry[`${b.key}>${a.key}`]?.slice().reverse();
            (geo ? lines : flights).push(geo ?? [[a.lng, a.lat], [b.lng, b.lat]]);
          }
          const fc = (ls: [number, number][][]) => ({ type: "FeatureCollection" as const, features: ls.map((c) => ({ type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: c } })) });
          m.addSource("road", { type: "geojson", data: fc(lines) });
          m.addSource("dash", { type: "geojson", data: fc(flights) });
          m.addLayer({ id: "road-casing", type: "line", source: "road", paint: { "line-color": "#fff", "line-width": ["interpolate", ["linear"], ["zoom"], 5, 5, 12, 10] }, layout: { "line-cap": "round", "line-join": "round" } });
          m.addLayer({ id: "road-line", type: "line", source: "road", paint: { "line-color": "#8a3b22", "line-width": ["interpolate", ["linear"], ["zoom"], 5, 3, 12, 6] }, layout: { "line-cap": "round", "line-join": "round" } });
          m.addLayer({ id: "dash-line", type: "line", source: "dash", paint: { "line-color": "#8a3b22", "line-width": 2.5, "line-dasharray": [2, 2] } });

          for (const p of pins) {
            const pin = document.createElement("div");
            pin.className = p.star ? "atlas-landmark atlas-star" : "atlas-landmark";
            pin.style.zIndex = p.star ? "3" : "1";
            pin.innerHTML = `<img src="${thumb(p.image)}" alt="" /><span>${p.name}</span>`;
            // Two monuments can be a few hundred metres apart (the Taj and Mehtab Bagh): hang the southern one below its point.
            const crowded = pins.some((o) => o.key !== p.key && o.lat > p.lat && o.lat - p.lat < 0.01 && Math.abs(o.lng - p.lng) < 0.01);
            new ml.Marker({ element: pin, anchor: crowded ? "top" : "bottom" }).setLngLat([p.lng, p.lat]).addTo(m);
          }
          // A one-city tour is already framed on its monuments; a "1 · Agra" pin would only cover them.
          const seen = stops.length > 1 ? [...new Set(order)] : [];
          seen.forEach((k, i) => {
            const s = byKey.get(k);
            if (!s) return;
            const pin = document.createElement("div");
            pin.className = "atlas-city";
            pin.style.zIndex = "5";
            pin.textContent = `${i + 1} · ${s.name}`;
            new ml.Marker({ element: pin, anchor: "bottom" }).setLngLat([s.lng, s.lat]).addTo(m);
          });
          const all: [number, number][] = [...(stops.length > 1 || !pins.length ? stops.map((s) => [s.lng, s.lat] as [number, number]) : []), ...(stops.length === 1 && pins.length ? pins.map((p) => [p.lng, p.lat] as [number, number]) : [])];
          const lngs = all.map((c) => c[0]), lats = all.map((c) => c[1]);
          m.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: stops.length === 1 ? { top: 90, bottom: 95, left: 60, right: 70 } : { top: 70, bottom: 50, left: 50, right: 60 }, maxZoom: stops.length === 1 ? 13.5 : 8, pitch: stops.length === 1 ? 35 : 0, duration: 0 });
          const sync = () => el.classList.toggle("atlas-near", m.getZoom() >= (stops.length === 1 ? 10 : 9.5));
          m.on("zoom", sync);
          sync();
          el.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
          setReady(true);
        });
      } catch {
        setFailed(true);
      }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); map?.remove(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- props are static per page
  }, []);

  if (failed) return <>{fallback}</>;
  return (
    <div className="relative">
      <div ref={box} className="isolate h-[24rem] w-full sm:h-[28rem]" role="region" aria-label="Map of the tour route" />
      {!ready && <p className="absolute inset-0 grid place-items-center text-sm text-white/60">Loading the map…</p>}
    </div>
  );
}
