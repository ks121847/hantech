import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { media } from "../../lib/hantech";
import poster from "../../assets/terrain-poster.asset.json";
import classes from "../../assets/dales-render.asset.json";
/** Four-scene data story: real world → capture → intelligence → engineering output. */
const scenes = [
  {
    name: "The real world",
    image: media.hero,
    w: 1920,
    h: 1278,
    move: "push",
    description: "Infrastructure corridors from above",
    credit: "Illustrative infrastructure photography · Pexels",
    alt: "Aerial perspective of a multilayer highway interchange",
  },
  {
    name: "Reality capture",
    image: media.drone,
    w: 1000,
    h: 800,
    move: "pan-left",
    description: "Drone and LiDAR acquisition",
    credit: "Technical media · Hantech service portfolio",
    alt: "Survey drone used for aerial LiDAR and photogrammetry capture",
  },
  {
    name: "Spatial intelligence",
    image: classes.url,
    w: 1821,
    h: 1026,
    move: "pull",
    description: "Classified point cloud · powerlines in orange",
    credit: "Render of public DALES 2 LiDAR · source class labels · MIT licence",
    alt: "Genuine airborne LiDAR point cloud coloured by its published classes, with powerline conductors highlighted",
  },
  {
    name: "Engineering output",
    image: poster.url,
    w: 1541,
    h: 960,
    move: "pan-right",
    description: "3D terrain with mapped infrastructure",
    credit: "Render of public Innsbruck terrain · Mapzen / © OpenStreetMap",
    alt: "3D terrain model of Innsbruck with mapped buildings, roads and river",
  },
];
const INTERVAL = 6500;
export function HeroPerspective() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [cycle, setCycle] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
    const el = host.current;
    if (!el) return;
    const o = new IntersectionObserver((e) => setInView(e.some((x) => x.isIntersecting)));
    o.observe(el);
    return () => o.disconnect();
  }, []);
  const running = playing && inView;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      setActive((a) => (a + 1) % scenes.length);
      setCycle((c) => c + 1);
    }, INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, active, cycle]);
  const s = scenes[active] ?? scenes[0]!;
  return (
    <div
      className="hero-media hero-perspective hero-cinematic"
      ref={host}
      data-playing={running ? "true" : "false"}
    >
      {scenes.map((x, i) => (
        <img
          key={x.name}
          src={x.image}
          width={x.w}
          height={x.h}
          fetchPriority={i === 0 ? "high" : "low"}
          loading={i === 0 ? "eager" : "lazy"}
          alt={i === active ? x.alt : ""}
          aria-hidden={i !== active}
          data-move={x.move}
          className={`hero-slide ${i === active ? "active" : ""}`}
        />
      ))}
      <div className="hero-scene-title" key={active} aria-live="polite">
        <span>Scene 0{active + 1}</span>
        <strong>{s.name}</strong>
      </div>
      <div className="hero-perspective-switch" aria-label="Hero scenes">
        {scenes.map((x, i) => (
          <button
            key={x.name}
            onClick={() => {
              setActive(i);
              setCycle((c) => c + 1);
            }}
            aria-pressed={i === active}
            aria-label={`Scene ${i + 1}: ${x.name}`}
          >
            <span>0{i + 1}</span>
            <em>{x.name}</em>
            {i === active && running && (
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
