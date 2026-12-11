import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Layers3,
  Globe2,
  ShieldCheck,
  ScanLine,
  MoveUpRight,
  Check,
  Plus,
} from "lucide-react";
import { categories, industries, media, services, stages } from "../../lib/hantech";
import { Consultation } from "./navigation";

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span />
            Geospatial Intelligence & Engineering
          </span>
          <h1>
            Mapping
            <br />
            the World.
            <br />
            <span>
              Engineering
              <br />
              the Future.
            </span>
          </h1>
          <p>
            Advanced geospatial data processing, surveying and engineering solutions that help
            infrastructure organisations transform complex spatial information into actionable
            intelligence.
          </p>
          <div className="hero-actions">
            <Link to="/request-quote" className="button">
              Discuss Your Project
              <ArrowUpRight size={17} />
            </Link>
            <Link to="/services" className="text-link">
              Explore Our Services
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="short-line" />
            Clarity from the ground up.
          </div>
        </div>
        <div className="hero-media">
          <img
            src={media.hero}
            width="1920"
            height="1278"
            fetchPriority="high"
            alt="Aerial perspective of a multilayer highway interchange"
          />
          <div className="image-caption">
            <span>Perspective changes everything.</span>
            <span>
              Infrastructure from above
              <ArrowUpRight size={15} />
            </span>
          </div>
          <span className="photo-credit">Illustrative infrastructure photography · Pexels</span>
        </div>
      </section>
      <section className="credentials">
        <div className="container credential-grid">
          <div>
            <span className="credential-number">2019</span>
            <span>Established in New Delhi</span>
          </div>
          <div>
            <Layers3 />
            <span>
              Multidisciplinary
              <br />
              <strong>Technical expertise</strong>
            </span>
          </div>
          <div>
            <Globe2 />
            <span>
              Domestic & international
              <br />
              <strong>Delivery capabilities</strong>
            </span>
          </div>
          <div>
            <ShieldCheck />
            <span>
              From capture to delivery
              <br />
              <strong>Quality-focused workflows</strong>
            </span>
          </div>
        </div>
      </section>
      <section className="section intro">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">The Hantech perspective</span>
            <h2>
              Complex data.
              <br />
              Clear possibilities.
            </h2>
            <Link to="/about" className="text-link">
              Discover Our Story
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div>
            <p className="lead">
              We bridge the gap between spatial information and real-world engineering decisions.
            </p>
            <p>
              Hantech Engineering and Technology Pvt. Ltd. brings surveying, GIS, LiDAR,
              photogrammetry and engineering together. Since 2019, we have supported infrastructure
              organisations and geospatial partners in India and internationally.
            </p>
            <p>
              From the first dataset to the final deliverable, we focus on what matters: information
              your team can confidently put to work.
            </p>
          </div>
        </div>
      </section>
      <ServiceShowcase />
      <TechnicalShowcase />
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
                Spatial intelligence for the infrastructure, resources and environments that shape
                our world.
              </p>
              <Link to="/industries" className="text-link">
                Explore All Industries
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
          <div className="industry-layout">
            <div className="industry-image">
              <img
                src={media.hero}
                alt="Road infrastructure seen from above"
                width="1920"
                height="1278"
                loading="lazy"
              />
              <div>
                <span>Infrastructure</span>
                <h3>
                  A better foundation
                  <br />
                  for every decision.
                </h3>
              </div>
            </div>
            <div className="industry-links">
              {industries.slice(0, 7).map((i, n) => (
                <Link key={i.slug} to="/industries/$slug" params={{ slug: i.slug }}>
                  <span className="row-number">0{n + 1}</span>
                  <span>{i.name}</span>
                  <ArrowUpRight size={20} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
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
          <div className="capability-grid">
            {[
              {
                icon: Layers3,
                title: "Connected capabilities",
                text: "Surveying, geospatial processing and engineering specialists working across the complete data lifecycle.",
              },
              {
                icon: ShieldCheck,
                title: "Quality by design",
                text: "Agreed specifications, structured checks and deliverable validation at every stage.",
              },
              {
                icon: Globe2,
                title: "A collaborative partner",
                text: "Defined milestones, transparent communication and technical resources aligned with your project.",
              },
            ].map((x) => (
              <div key={x.title}>
                <x.icon size={28} />
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <DeliveryProcess />
      <section className="section global-section">
        <div className="container global-grid">
          <div className="global-mark">
            <Globe2 strokeWidth={0.8} />
            <span>
              New Delhi, India
              <br />
              <strong>A connected delivery perspective</strong>
            </span>
          </div>
          <div>
            <span className="eyebrow">International collaboration</span>
            <h2>
              Your expertise.
              <br />
              Our production capacity.
            </h2>
            <p>
              Remote geospatial and engineering support for surveying companies, drone operators and
              engineering consultancies. A shared specification. Clear checkpoints. Reviewed
              deliverables.
            </p>
            <div className="global-tags">
              <span>LiDAR & GIS</span>
              <span>Photogrammetry</span>
              <span>CAD & BIM</span>
            </div>
            <Link to="/international-solutions" className="text-link">
              Explore Global Solutions
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Knowledge centre</span>
              <h2>A more informed perspective.</h2>
            </div>
            <Link to="/insights" className="text-link">
              All Insights
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="insight-grid">
            {[
              {
                slug: "what-is-lidar-data-processing",
                title: "What Is LiDAR Data Processing and How Does It Work?",
                img: media.cloud,
                tag: "LiDAR",
              },
              {
                slug: "lidar-vs-photogrammetry",
                title: "LiDAR vs Photogrammetry: Understanding the Differences",
                img: media.ortho,
                tag: "Geospatial technology",
              },
              {
                slug: "guide-to-outsourcing-lidar-processing",
                title: "A Guide to Outsourcing LiDAR Data Processing",
                img: media.mobile,
                tag: "Global collaboration",
              },
            ].map((x) => (
              <a
                key={x.slug}
                href={`https://hantech-geospatial-w-zm50.bolt.host/insights/${x.slug}`}
                target="_blank"
                rel="noreferrer"
              >
                <img width="1000" height="800" loading="lazy" src={x.img} alt="" />
                <span>{x.tag}</span>
                <h3>{x.title}</h3>
                <span className="text-link">
                  Read Insight
                  <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Consultation />
    </>
  );
}

export function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const featured = services.find((s) => s.category === active);
  if (!featured) return null;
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
                onClick={() => setActive(i)}
                className={active === i ? "selected" : ""}
              >
                <span>0{i + 1}</span>
                <strong>{c}</strong>
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
          <div className="service-feature">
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
                <Layers3 size={52} />
                <h3>{categories[active]}</h3>
                <p>
                  Structured spatial information.
                  <br />
                  Clear engineering communication.
                </p>
              </div>
            )}
            <div className="service-feature-copy">
              <span className="eyebrow">Capability area 0{active + 1}</span>
              <h3>{featured.name}</h3>
              <p>{featured.description}</p>
              <div className="service-mini-links">
                {services
                  .filter((s) => s.category === active)
                  .slice(1, 4)
                  .map((s) => (
                    <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}>
                      <Check size={14} />
                      {s.name}
                    </Link>
                  ))}
              </div>
              <Link to="/services/$slug" params={{ slug: featured.slug }} className="text-link">
                Explore Service
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const technicalViews = [
  {
    name: "LiDAR Point Cloud",
    image: media.cloud,
    description:
      "Dense three-dimensional observations capture the geometry of buildings, infrastructure and surrounding terrain.",
    deliverable: "Point cloud data",
    source: "LiDAR service page",
  },
  {
    name: "Orthophoto",
    image: media.ortho,
    description:
      "Geometrically corrected aerial imagery provides a consistent visual base for mapping, measurements and land-use interpretation.",
    deliverable: "Orthomosaic imagery",
    source: "Photogrammetry service page",
  },
  {
    name: "Terrain Model",
    image: media.terrain,
    description:
      "A bare-earth elevation model supports terrain interpretation, contour generation, drainage analysis and engineering design.",
    deliverable: "Digital terrain model",
    source: "Photogrammetry service page",
  },
  {
    name: "Mobile Mapping",
    image: media.mobile,
    description:
      "Mobile LiDAR captures corridor features and infrastructure geometry for extraction, mapping and engineering documentation.",
    deliverable: "Corridor point cloud",
    source: "LiDAR service page",
  },
];
export function TechnicalShowcase() {
  const [active, setActive] = useState(0);
  const v = technicalViews[active] ?? technicalViews[0]!;
  return (
    <section className="section technical-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A closer look</span>
            <h2>
              Spatial data.
              <br />
              Real-world intelligence.
            </h2>
          </div>
          <p>
            See the detail behind the decisions. A selection of genuine technical visuals from
            Hantech’s service portfolio.
          </p>
        </div>
        <div className="technical-viewer">
          <div className="viewer-top">
            <span>
              <ScanLine size={19} />
              Geospatial deliverables
            </span>
            <span>Technical image showcase</span>
          </div>
          <div className="viewer-content">
            <div className="viewer-image">
              <img
                src={v.image}
                width="1000"
                height="800"
                loading="lazy"
                alt={v.name + " — official Hantech service visual"}
              />
              <span>{v.deliverable}</span>
            </div>
            <div className="viewer-sidebar">
              <span className="eyebrow">Explore the outputs</span>
              {technicalViews.map((t, i) => (
                <button
                  key={t.name}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  className={active === i ? "selected" : ""}
                >
                  <span>0{i + 1}</span>
                  {t.name}
                  <MoveUpRight size={15} />
                </button>
              ))}
              <div className="viewer-description">
                <h3>{v.name}</h3>
                <p>{v.description}</p>
              </div>
              <Link to="/services" className="text-link">
                Discover the Capabilities
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <div className="viewer-bottom">
            <span>Source: Hantech · {v.source}</span>
            <span>Static technical media, not an interactive dataset or named client project.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
export function DeliveryProcess() {
  const [active, setActive] = useState(0);
  const s = stages[active] ?? stages[0]!;
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Our delivery process</span>
            <h2>
              A clear path.
              <br />
              At every stage.
            </h2>
          </div>
          <p>
            Structured, documented and collaborative. From the first conversation to the final
            handover.
          </p>
        </div>
        <div className="process-steps">
          {stages.map((s, i) => (
            <button
              key={s.name}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={active === i ? "selected" : ""}
            >
              <span>0{i + 1}</span>
              <strong>{s.name}</strong>
              <Plus size={16} />
            </button>
          ))}
        </div>
        <div className="process-detail">
          <span>0{active + 1}</span>
          <div>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </div>
          <span className="process-label">
            Built around your specification
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </section>
  );
}
