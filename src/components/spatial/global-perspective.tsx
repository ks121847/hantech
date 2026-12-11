import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useState, useCallback } from "react";
import { Globe2, ArrowUpRight } from "lucide-react";
import { SceneBoundary } from "./spatial-viewer";
const Globe = lazy(() => import("./globe-scene"));
export function GlobalPerspective() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const [market, setMarket] = useState("India");
  const text =
    market === "India"
      ? "New Delhi delivery centre. Geospatial processing, surveying and engineering support."
      : `${market} is shown as a target collaboration market, not a verified overseas office or client location. Remote LiDAR, GIS, photogrammetry and BIM production capabilities are available to discuss.`;
  return (
    <div className="global-perspective" data-globe-ready={ready ? "true" : "false"}>
      <div className="globe-frame">
        {enabled ? (
          <ClientOnly fallback={<Globe2 />}>
            <Suspense fallback={<Globe2 />}>
              <SceneBoundary fallback={<Globe2 />}>
                <Globe onReady={markReady} market={market} />
              </SceneBoundary>
            </Suspense>
          </ClientOnly>
        ) : (
          <>
            <Globe2 strokeWidth={0.75} />
            <button className="text-link" onClick={() => setEnabled(true)}>
              Explore the Globe
              <ArrowUpRight size={15} />
            </button>
          </>
        )}
      </div>
      <div className="globe-markets" aria-label="Collaboration markets">
        {["India", "North America", "Europe", "Middle East", "Asia-Pacific"].map((m) => (
          <button key={m} onClick={() => setMarket(m)} aria-pressed={market === m}>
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
