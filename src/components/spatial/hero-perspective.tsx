import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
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
export function HeroPerspective() {
  const [active, setActive] = useState(0);
  const s = scenes[active] ?? scenes[0]!;
  return (
    <div className="hero-media hero-perspective">
      <img
        key={s.name}
        src={s.image}
        width={active === 0 ? 1920 : 1000}
        height={active === 0 ? 1278 : 800}
        fetchPriority={active === 0 ? "high" : "auto"}
        alt={s.alt}
        className={active === 0 ? "" : "technical-hero-image"}
      />
      <div className="hero-perspective-switch" aria-label="Hero perspectives">
        {scenes.map((s, i) => (
          <button key={s.name} onClick={() => setActive(i)} aria-pressed={i === active}>
            <span>0{i + 1}</span>
            {s.name}
          </button>
        ))}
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
