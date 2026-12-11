import { useEffect, useRef, useState, type ReactNode } from "react";
import { Layers3, Info } from "lucide-react";
import { media } from "../../lib/hantech";
import mapHd from "../../assets/innsbruck-map-hd.asset.json";
import contours from "../../assets/innsbruck-contours.asset.json";
import dataAsset from "../../assets/innsbruck-data.asset.json";
import poster from "../../assets/terrain-poster.asset.json";
import dales from "../../assets/dales-render.asset.json";
import s2True from "../../assets/s2-true.asset.json";
import s2Vari from "../../assets/s2-vari.asset.json";
import type { SpatialSample } from "../../lib/spatial-sample";

type Step = { name: string; text: string; visual: ReactNode; source: string };
function Stepper({ eyebrow, title, intro, steps, note }: { eyebrow: string; title: string; intro: string; steps: Step[]; note: string }) {
  const [active, setActive] = useState(0);
  const s = steps[active] ?? steps[0]!;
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
        <div className="infographic-body">
          <ol className="infographic-steps">
            {steps.map((x, i) => (
              <li key={x.name}>
                <button aria-pressed={i === active} onClick={() => setActive(i)}>
                  <span>0{i + 1}</span>
                  <strong>{x.name}</strong>
                  {i === active && <p>{x.text}</p>}
                </button>
              </li>
            ))}
          </ol>
          <figure className="infographic-visual" key={active}>
            {s.visual}
            <figcaption>{s.source}</figcaption>
          </figure>
        </div>
        <p className="small-note infographic-note">
          <Info size={14} /> {note}
        </p>
      </div>
    </section>
  );
}

