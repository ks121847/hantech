import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { SpatialViewer } from "../spatial/spatial-viewer";
import { DeliveryStory } from "../spatial/delivery-story";
import { LidarDemo } from "../spatial/lidar-demo";
import { GlobalPerspective } from "../spatial/global-perspective";
import { HeroPerspective } from "../spatial/hero-perspective";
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
import {
  IntroExplorer,
  ServiceShowcase,
  CapabilityExplorer,
  IndustryExplorer,
} from "./home-interactive";
export { ServiceShowcase };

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
        <HeroPerspective />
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
      <IntroExplorer />
      <ServiceShowcase />
      <TechnicalShowcase />
      <LidarDemo />
      <IndustryExplorer />
      <CapabilityExplorer />
      <DeliveryProcess />
      <section className="section global-section">
        <div className="container global-grid">
          <GlobalPerspective />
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
  return (
    <section className="section technical-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A real place. Multiple perspectives.</span>
            <h2>
              Spatial data.
              <br />
              Real-world intelligence.
            </h2>
          </div>
          <p>
            Explore real public terrain, mapped buildings and infrastructure. Orbit the landscape,
            reveal its layers and inspect the detail behind the decisions.
          </p>
        </div>
        <SpatialViewer />
      </div>
    </section>
  );
}
export function DeliveryProcess() {
  return <DeliveryStory />;
}
