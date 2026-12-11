import { useEffect, useMemo, useState } from "react";
import { Info } from "lucide-react";
import dataAsset from "../../assets/innsbruck-data.asset.json";
import mapHd from "../../assets/innsbruck-map-hd.asset.json";
import { flowAccumulation, heightAt, type SamplePoint, type SpatialSample } from "../../lib/spatial-sample";
import { LidarDemo } from "./lidar-demo";
import { SpatialViewer } from "./spatial-viewer";
import { RemoteSensingInfographic, ScanToBimNotice } from "./service-infographic";

function useSample() {
  const [d, setD] = useState<SpatialSample | null>(null);
  useEffect(() => {
    const a = new AbortController();
    fetch(dataAsset.url, { signal: a.signal })
      .then((r) => r.json())
      .then(setD)
      .catch(() => {});
    return () => a.abort();
  }, []);
  return d;
}
const len = (p: SamplePoint[]) =>
  p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1]![0], q[1] - p[i - 1]![1]) : 0), 0);
const inside = (p: SamplePoint[]) => p.filter(([u, v]) => u >= 0 && u <= 1 && v >= 0 && v <= 1);
const near = (a: SamplePoint, b: SamplePoint) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.004;
/** Joins mapped ways that share end points into the longest continuous route. */
function chain(ways: SamplePoint[][]) {
  const rest = ways.filter((w) => w.length > 1);
  let route = rest.sort((a, b) => len(b) - len(a)).shift() ?? [];
  for (let grown = true; grown; ) {
    grown = false;
    for (let i = 0; i < rest.length; i++) {
      const w = rest[i]!,
        s = route[0]!,
        e = route[route.length - 1]!;
      const ws = w[0]!,
        we = w[w.length - 1]!;
      let next: SamplePoint[] | null = null;
      if (near(e, ws)) next = [...route, ...w.slice(1)];
      else if (near(s, we)) next = [...w.slice(0, -1), ...route];
      if (next) {
        route = next;
        rest.splice(i, 1);
        grown = true;
        break;
      }
    }
  }
  return route;
}
const pathD = (p: SamplePoint[], s = 400) =>
  p.map(([u, v], i) => `${i ? "L" : "M"}${(u * s).toFixed(1)},${(v * s).toFixed(1)}`).join("");

function Frame({ eyebrow, title, intro, note, children }: { eyebrow: string; title: string; intro: string; note: string; children: React.ReactNode }) {
  return (
    <section className="section service-section infographic">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
          </div>
          <p>{intro}</p>
        </div>
        {children}
        <p className="small-note infographic-note">
          <Info size={14} /> {note}
        </p>
      </div>
    </section>
  );
}

/** Plan view and real DEM profile along the longest mapped road or rail line. */
function CorridorProfile({ kind }: { kind: "road" | "rail" }) {
  const d = useSample();
  const [hover, setHover] = useState<number | null>(null);
  const corridor = useMemo(() => {
    if (!d) return null;
    const lines = kind === "road" ? d.features.roads.map((r) => inside(r.points)) : d.features.rail.map(inside);
    const pool =
      kind === "road"
        ? d.features.roads.filter((r) => r.kind === "primary").map((r) => inside(r.points))
        : lines.slice();
    const best = chain(pool);
    const total = len(best);
    const seg: number[] = [0];
    best.forEach((p, i) => i && seg.push(seg[i - 1]! + Math.hypot(p[0] - best[i - 1]![0], p[1] - best[i - 1]![1])));
    const prof = Array.from({ length: 121 }, (_, k) => {
      const t = (k / 120) * total;
      let i = 1;
      while (i < best.length - 1 && seg[i]! < t) i++;
      const a = best[i - 1]!,
        b = best[i] ?? a,
        f = (t - seg[i - 1]!) / (seg[i]! - seg[i - 1]! || 1);
      const p: SamplePoint = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      return { p, f: k / 120, h: heightAt(d, p[0], p[1]) };
    });
    return { lines, best, prof };
  }, [d, kind]);
  if (!d || !corridor) return <div className="scene-loading industry-loading">Loading public corridor data…</div>;
  const lo = Math.min(...corridor.prof.map((x) => x.h)),
    hi = Math.max(...corridor.prof.map((x) => x.h));
  const span = Math.max(hi - lo, 40);
  const y = (h: number) => 150 - ((h - lo) / span) * 130;
  const prof = corridor.prof.map((x, i) => `${i ? "L" : "M"}${(x.f * 600).toFixed(1)},${y(x.h).toFixed(1)}`).join("");
  const hp = hover !== null ? corridor.prof[hover] : null;
  return (
    <div className="corridor-grid">
      <svg viewBox="0 0 400 400" className="corridor-plan" role="img" aria-label={`Plan view of the selected ${kind} corridor`}>
        <image href={mapHd.url} width="400" height="400" opacity="0.35" />
        {corridor.lines.map((l, i) => (
          <path key={i} d={pathD(l)} className="cp-line" />
        ))}
        <path d={pathD(corridor.best)} className={`cp-best ${kind}`} />
        {hp && <circle cx={hp.p[0] * 400} cy={hp.p[1] * 400} r="6" className="cp-dot" />}
      </svg>
      <div className="corridor-profile">
        <svg
          viewBox="0 0 600 160"
          preserveAspectRatio="none"
          role="img"
          aria-label={`Elevation profile from ${Math.round(lo)} to ${Math.round(hi)} metres`}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const f = (e.clientX - r.left) / r.width;
            let k = 0;
            corridor.prof.forEach((x, i) => Math.abs(x.f - f) < Math.abs(corridor.prof[k]!.f - f) && (k = i));
            setHover(k);
          }}
          onPointerLeave={() => setHover(null)}
        >
          <path d={`${prof}L600,160L0,160Z`} className="cp-fill" />
          <path d={prof} className={`cp-prof ${kind}`} />
          {hp && <line x1={hp.f * 600} x2={hp.f * 600} y1="0" y2="160" className="cp-cursor" />}
        </svg>
        <div className="corridor-meta">
          <span>{kind === "road" ? "Longest continuous primary road" : "Longest continuous rail line"} · Innsbruck sample</span>
          <span>{hp ? `${Math.round(hp.h)} m` : `${Math.round(lo)}–${Math.round(hi)} m above sea level`}</span>
        </div>
        <label className="corridor-range">
          <span>Move along the corridor</span>
          <input
            type="range"
            min="0"
            max={corridor.prof.length - 1}
            value={hover ?? 0}
            onChange={(e) => setHover(Number(e.target.value))}
            aria-label="Move along the corridor"
          />
        </label>
      </div>
    </div>
  );
}