/* ---------- GIS: exploded layer stack built from real mapped data ---------- */
const gisLayers = [
  { id: "base", name: "Base cartography", text: "OpenStreetMap cartography gives the reference frame for every other layer." },
  { id: "terrain", name: "Terrain contours", text: "Contours computed from the public elevation model describe the shape of the land." },
  { id: "roads", name: "Road network", text: "Road centrelines from mapped data, ready for network analysis or corridor studies." },
  { id: "buildings", name: "Buildings", text: "Mapped building footprints support planning, asset and urban analysis." },
  { id: "water", name: "Water & rail", text: "Rivers and rail lines as separate infrastructure layers." },
] as const;
function useLayerImages() {
  const [imgs, setImgs] = useState<Record<string, string>>({});
  useEffect(() => {
    const abort = new AbortController();
    fetch(dataAsset.url, { signal: abort.signal })
      .then((r) => r.json())
      .then((d: SpatialSample) => {
        const css = getComputedStyle(document.documentElement);
        const draw = (fn: (c: CanvasRenderingContext2D) => void) => {
          const cv = document.createElement("canvas");
          cv.width = cv.height = 900;
          const c = cv.getContext("2d")!;
          c.lineCap = c.lineJoin = "round";
          fn(c);
          return cv.toDataURL("image/png");
        };
        const path = (c: CanvasRenderingContext2D, pts: [number, number][]) => {
          c.beginPath();
          pts.forEach(([u, v], i) => (i ? c.lineTo(u * 900, v * 900) : c.moveTo(u * 900, v * 900)));
        };
        setImgs({
          roads: draw((c) => {
            c.strokeStyle = css.getPropertyValue("--scene-boundary").trim() || "orange";
            c.lineWidth = 3;
            d.features.roads.forEach((r) => (path(c, r.points), c.stroke()));
          }),
          buildings: draw((c) => {
            c.fillStyle = css.getPropertyValue("--scene-drone").trim() || "navy";
            d.features.buildings.forEach((b) => (path(c, b.points), c.closePath(), c.fill()));
          }),
          water: draw((c) => {
            c.strokeStyle = css.getPropertyValue("--scene-water").trim() || "blue";
            c.lineWidth = 5;
            d.features.water.forEach((w) => (path(c, w), c.stroke()));
            c.strokeStyle = css.getPropertyValue("--scene-rail").trim() || "brown";
            c.lineWidth = 3;
            c.setLineDash([10, 6]);
            d.features.rail.forEach((w) => (path(c, w), c.stroke()));
          }),
        });
      })
      .catch(() => {});
    return () => abort.abort();
  }, []);
  return imgs;
}
export function GisExplodedMap() {
  const [active, setActive] = useState<string | null>(null);
  const [exploded, setExploded] = useState(true);
  const imgs = useLayerImages();
  const host = useRef<HTMLDivElement>(null);
  const src: Record<string, string | undefined> = { base: mapHd.url, terrain: contours.url, ...imgs };
  return (
    <section className="section service-section infographic">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Exploded 3D map</span>
            <h2>Every layer. One place.</h2>
          </div>
          <p>
            GIS brings separate datasets into one coordinate frame. Select a layer to lift it out of
            the stack, or recombine them to see the full picture.
          </p>
        </div>
        <div className="infographic-body">
          <ol className="infographic-steps">
            {gisLayers.map((l, i) => (
              <li key={l.id}>
                <button aria-pressed={active === l.id} onClick={() => setActive(active === l.id ? null : l.id)}>
                  <span>0{i + 1}</span>
                  <strong>{l.name}</strong>
                  {active === l.id && <p>{l.text}</p>}
                </button>
              </li>
            ))}
            <li>
              <button className="button" onClick={() => setExploded((e) => !e)} aria-pressed={!exploded}>
                {exploded ? "Recombine layers" : "Separate layers"}
              </button>
            </li>
          </ol>
          <figure className="infographic-visual gis-stack-frame">
            <div className={`gis-stack ${exploded ? "exploded" : ""}`} ref={host}>
              {gisLayers.map((l, i) => (
                <div
                  key={l.id}
                  className={`gis-layer ${active && active !== l.id ? "dim" : ""} ${active === l.id ? "lift" : ""}`}
                  style={{ ["--i" as string]: i }}
                  data-layer={l.id}
                >
                  {src[l.id] && <img src={src[l.id]} alt={`${l.name} layer of the Innsbruck sample`} />}
                  <span>{l.name}</span>
                </div>
              ))}
            </div>
            <figcaption>
              Public Innsbruck sample · © OpenStreetMap contributors (ODbL) · contours from Mapzen
              terrain. Not a Hantech project.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- Simplified technical diagrams (SVG) ---------- */
const ground = "M0,210 C60,190 110,205 160,185 S260,170 320,190 S420,205 480,180 L480,260 L0,260Z";
function PhotoDiagram({ step }: { step: number }) {
  const cams = [60, 140, 220, 300, 380];
  return (
    <svg viewBox="0 0 480 260" className="diagram" role="img" aria-label="Simplified photogrammetry diagram">
      <path d={ground} className="dg-ground" />
      {cams.map((x, i) => (
        <g key={x}>
          {step >= 0 && <path d={`M${x},60 L${x - 55},195 L${x + 55},195Z`} className="dg-footprint" style={{ animationDelay: `${i * 120}ms` }} />}
          {step >= 1 && <rect x={x - 10} y={50} width={20} height={14} rx={3} className="dg-camera" />}
          {step >= 2 && i < cams.length - 1 && <line x1={x + 20} y1={175} x2={x + 60} y2={175} className="dg-tie" />}
        </g>
      ))}
      <text x="10" y="24" className="dg-label">
        {["Overlapping image footprints", "Camera positions recovered", "Tie points align neighbouring images"][step]}
      </text>
    </svg>
  );
}
function LidarDiagram() {
  const pts = Array.from({ length: 13 }, (_, i) => i);
  return (
    <svg viewBox="0 0 480 260" className="diagram" role="img" aria-label="Simplified airborne LiDAR scan pattern">
      <path d={ground} className="dg-ground" />
      <rect x="215" y="30" width="50" height="14" rx="7" className="dg-camera" />
      {pts.map((i) => {
        const x = 40 + i * 33;
        return <line key={i} x1="240" y1="44" x2={x} y2={190 + Math.sin(i) * 8} className="dg-beam" style={{ animationDelay: `${i * 80}ms` }} />;
      })}
      <text x="10" y="24" className="dg-label">Laser pulses sweep across the corridor; each return becomes a 3D point</text>
    </svg>
  );
}
function SurveyDiagram({ step }: { step: number }) {
  const ctrl: [number, number][] = [[70, 200], [240, 172], [410, 192], [160, 228], [330, 226]];
  return (
    <svg viewBox="0 0 480 260" className="diagram" role="img" aria-label="Simplified ground survey diagram">
      <path d={ground} className="dg-ground" />
      {step >= 1 &&
        ctrl.flatMap(([x, y], i) =>
          ctrl.slice(i + 1).map(([x2, y2]) => <line key={`${i}-${x2}`} x1={x} y1={y} x2={x2} y2={y2} className="dg-tie" />),
        )}
      {ctrl.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x},${y} l-7,-22 l14,0Z`} className="dg-camera" />
          <circle cx={x} cy={y - 26} r="4" className="dg-gnss" />
        </g>
      ))}
      <text x="10" y="24" className="dg-label">
        {["Control points established with GNSS", "Survey measurements connect the network"][Math.min(step, 1)]}
      </text>
    </svg>
  );
}
const img = (src: string, alt: string, w = 1000, h = 800) => <img src={src} alt={alt} width={w} height={h} loading="lazy" />;

export function PhotogrammetryInfographic() {
  return (
    <Stepper
      eyebrow="Reality reconstruction"
      title="From photographs to measurable 3D."
      intro="Photogrammetry turns overlapping images into point clouds, meshes and orthomosaics. Follow the six steps of the workflow."
      note="Steps 1–3 are simplified technical diagrams. Steps 4–6 show technical media from Hantech’s service portfolio; no named client project is implied."
      steps={[
        { name: "Overlapping photographs", text: "Images are captured with forward and side overlap so every ground point appears in several photos.", visual: <PhotoDiagram step={0} />, source: "Simplified diagram" },
        { name: "Camera positions", text: "The position and orientation of each camera is estimated from the images and any ground control.", visual: <PhotoDiagram step={1} />, source: "Simplified diagram" },
        { name: "Image alignment", text: "Matching features (tie points) link neighbouring images into one consistent block.", visual: <PhotoDiagram step={2} />, source: "Simplified diagram" },
        { name: "Point-cloud reconstruction", text: "Dense matching produces millions of coloured 3D points.", visual: img(media.cloud, "Point cloud reconstruction"), source: "Hantech service portfolio media" },
        { name: "Textured mesh & surface", text: "Points are meshed into a continuous surface model for analysis and visualisation.", visual: img(media.terrain, "Digital terrain surface"), source: "Hantech service portfolio media" },
        { name: "Orthomosaic", text: "Images are corrected for terrain relief to create a map-accurate mosaic.", visual: img(media.ortho, "Orthomosaic output"), source: "Hantech service portfolio media" },
      ]}
    />
  );
}
export function LidarInfographic() {
  return (
    <Stepper
      eyebrow="From capture to classification"
      title="How a LiDAR survey becomes a terrain model."
      intro="Four steps from laser pulses to engineering surfaces. Explore the real classified sample further down this page."
      note="The acquisition step is a simplified diagram. Point-cloud renders use the public DALES 2 sample (MIT licence) with its source labels; the terrain render uses public Innsbruck elevation. Neither is Hantech project data."
      steps={[
        { name: "Acquisition", text: "An airborne or mobile scanner emits laser pulses and records each return with its position.", visual: <LidarDiagram />, source: "Simplified diagram" },
        { name: "Point-cloud structure", text: "Returns form a dense 3D cloud of ground, vegetation, buildings and wires.", visual: img(dales.url, "Genuine LiDAR point cloud", 1821, 1026), source: "DALES 2 public sample · source labels" },
        { name: "Classification", text: "Each point is assigned a class such as ground, vegetation, building or conductor, so features can be separated.", visual: img(dales.url, "LiDAR points coloured by class", 1821, 1026), source: "DALES 2 public sample · labels from the dataset" },
        { name: "Terrain modelling", text: "Ground points become a bare-earth model for contours, profiles and design.", visual: img(poster.url, "3D terrain model", 1541, 960), source: "Public Innsbruck elevation · Mapzen / © OpenStreetMap" },
      ]}
    />
  );
}
export function SurveyInfographic() {
  return (
    <Stepper
      eyebrow="Ground to digital"
      title="From field control to digital mapping."
      intro="Survey control and field measurements become coordinated digital deliverables."
      note="Field steps are simplified diagrams. The deliverable example is contours computed from public Innsbruck elevation data, not a Hantech survey."
      steps={[
        { name: "Field control", text: "Control points are established and coordinated, for example with GNSS, to fix the project to a known reference.", visual: <SurveyDiagram step={0} />, source: "Simplified diagram" },
        { name: "Survey measurements", text: "Total station or GNSS observations connect control and capture features and spot heights.", visual: <SurveyDiagram step={1} />, source: "Simplified diagram" },
        { name: "Digital mapping", text: "Measurements are processed into contours, features and drawings in the agreed coordinate system and format.", visual: img(contours.url, "Contour mapping deliverable", 1024, 1024), source: "Contours from public elevation · © OpenStreetMap" },
      ]}
    />
  );
}
export function RemoteSensingInfographic() {
  const [pos, setPos] = useState(50);
  return (
    <section className="section service-section infographic">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Earth observation</span>
            <h2>See what the eye can’t measure.</h2>
          </div>
          <p>
            Satellite imagery reveals land cover at scale. Drag to compare Sentinel-2 true colour
            with a vegetation index computed from the same pixels.
          </p>
        </div>
        <div className="map-comparison rs-compare">
          <img src={s2True.url} width="768" height="768" alt="Sentinel-2 true-colour image of Innsbruck" />
          <img
            src={s2Vari.url}
            width="768"
            height="768"
            alt="Visible vegetation index of the same Sentinel-2 image"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />
          <div className="comparison-labels">
            <span>Vegetation index (VARI)</span>
            <span>True colour</span>
          </div>
          <div className="comparison-divider" style={{ left: `${pos}%` }}>
            <span>↔</span>
          </div>
          <label className="comparison-range">
            <span>Compare true colour and vegetation index</span>
            <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare true colour and vegetation index" />
          </label>
        </div>
        <div className="rs-legend">
          <span><i className="rs-low" />Built-up / bare</span>
          <span><i className="rs-mid" />Sparse vegetation</span>
          <span><i className="rs-high" />Dense vegetation</span>
        </div>
        <p className="small-note infographic-note">
          <Info size={14} /> Sentinel-2 cloudless 2016 by EOX IT Services (contains modified
          Copernicus Sentinel data 2016), CC BY 4.0. VARI uses visible bands only, so it is not NDVI;
          the river can read as vegetation. 10 m pixels, public sample, not a Hantech project.
        </p>
      </div>
    </section>
  );
}
export function ScanToBimNotice() {
  return (
    <section className="section service-section infographic">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Scan to BIM</span>
            <h2>From scan to model.</h2>
          </div>
          <p>
            Registered point clouds are traced into intelligent BIM elements: walls, floors,
            openings, structure and services, at the level of detail your project needs.
          </p>
        </div>
        <div className="infographic-body">
          <ol className="infographic-steps static">
            {["Registered point cloud", "Element modelling", "Level of detail check", "BIM / CAD delivery"].map((x, i) => (
              <li key={x}>
                <span>0{i + 1}</span>
                <strong>{x}</strong>
              </li>
            ))}
          </ol>
          <figure className="infographic-visual">
            {img(media.mobile, "Mobile LiDAR scanning capture")}
            <figcaption>Hantech service portfolio media · capture stage</figcaption>
          </figure>
        </div>
        <p className="small-note infographic-note">
          <Layers3 size={14} /> A before-and-after slider needs a matching building point cloud
          and BIM model with a clear licence. Until approved assets are supplied, no comparison is
          shown, so that no unrelated pair is presented.
        </p>
      </div>
    </section>
  );
}
