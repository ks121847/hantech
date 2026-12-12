import { ClientOnly } from "@tanstack/react-router";
import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowUpRight, Layers3, Minus, Plus, RotateCcw, RotateCw, Move, Box, Maximize, Map as MapIcon } from "lucide-react";
import map from "../../assets/innsbruck-map.asset.json";
import contours from "../../assets/innsbruck-contours.asset.json";
import poster from "../../assets/terrain-poster.asset.json";
import {
  sceneModes,
  type SceneLayers,
  type SceneMode,
  clampComparison,
} from "../../lib/spatial-sample";
import type { CameraAction } from "./terrain-scene";
import { elevationProfile, type SpatialSample } from "../../lib/spatial-sample";
import { profileLine } from "./profile-line";
const stageLegends = [
  ["Illustrative project boundary", "Proposed control (illustrative)", "Mapped corridors"],
  ["Illustrative flight lines", "Image footprints overlap", "Simplified drone diagram"],
  ["DEM grid samples", "Coverage tiles", "Inspection locations (illustrative)"],
  ["Bare-earth elevation", "10 m contours from DEM", "Mapped buildings & corridors"],
  ["Elevation profile from DEM", "Same area, same source"],
  ["Terrain + contours", "GIS layers", "Built environment"],
];
function ProfileChart({ data }: { data: SpatialSample }) {
  const p = elevationProfile(data, ...profileLine, 60);
  const lo = Math.min(...p.map((x) => x.height)),
    hi = Math.max(...p.map((x) => x.height));
  const y = (h: number) => 66 - ((h - lo) / (hi - lo || 1)) * 60;
  const d = p.map((s, i) => `${i ? "L" : "M"}${(s.f * 300).toFixed(1)},${y(s.height).toFixed(1)}`).join("");
  return (
    <div className="scene-profile" aria-label="Elevation profile along the highlighted line">
      <svg viewBox="0 0 300 70" preserveAspectRatio="none" role="img" aria-label={`Terrain profile from ${Math.round(lo)} m to ${Math.round(hi)} m`}>
        <path className="fill" d={`${d}L300,70L0,70Z`} />
        <path className="line" d={d} />
      </svg>
      <div>
        <span>Profile from public DEM · {Math.round(lo)}–{Math.round(hi)} m</span>
        <span>No accuracy figures implied</span>
      </div>
    </div>
  );
}
const TerrainScene = lazy(() => import("./terrain-scene"));
const RealWorldMap = lazy(() => import("./real-world-map"));
export class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export function SpatialViewer({
  stage = -1,
  compact = false,
}: {
  stage?: number;
  compact?: boolean;
}) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<SceneMode>("map");
  const [layers, setLayers] = useState<SceneLayers>({
    buildings: true,
    roads: true,
    water: true,
    rail: true,
  });
  const [cameraAction, setCameraAction] = useState<CameraAction>({ id: 0, action: "reset" });
  const [compare, setCompare] = useState(false);
  const [realMap, setRealMap] = useState(false);
  const [data, setData] = useState<SpatialSample | null>(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const host = useRef<HTMLDivElement>(null);
  const fail = useCallback(() => setUnavailable(true), []);
  const markReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    if (stage >= 0) {
      setMode(
        stage === 2 ? "samples" : stage === 3 ? "elevation" : stage >= 4 ? "engineering" : "map",
      );
      setCompare(false);
      setRealMap(false);
    }
  }, [stage]);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries.some((e) => e.isIntersecting);
        setVisible(inView);
        if (inView) {
          setEnabled(true);
        }
      },
      { rootMargin: "100px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const camera = (action: CameraAction["action"]) =>
    setCameraAction((x) => ({ id: x.id + 1, action }));
  const fallback = (
    <div className="scene-poster">
      <img
        src={poster.url}
        width="1541"
        height="960"
        alt="Render of the 3D Innsbruck terrain with mapped buildings, roads and the river Inn"
      />
      <div>
        <Box size={23} />
        <strong>A real place. A new perspective.</strong>
        <span>Public elevation + mapped infrastructure</span>
        {!unavailable && (
          <button onClick={() => setEnabled(true)} className="button">
            Explore in 3D
            <ArrowUpRight size={15} />
          </button>
        )}
        {unavailable && (
          <span>3D isn’t available on this device. The map and comparison remain accessible.</span>
        )}
      </div>
    </div>
  );
  return (
    <div
      className={`spatial-viewer ${compact ? "compact" : ""}`}
      ref={host}
      data-scene-ready={ready && !unavailable && visible ? "true" : "false"}
    >
      <div className="spatial-top">
        <span>
          <Layers3 size={17} />
          Innsbruck, Austria
        </span>
        <span>Public sample · not a Hantech project</span>
      </div>
      {compare ? (
        <MapComparison />
      ) : realMap ? (
        <div className="spatial-canvas real-map-canvas">
          <ClientOnly fallback={<div className="scene-loading">Loading the real-world map…</div>}>
            <Suspense fallback={<div className="scene-loading">Loading the real-world map…</div>}>
              <SceneBoundary fallback={<div className="scene-loading">The map could not be loaded. Please try again.</div>}>
                <RealWorldMap onClose={() => setRealMap(false)} />
              </SceneBoundary>
            </Suspense>
          </ClientOnly>
        </div>
      ) : (
        <div className="spatial-canvas">
          <ClientOnly fallback={fallback}>
            {enabled && !unavailable && visible ? (
              <SceneBoundary fallback={fallback}>
                <Suspense
                  fallback={<div className="scene-loading">Preparing the terrain experience…</div>}
                >
                  <TerrainScene
                    mode={mode}
                    layers={layers}
                    stage={stage}
                    cameraAction={cameraAction}
                    onReady={markReady}
                    onUnavailable={fail}
                    reduced={reduced}
                    onData={setData}
                  />
                </Suspense>
              </SceneBoundary>
            ) : (
              fallback
            )}
          </ClientOnly>
          {enabled && !unavailable && (
            <div className="scene-controls" aria-label="3D camera controls">
              <button aria-label="Open real-world map" title="Open real-world map" onClick={() => setRealMap(true)}>
                <MapIcon size={16} />
              </button>
              <button aria-label="Expand terrain" onClick={() => host.current?.requestFullscreen()}>
                <Maximize size={16} />
              </button>
              <button aria-label="Zoom in" onClick={() => camera("in")}>
                <Plus size={16} />
              </button>
              <button aria-label="Zoom out" onClick={() => camera("out")}>
                <Minus size={16} />
              </button>
              <button aria-label="Rotate terrain" onClick={() => camera("rotate")}>
                <RotateCw size={16} />
              </button>
              <button aria-label="Reset terrain view" onClick={() => camera("reset")}>
                <RotateCcw size={16} />
              </button>
            </div>
          )}
          <span className="scene-instruction">
            <Move size={13} />
            Drag to orbit · use + / − to zoom · page scroll stays free
          </span>
          {stage >= 0 && ready && (
            <div className="scene-stage-legend" aria-live="polite">
              {stageLegends[stage]?.map((l) => <span key={l}>{l}</span>)}
            </div>
          )}
          {stage === 4 && data && <ProfileChart data={data} />}
        </div>
      )}
      {!compact && (
        <div className="scene-mode-controls" aria-label="Terrain representations">
          {sceneModes.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id);
                setCompare(false);
                setRealMap(false);
              }}
              aria-pressed={!compare && !realMap && mode === m.id}
            >
              {m.name}
            </button>
          ))}
          <button
            onClick={() => {
              setRealMap(true);
              setCompare(false);
            }}
            aria-pressed={realMap}
          >
            Real-world map
          </button>
          <button
            onClick={() => {
              setCompare(!compare);
              setRealMap(false);
            }}
            aria-pressed={compare}
          >
            Map / contours
          </button>
        </div>
      )}
      {!compare && !realMap && (
        <div className="scene-layer-controls" aria-label="Map layers">
          {(["buildings", "roads", "water", "rail"] as const).map((k) => (
            <label key={k}>
              <input
                type="checkbox"
                checked={layers[k]}
                onChange={(e) => setLayers((l) => ({ ...l, [k]: e.target.checked }))}
              />
              {k === "water"
                ? "Waterways"
                : k === "rail"
                  ? "Railways"
                  : k[0]?.toUpperCase() + k.slice(1)}
            </label>
          ))}
        </div>
      )}
      <div className="spatial-footer">
        <p>
          {compare
            ? "Compare the same map with contours derived from its public elevation dataset. This is a layer comparison, not a measured accuracy assessment."
            : realMap
              ? "Explore live OpenStreetMap cartography of Innsbruck. Drag to pan, double-click or use the buttons to zoom, and open the map full-screen."
              : sceneModes.find((m) => m.id === mode)?.description}
        </p>
        <div>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors · ODbL
          </a>
          <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noreferrer">
            Mapzen terrain · Austria DGM / Copernicus
          </a>
          <span>Heights partly estimated · vertical relief 1.8×</span>
        </div>
      </div>
    </div>
  );
}
export function MapComparison() {
  const [position, setPosition] = useState(50);
  return (
    <div className="map-comparison">
      <img
        src={map.url}
        width="256"
        height="256"
        alt="OpenStreetMap base cartography of Innsbruck"
      />
      <img
        src={contours.url}
        width="1024"
        height="1024"
        alt="The same Innsbruck map with contours derived from public elevation"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <div className="comparison-labels">
        <span>Map + elevation contours</span>
        <span>Base map</span>
      </div>
      <div className="comparison-divider" style={{ left: `${position}%` }}>
        <span>↔</span>
      </div>
      <label className="comparison-range">
        <span>Compare map and elevation contours</span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(clampComparison(Number(e.target.value)))}
          aria-label="Compare map and elevation contours"
        />
      </label>
    </div>
  );
}
