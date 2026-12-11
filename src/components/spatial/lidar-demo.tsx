import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Minus, Plus, RotateCcw, Pause, Play, ScanLine, Square } from "lucide-react";
import { SceneBoundary } from "./spatial-viewer";
import { lidarClasses, type LidarGroup } from "../../lib/lidar-classes";
import type { LidarCamera } from "./lidar-scene";
const Scene = lazy(() => import("./lidar-scene"));
export function LidarDemo() {
  const [colourBy, setColourBy] = useState<"height" | "class">("class");
  const [hidden, setHidden] = useState<LidarGroup[]>([]);
  const [enabled, setEnabled] = useState(false);
  const [spin, setSpin] = useState(false);
  const [camera, setCamera] = useState<LidarCamera>({ id: 0, action: "reset" });
  const [ready, setReady] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const markReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setSpin(true);
    const el = host.current;
    if (!el) return;
    const o = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setEnabled(true), {
      rootMargin: "150px",
    });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  const cam = (action: LidarCamera["action"]) => setCamera((c) => ({ id: c.id + 1, action }));
  const toggle = (g: LidarGroup) =>
    setHidden((h) => (h.includes(g) ? h.filter((x) => x !== g) : [...h, g]));
  const isolate = hidden.length === 5 && !hidden.includes("wire");
  return (
    <section className="section lidar-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">From observations to useful classes</span>
            <h2>
              Every point.
              <br />A clearer purpose.
            </h2>
          </div>
          <p>
            Explore genuine public airborne LiDAR along a transmission corridor. Isolate the
            powerlines, switch classes on and off and orbit the scene.
          </p>
        </div>
        <div className="lidar-demo wide" ref={host} data-lidar-ready={ready ? "true" : "false"}>
          <div className="spatial-top">
            <span>
              <ScanLine size={16} />
              DALES 2 · public airborne LiDAR sample
            </span>
            <span>Public sample · not a Hantech project · 62,014 points · source labels</span>
          </div>
          <div className="lidar-body">
            <div className="lidar-canvas">
              <ClientOnly fallback={<div className="scene-loading">Preparing the point cloud…</div>}>
                {enabled ? (
                  <Suspense fallback={<div className="scene-loading">Preparing the point cloud…</div>}>
                    <SceneBoundary
                      fallback={
                        <div className="scene-loading">3D isn’t available on this device.</div>
                      }
                    >
                      <Scene
                        colourBy={colourBy}
                        hidden={hidden}
                        camera={camera}
                        spin={spin}
                        onReady={markReady}
                      />
                    </SceneBoundary>
                  </Suspense>
                ) : (
                  <div className="scene-loading">Preparing the point cloud…</div>
                )}
              </ClientOnly>
              <div className="scene-controls" aria-label="Point cloud camera controls">
                <button aria-label="Zoom in to point cloud" onClick={() => cam("in")}>
                  <Plus size={16} />
                </button>
                <button aria-label="Zoom out of point cloud" onClick={() => cam("out")}>
                  <Minus size={16} />
                </button>
                <button aria-label="Top view" onClick={() => cam("top")}>
                  <Square size={15} />
                </button>
                <button aria-label="Reset point cloud view" onClick={() => cam("reset")}>
                  <RotateCcw size={16} />
                </button>
                <button
                  aria-label={spin ? "Pause rotation" : "Rotate point cloud"}
                  onClick={() => setSpin((s) => !s)}
                >
                  {spin ? <Pause size={15} /> : <Play size={15} />}
                </button>
              </div>
              <span className="scene-instruction">Drag to orbit · buttons to zoom · page scroll stays free</span>
            </div>
            <aside className="lidar-panel">
              <span className="eyebrow">Colour points by</span>
              <div className="lidar-segment">
                <button onClick={() => setColourBy("class")} aria-pressed={colourBy === "class"}>
                  Classification
                </button>
                <button onClick={() => setColourBy("height")} aria-pressed={colourBy === "height"}>
                  Height above ground
                </button>
              </div>
              <span className="eyebrow">Classes</span>
              <div className="lidar-class-list">
                {lidarClasses.map((c) => {
                  const on = !hidden.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => toggle(c.id)}
                      aria-pressed={on}
                      aria-label={`${on ? "Hide" : "Show"} ${c.name}`}
                    >
                      <i style={{ background: `var(${c.token})` }} />
                      <span>
                        {c.name}
                        <small>{c.codes}</small>
                      </span>
                      {on ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                  );
                })}
              </div>
              <button
                className="button lidar-isolate"
                aria-pressed={isolate}
                onClick={() =>
                  setHidden(isolate ? [] : ["ground", "vegetation", "building", "pole", "other"])
                }
              >
                {isolate ? "Show all classes" : "Isolate powerlines"}
              </button>
              <p className="small-note">
                Class codes are preserved from the DALES 2 annotations, not newly processed by
                Hantech. Points are subsampled for the web.
              </p>
            </aside>
          </div>
          <div className="spatial-footer">
            <p>
              DALES 2 test tile 5080_54470, cropped and class-stratified for the web. Source powerline
              and pole labels are preserved; height is estimated relative to nearby ground points.
            </p>
            <div>
              <a href="https://huggingface.co/datasets/mbendjilali/DALES-2" target="_blank" rel="noreferrer">
                Source: DALES 2 · Bendjilali et al. (2026)
              </a>
              <span>MIT dataset license · public research sample</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
