import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Layers3,
  ShieldCheck,
  Globe2,
  ScanLine,
  Map as MapIcon,
  Ruler,
  Building2,
  Plane,
} from "lucide-react";
import { categories, industries, media, services } from "../../lib/hantech";
import { industryVisuals } from "../spatial/industry-visual";

const disciplines = [
  {
    icon: Ruler,
    name: "Surveying",
    text: "Topographic, control and corridor surveys establish a reliable spatial reference for every later stage.",
    image: media.drone,
    service: "topographical-surveys",
  },
  {
    icon: MapIcon,
    name: "GIS",
    text: "Digitisation, geodatabases and analysis turn scattered information into organised, queryable layers.",
    image: media.ortho,
    service: "gis-services",
  },
  {
    icon: ScanLine,
    name: "LiDAR",
    text: "Point cloud classification, terrain modelling and feature extraction from airborne, mobile and terrestrial capture.",
    image: media.cloud,
    service: "lidar-data-processing",
  },
  {
    icon: Plane,
    name: "Photogrammetry",
    text: "Aerial triangulation, orthophotos and terrain models derived from aerial, drone and satellite imagery.",
    image: media.terrain,
    service: "photogrammetry",
  },
  {
    icon: Building2,
    name: "Engineering",
    text: "CAD drafting and digital models that carry spatial insight into design and documentation.",
    image: media.mobile,
    service: "",
  },
] as const;