/** Drainage lines derived from the DEM by D8 flow routing, with mapped rivers for comparison. */
function Watershed() {
  const d = useSample();
  const [show, setShow] = useState({ flow: true, rivers: true });
  const flow = useMemo(() => {
    if (!d) return [];
    const { down, acc } = flowAccumulation(d);
    const n = d.grid,
      segs: { a: SamplePoint; b: SamplePoint; w: number }[] = [];
    for (let i = 0; i < n * n; i++) {
      const j = down[i]!;
      if (j < 0 || acc[i]! < 8) continue;
      segs.push({ a: [(i % n) / (n - 1), Math.floor(i / n) / (n - 1)], b: [(j % n) / (n - 1), Math.floor(j / n) / (n - 1)], w: Math.min(5, Math.log2(acc[i]!)) });
    }
    return segs;
  }, [d]);
  if (!d) return <div className="scene-loading industry-loading">Loading public terrain…</div>;
  return (
    <div className="corridor-grid">
      <svg viewBox="0 0 400 400" className="corridor-plan" role="img" aria-label="Derived drainage lines over the Innsbruck terrain">
        <image href={mapHd.url} width="400" height="400" opacity="0.4" />
        {show.flow &&
          flow.map((s, i) => (
            <line key={i} x1={s.a[0] * 400} y1={s.a[1] * 400} x2={s.b[0] * 400} y2={s.b[1] * 400} className="ws-flow" strokeWidth={s.w * 0.6} />
          ))}
        {show.rivers && d.features.water.map((w, i) => <path key={i} d={pathD(inside(w))} className="ws-river" />)}
      </svg>
      <div className="ws-panel">
        <label>
          <input type="checkbox" checked={show.flow} onChange={(e) => setShow((s) => ({ ...s, flow: e.target.checked }))} />
          Drainage derived from elevation
        </label>
        <label>
          <input type="checkbox" checked={show.rivers} onChange={(e) => setShow((s) => ({ ...s, rivers: e.target.checked }))} />
          Mapped waterways (OpenStreetMap)
        </label>
        <p>
          Each elevation cell drains to its steepest downhill neighbour. Where many cells converge,
          a drainage line appears: the basis of catchment and flood studies. Comparing it with
          mapped waterways shows where terrain alone explains the flow, and where engineered
          channels change it.
        </p>
      </div>
    </div>
  );
}

export function IndustryTechnical({ slug }: { slug: string }) {
  const src = "Public Innsbruck sample · Mapzen terrain (Austria DGM / Copernicus) · © OpenStreetMap contributors (ODbL). Not a Hantech project.";
  switch (slug) {
    case "roads-and-highways":
      return (
        <Frame eyebrow="Corridor & elevation profile" title="Read the road before you design it." intro="Follow a real mapped road and see the terrain it crosses. Move along the corridor to read the elevation at each point." note={src}>
          <CorridorProfile kind="road" />
        </Frame>
      );
    case "railways-and-metro":
      return (
        <Frame eyebrow="Rail corridor" title="Gradients matter on every line." intro="Rail alignments are sensitive to gradient. This profile follows a real mapped rail line across public terrain." note={src + " A rail cutaway model is not yet available with a clear licence."}>
          <CorridorProfile kind="rail" />
        </Frame>
      );
    case "water-resources":
      return (
        <Frame eyebrow="Watershed & terrain" title="Follow the water across the land." intro="Drainage lines computed from the elevation model, compared with mapped waterways." note={src}>
          <Watershed />
        </Frame>
      );
    case "power-and-energy":
      return <LidarDemo />;
    case "forestry-and-environment":
      return <RemoteSensingInfographic />;
    case "urban-development":
      return (
        <section className="section service-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Urban digital twin</span>
                <h2>Explore the city in three dimensions.</h2>
              </div>
              <p>Mapped buildings, streets, rail and river on real terrain. Switch layers, orbit and go fullscreen.</p>
            </div>
            <SpatialViewer />
          </div>
        </section>
      );
    case "architecture-engineering-construction":
      return <ScanToBimNotice />;
    default:
      return null;
  }
}
