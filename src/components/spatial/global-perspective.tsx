import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useState, useCallback, useEffect, useRef } from "react";
import { Globe2, Pause, Play } from "lucide-react";
import { SceneBoundary } from "./spatial-viewer";
const Globe = lazy(() => import("./globe-scene"));
const regions = ["India", "North America", "Europe", "Middle East", "Asia-Pacific"];
export function GlobalPerspective() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [spin, setSpin] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const markReady = useCallback(() => setReady(true), []);
  const [market, setMarket] = useState("India");
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setSpin(true);
    const el = host.current;
    if (!el) return;
    const o = new IntersectionObserver(
      (e) => {
        const v = e.some((x) => x.isIntersecting);
        setVisible(v);
        if (v) setEnabled(true);
      },
      { rootMargin: "200px" },
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  const pick = useCallback((m: string) => {
    setMarket(m);
    setSpin(false);
  }, []);
  const text =
    market === "India"
      ? "New Delhi delivery centre. Geospatial processing, surveying and engineering support."
      : `${market} is shown as a target collaboration market, not a verified overseas office or client location. Remote LiDAR, GIS, photogrammetry and BIM production capabilities are available to discuss.`;
  const icon = <Globe2 strokeWidth={0.75} />;
  return (
    <div className="global-perspective" ref={host} data-globe-ready={ready ? "true" : "false"}>
      <div className="globe-frame">
        {enabled ? (
          <ClientOnly fallback={icon}>
            <Suspense fallback={icon}>
              <SceneBoundary fallback={icon}>
                <Globe onReady={markReady} market={market} spin={spin && visible} onPick={pick} />
              </SceneBoundary>
            </Suspense>
          </ClientOnly>
        ) : (
          icon
        )}
        <button
          className="globe-spin"
          onClick={() => setSpin((s) => !s)}
          aria-label={spin ? "Pause globe rotation" : "Rotate globe"}
        >
          {spin ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <span className="globe-hint">Drag to rotate · select a region</span>
      </div>
      <div className="globe-markets" aria-label="Collaboration markets">
        {regions.map((m) => (
          <button key={m} onClick={() => pick(m)} aria-pressed={market === m}>
            {m}
          </button>
        ))}
      </div>
      <p aria-live="polite">{text}</p>
      <span>
        Earth texture: NASA Blue Marble via Three.js examples · target markets are not overseas
        offices
      </span>
    </div>
  );
}