export function IntroExplorer() {
  const [active, setActive] = useState(2);
  const d = disciplines[active] ?? disciplines[0];
  const valid = services.some((s) => s.slug === d.service);
  return (
    <section className="section intro">
      <div className="container intro-grid">
        <div>
          <span className="eyebrow">The Hantech perspective</span>
          <h2>
            Complex data.
            <br />
            Clear possibilities.
          </h2>
          <p className="lead">
            We bridge the gap between spatial information and real-world engineering decisions.
          </p>
          <p>
            Hantech Engineering and Technology Pvt. Ltd. brings surveying, GIS, LiDAR,
            photogrammetry and engineering together. Since 2019, we have supported infrastructure
            organisations and geospatial partners in India and internationally.
          </p>
          <Link to="/about" className="text-link">
            Discover Our Story
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="intro-explorer">
          <div className="intro-chips" role="tablist" aria-label="Hantech disciplines">
            {disciplines.map((x, i) => (
              <button
                key={x.name}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <x.icon size={16} />
                {x.name}
              </button>
            ))}
          </div>
          <div className="intro-panel" key={d.name}>
            <img src={d.image} width="1000" height="800" loading="lazy" alt={`${d.name} — technical media`} />
            <div>
              <span className="eyebrow">Discipline 0{active + 1} / 05</span>
              <h3>{d.name}</h3>
              <p>{d.text}</p>
              {valid ? (
                <Link to="/services/$slug" params={{ slug: d.service }} className="text-link">
                  Explore {d.name}
                  <ArrowUpRight size={16} />
                </Link>
              ) : (
                <Link to="/services" className="text-link">
                  Explore Services
                  <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
          </div>
          <div className="intro-flow" aria-hidden>
            {disciplines.map((x, i) => (
              <span key={x.name} className={i <= active ? "on" : ""} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const [sub, setSub] = useState(0);
  const list = services.filter((s) => s.category === active);
  const featured = list[sub] ?? list[0];
  if (!featured) return null;
  const pick = (i: number) => {
    setActive(i);
    setSub(0);
  };
  return (
    <section className="section service-section" id="capabilities">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Our capabilities</span>
            <h2>
              From capture.
              <br />
              To clarity.
            </h2>
          </div>
          <div>
            <p>One connected partner for the complete spatial data lifecycle.</p>
            <Link to="/services" className="text-link">
              View All Services
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <div className="service-layout">
          <div className="category-list" aria-label="Service categories">
            {categories.map((c, i) => (
              <button
                key={c}
                aria-pressed={active === i}
                onClick={() => pick(i)}
                onMouseEnter={() => active !== i && pick(i)}
                className={active === i ? "selected" : ""}
              >
                <span>0{i + 1}</span>
                <strong>{c}</strong>
                <em>{services.filter((s) => s.category === i).length} services</em>
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
          <div className="service-feature" key={`${active}-${sub}`}>
            <div className="service-feature-media">
              {featured.image ? (
                <img
                  src={featured.image}
                  width="1000"
                  height="800"
                  loading="lazy"
                  alt={featured.name + " technical visual from Hantech’s official website"}
                />
              ) : (
                <div className="technical-text-panel">
                  <div className="layer-stack" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </div>
                  <h3>{featured.name}</h3>
                  <p>
                    Structured spatial information.
                    <br />
                    Clear engineering communication.
                  </p>
                </div>
              )}
              <span className="service-count">
                0{sub + 1} / 0{list.length}
              </span>
            </div>
            <div className="service-feature-copy">
              <span className="eyebrow">Capability area 0{active + 1}</span>
              <h3>{featured.name}</h3>
              <p>{featured.description}</p>
              <div className="service-tabs" aria-label={`${categories[active]} services`}>
                {list.map((s, i) => (
                  <button
                    key={s.slug}
                    aria-pressed={i === sub}
                    onClick={() => setSub(i)}
                    onMouseEnter={() => setSub(i)}
                  >
                    <Check size={13} />
                    {s.name}
                  </button>
                ))}
              </div>
              <Link to="/services/$slug" params={{ slug: featured.slug }} className="text-link">
                Explore {featured.name}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const capabilities = [
  {
    icon: Layers3,
    title: "Connected capabilities",
    text: "Surveying, geospatial processing and engineering specialists working across the complete data lifecycle.",
    points: ["Survey & acquisition", "LiDAR, GIS & photogrammetry", "CAD & digital modelling"],
    image: media.cloud,
  },
  {
    icon: ShieldCheck,
    title: "Quality by design",
    text: "Agreed specifications, structured checks and deliverable validation at every stage.",
    points: ["Agreed specification", "Structured review stages", "Deliverable validation"],
    image: media.terrain,
  },
  {
    icon: Globe2,
    title: "A collaborative partner",
    text: "Defined milestones, transparent communication and technical resources aligned with your project.",
    points: ["Defined milestones", "Transparent communication", "Aligned technical resources"],
    image: media.ortho,
  },
];
export function CapabilityExplorer() {
  const [active, setActive] = useState(0);
  return (
    <section className="section capabilities">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Why Hantech</span>
            <h2>
              Precision in the work.
              <br />
              Partnership in the process.
            </h2>
          </div>
          <Link to="/quality-data-security" className="text-link">
            Our Quality Approach
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="capability-grid interactive">
          {capabilities.map((x, i) => (
            <button
              key={x.title}
              className={i === active ? "open" : ""}
              aria-expanded={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <img src={x.image} alt="" loading="lazy" width="1000" height="800" />
              <span className="capability-number">0{i + 1}</span>
              <x.icon size={28} />
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <ul>
                {x.points.map((p) => (
                  <li key={p}>
                    <Check size={13} />
                    {p}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const list = industries.slice(0, 7);
  const ind = list[active] ?? list[0]!;
  const v = industryVisuals[ind.slug];
  return (
    <section className="section industry-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Industry solutions</span>
            <h2>
              Expertise that sees
              <br />
              the bigger picture.
            </h2>
          </div>
          <div>
            <p>
              Spatial intelligence for the infrastructure, resources and environments that shape our
              world.
            </p>
            <Link to="/industries" className="text-link">
              Explore All Industries
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <div className="industry-layout">
          <div className="industry-image">
            {list.map((x, i) => {
              const img = industryVisuals[x.slug]?.image ?? media.hero;
              return (
                <img
                  key={x.slug}
                  src={img}
                  alt={i === active ? `${x.name} — illustrative sector photograph` : ""}
                  width="1600"
                  height="1000"
                  loading="lazy"
                  className={i === active ? "active" : ""}
                />
              );
            })}
            <div key={ind.slug}>
              <span>{v?.label ?? ind.name}</span>
              <h3>{v?.title ?? ind.description}</h3>
              {v && (
                <ol>
                  {v.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              )}
            </div>
            <span className="photo-credit">Illustrative sector photography · Pexels</span>
          </div>
          <div className="industry-links">
            {list.map((i, n) => (
              <Link
                key={i.slug}
                to="/industries/$slug"
                params={{ slug: i.slug }}
                className={n === active ? "active" : ""}
                onMouseEnter={() => setActive(n)}
                onFocus={() => setActive(n)}
              >
                <span className="row-number">0{n + 1}</span>
                <span>
                  {i.name}
                  <small>{i.description}</small>
                </span>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
