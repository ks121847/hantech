import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Check, Layers3 } from "lucide-react";
import { stages, media } from "../../lib/hantech";
import { SpatialViewer } from "./spatial-viewer";
const contexts = [
  {
    label: "Plan the right perspective",
    title: "Start with the landscape.",
    text: "Identify the project area, required outputs and a suitable survey approach. The sample marks an illustrative project boundary and proposed control locations over real terrain.",
    tags: ["Project scope", "Area of interest", "Survey specification"],
    image: media.ortho,
  },
  {
    label: "Capture or connect",
    title: "Build the data foundation.",
    text: "Plan systematic acquisition or agree a secure transfer of existing datasets. A simplified drone diagram follows illustrative parallel flight lines, with overlapping image footprints. It is not a recorded mission.",
    tags: ["Flight planning", "Image coverage", "Data transfer"],
    image: media.drone,
  },
  {
    label: "Inspect before processing",
    title: "Understand what’s captured.",
    text: "Review coordinate systems, coverage and source completeness. Coverage tiles and inspection locations sit over genuine elevation grid samples, not LiDAR observations.",
    tags: ["Alignment", "Coverage", "Source review"],
    image: media.cloud,
  },
  {
    label: "Reveal the structure",
    title: "Turn observations into insight.",
    text: "Generate bare-earth surfaces, contours and structured layers. Contours here are computed from the public elevation model; buildings and corridors come from mapped data.",
    tags: ["Terrain modelling", "Feature extraction", "GIS layers"],
    image: media.terrain,
  },
  {
    label: "Review against the specification",
    title: "Make every layer count.",
    text: "Inspect an elevation profile drawn from the same terrain. Feature and layer review happens against the specification, without invented quality scores.",
    tags: ["Layer comparison", "Feature review", "Deliverable checks"],
    image: media.mobile,
  },
  {
    label: "Ready for the next decision",
    title: "Deliver a clearer picture.",
    text: "The camera pulls back to show terrain, contours and mapped features together. Final formats, documentation and support are agreed around your project requirements.",
    tags: ["Structured outputs", "Documentation", "Ongoing support"],
    image: media.ortho,
  },
];
export function DeliveryStory() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const section = useRef<HTMLElement>(null);
  const manualUntil = useRef(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (performance.now() < manualUntil.current) return;
      const area = section.current?.getBoundingClientRect();
      if (!area || area.top > window.innerHeight * 0.7 || area.bottom < 180) return;
      const target = window.innerHeight * 0.48;
      let best = -1,
        distance = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - target);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      if (best >= 0) setActive(best);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  const select = (i: number) => {
    manualUntil.current = performance.now() + 1600;
    setActive(i);
  };
  const current = contexts[active] ?? contexts[0]!;
  return (
    <section className="section delivery-story" ref={section}>
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">From the first brief to the final deliverable</span>
            <h2>
              Every Project.
              <br />
              Engineered with Precision.
            </h2>
          </div>
          <p>
            Discover how Hantech transforms complex spatial information into accurate, actionable
            engineering deliverables.
          </p>
        </div>
        <div className="story-layout">
          <div className="story-stages">
            {stages.map((s, i) => (
              <div
                ref={(el) => {
                  refs.current[i] = el;
                }}
                key={s.name}
                className={`story-stage ${active === i ? "selected" : ""}`}
              >
                <button
                  onClick={() => select(i)}
                  aria-pressed={active === i}
                  aria-label={`Stage ${i + 1}: ${s.name}`}
                >
                  <span className="story-stage-number">0{i + 1}</span>
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.text}</p>
                  </div>
                  <ChevronRight size={17} />
                </button>
                <div className="story-mobile-visual">
                  <img
                    src={contexts[i]?.image}
                    width="1000"
                    height="800"
                    loading="lazy"
                    alt={`${s.name} — relevant Hantech service media`}
                  />
                  <span>{contexts[i]?.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="story-visual">
            <div className="story-progress">
              <span>Project lifecycle</span>
              <span>0{active + 1} / 06</span>
              <div>
                <span style={{ width: `${((active + 1) / 6) * 100}%` }} />
              </div>
            </div>
            <div className="story-visual-copy" key={active}>
              <span className="eyebrow">{current.label}</span>
              <h3>{current.title}</h3>
            </div>
            <SpatialViewer stage={active} compact />
            <div className="story-context" aria-live="polite">
              <p>{current.text}</p>
              <div>
                {current.tags.map((t) => (
                  <span key={t}>
                    <Check size={12} />
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <Link to="/request-quote" className="text-link">
              Discuss Your Project
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="story-source-note">
          <Layers3 size={16} />
          <p>
            The 3D story uses one public Innsbruck sample. Survey plans and check locations are
            illustrative; no Hantech project, drone acquisition, accuracy result or LiDAR dataset is
            implied.
          </p>
        </div>
      </div>
    </section>
  );
}
