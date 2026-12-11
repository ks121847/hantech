import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { media } from "../../lib/hantech";
const scenes = [
  {
    name: "Infrastructure",
    image: media.hero,
    description: "Infrastructure from above",
    credit: "Illustrative infrastructure photography · Pexels",
    alt: "Aerial perspective of a multilayer highway interchange",
  },
  {
    name: "Point cloud",
    image: media.cloud,
    description: "A closer look at spatial detail",
    credit: "Technical media · Hantech service portfolio",
    alt: "Genuine point-cloud visual from Hantech’s LiDAR service page",
  },
  {
    name: "Terrain",
    image: media.terrain,
    description: "Understand the shape of the land",
    credit: "Technical media · Hantech service portfolio",
    alt: "Digital terrain visual from Hantech’s photogrammetry service page",
  },
];
const INTERVAL = 6000;
export function HeroPerspective() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      setActive((a) => (a + 1) % scenes.length);
      setCycle((c) => c + 1);
    }, INTERVAL);
    return () => window.clearTimeout(t);
  }, [playing, active, cycle]);
  const s = scenes[active] ?? scenes[0]!;
  return (
    <div className="hero-media hero-perspective" data-playing={playing ? "true" : "false"}>
      {scenes.map((x, i) => (
        <img
          key={x.name}
          src={x.image}
          width={i === 0 ? 1920 : 1000}
          height={i === 0 ? 1278 : 800}
          fetchPriority={i === 0 ? "high" : "low"}
          alt={i === active ? x.alt : ""}
          aria-hidden={i !== active}
          className={`hero-slide ${i === 0 ? "" : "technical-hero-image"} ${i === active ? "active" : ""}`}
        />
      ))}
      <div className="hero-perspective-switch" aria-label="Hero perspectives">
        {scenes.map((x, i) => (
          <button
            key={x.name}
            onClick={() => {
              setActive(i);
              setCycle((c) => c + 1);
            }}
            aria-pressed={i === active}
          >
            <span>0{i + 1}</span>
            {x.name}
            {i === active && playing && (
              <i key={cycle} className="hero-progress" style={{ animationDuration: `${INTERVAL}ms` }} />
            )}
          </button>
        ))}
        <button
          className="hero-play"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
      <div className="image-caption">
        <span>Perspective changes everything.</span>
        <span>
          {s.description}
          <ArrowUpRight size={15} />
        </span>
      </div>
      <span className="photo-credit">{s.credit}</span>
    </div>
  );
}
