import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import rgb from "../../assets/autzen-colour.asset.json";
import classes from "../../assets/autzen-classes.asset.json";
import license from "../../assets/pdal-license.asset.json";
import { SceneBoundary } from "./spatial-viewer";
const Scene = lazy(() => import("./lidar-scene"));
export function LidarDemo() {
  const [classified, setClassified] = useState(false);
  const [explore, setExplore] = useState(false);
  const [compare, setCompare] = useState(false);
  const [position, setPosition] = useState(50);
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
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
            Explore genuine public LiDAR observations. Switch from original point colour to the
            source dataset’s ground classification.
          </p>
        </div>
        <div className="lidar-layout">
          <div>
            <span className="eyebrow">The processing perspective</span>
            <h3>See what classification reveals.</h3>
            <p>
              Ground returns describe the land surface. Other observations capture the built and
              natural environment. Classification separates them into useful groups for subsequent
              modelling and analysis.
            </p>
            <div className="classification-legend">
              <span>
                <i />
                Class 2 · Ground
              </span>
              <span>
                <i />
                Class 1 · Unclassified
              </span>
            </div>
            <p className="small-note">
              These are the two classes present in this sample. Buildings and vegetation are not
              separately classified; no additional classes are invented.
            </p>
            <div className="lidar-steps">
              <span>01 Capture</span>
              <span>02 Inspect</span>
              <span>03 Classify</span>
              <span>04 Model</span>
            </div>
          </div>
          <div className="lidar-demo" data-lidar-ready={ready ? "true" : "false"}>
            <div className="spatial-top">
              <span>Autzen · public LiDAR sample</span>
              <span>27,500 actual points · subsampled 4:1</span>
            </div>
            <div className="lidar-canvas">
              {compare ? (
                <div className="map-comparison">
                  <img
                    src={rgb.url}
                    width="1200"
                    height="720"
                    alt="Original colour Autzen point cloud"
                  />
                  <img
                    src={classes.url}
                    width="1200"
                    height="720"
                    alt="Same Autzen cloud coloured by source ground classification"
                    style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  />
                  <div className="comparison-labels">
                    <span>Ground classification</span>
                    <span>Original point colour</span>
                  </div>
                  <div className="comparison-divider" style={{ left: `${position}%` }}>
                    <span>↔</span>
                  </div>
                  <label className="comparison-range">
                    <span>Compare LiDAR colour and ground classes</span>
                    <input
                      aria-label="Compare LiDAR colour and ground classes"
                      type="range"
                      min="0"
                      max="100"
                      value={position}
                      onChange={(e) => setPosition(Number(e.target.value))}
                    />
                  </label>
                </div>
              ) : explore ? (
                <ClientOnly
                  fallback={
                    <img
                      src={(classified ? classes : rgb).url}
                      alt="Public Autzen LiDAR point cloud"
                    />
                  }
                >
                  <Suspense
                    fallback={<div className="scene-loading">Preparing the point cloud…</div>}
                  >
                    <SceneBoundary
                      fallback={
                        <img
                          src={(classified ? classes : rgb).url}
                          alt="Public LiDAR visual — 3D unavailable"
                        />
                      }
                    >
                      <Scene classified={classified} onReady={markReady} />
                    </SceneBoundary>
                  </Suspense>
                </ClientOnly>
              ) : (
                <>
                  <img
                    src={(classified ? classes : rgb).url}
                    width="1200"
                    height="720"
                    loading="lazy"
                    alt={
                      classified
                        ? "Source ground classification of the real Autzen LiDAR cloud"
                        : "Original colours of the real Autzen LiDAR cloud"
                    }
                  />
                  <button
                    className="button lidar-explore"
                    onClick={() => {
                      const c = document.createElement("canvas");
                      const gl = c.getContext("webgl2");
                      if (gl) {
                        gl.getExtension("WEBGL_lose_context")?.loseContext();
                        setExplore(true);
                      }
                    }}
                  >
                    Explore Actual Points in 3D
                    <ArrowUpRight size={15} />
                  </button>
                </>
              )}
            </div>
            <div className="scene-mode-controls">
              <button
                onClick={() => {
                  setClassified(false);
                  setCompare(false);
                }}
                aria-pressed={!classified && !compare}
              >
                Original point colour
              </button>
              <button
                onClick={() => {
                  setClassified(true);
                  setCompare(false);
                }}
                aria-pressed={classified && !compare}
              >
                Ground classification
              </button>
              <button onClick={() => setCompare(!compare)} aria-pressed={compare}>
                Compare the same points
              </button>
            </div>
            <div className="spatial-footer">
              <p>
                PDAL’s public autzen_trim.las sample. Class labels are preserved from the source—not
                newly processed by Hantech. This is a separate public dataset from the Innsbruck
                terrain story.
              </p>
              <div>
                <a
                  href="https://github.com/PDAL/PDAL/blob/master/test/data/las/autzen_trim.las"
                  target="_blank"
                  rel="noreferrer"
                >
                  Source: PDAL test data
                </a>
                <a href={license.url} target="_blank" rel="noreferrer">
                  © Hobu, Inc. · BSD distribution licence
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
