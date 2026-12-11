import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mail, Phone, MapPin, Check, Layers3 } from "lucide-react";
import { categories, industries, media, services } from "../../lib/hantech";
import { Consultation } from "./navigation";
import { DeliveryProcess, TechnicalShowcase } from "./home";
import { LidarDemo } from "../spatial/lidar-demo";
import { MapComparison } from "../spatial/spatial-viewer";
import { IndustryTechnical } from "../spatial/industry-technical";
import {
  GisExplodedMap,
  LidarInfographic,
  PhotogrammetryInfographic,
  RemoteSensingInfographic,
  ScanToBimNotice,
  SurveyInfographic,
} from "../spatial/service-infographic";
import { GlobalPerspective } from "../spatial/global-perspective";
import { IndustryVisual } from "../spatial/industry-visual";
export function PageHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-heading">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{label}</span>
        </div>
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function ServicesPage() {
  return (
    <>
      <PageHeading
        label="Our services"
        title="From capture to intelligence."
        description="Four integrated capability areas. One connected partner for the complete spatial data lifecycle."
      />
      <section className="section">
        <div className="container">
          {categories.map((c, i) => (
            <section className="directory-group" key={c}>
              <div>
                <span className="eyebrow">Capability area 0{i + 1}</span>
                <h2>{c}</h2>
              </div>
              <div>
                {services
                  .filter((s) => s.category === i)
                  .map((s) => (
                    <Link
                      key={s.slug}
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="directory-link"
                    >
                      <div>
                        <h3>{s.name}</h3>
                        <p>{s.description}</p>
                      </div>
                      <ArrowUpRight />
                    </Link>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </section>
      <Consultation />
    </>
  );
}
export function ServicePage({ slug }: { slug: string }) {
  const s = services.find((s) => s.slug === slug);
  if (!s) return null;
  return (
    <>
      <PageHeading label="Our services" title={s.name} description={s.description} />
      <section className="section">
        <div className="container detail-layout">
          <div>
            <span className="eyebrow">{categories[s.category]}</span>
            <h2>
              Data with a purpose.
              <br />
              Outputs you can use.
            </h2>
            <p className="lead">{s.description}</p>
            <p>
              Every engagement begins with your project requirements: source data, coordinate
              system, output formats, acceptance criteria and delivery milestones. We align the
              workflow with the needs of your engineering or geospatial team.
            </p>
            <Link className="button" to="/request-quote">
              Discuss Your Requirements
              <ArrowUpRight size={17} />
            </Link>
          </div>
          {s.image ? (
            <figure>
              <img
                src={s.image}
                width="1000"
                height="800"
                alt={s.name + " official Hantech technical media"}
                loading="lazy"
              />
              <figcaption>
                Technical media from Hantech’s official service pages. No named client project is
                implied.
              </figcaption>
            </figure>
          ) : (
            <aside className="detail-aside">
              <Layers3 size={38} />
              <h3>A specification-led approach</h3>
              {[
                "Review project requirements",
                "Validate available source data",
                "Agree outputs and review stages",
                "Deliver with documentation",
              ].map((x) => (
                <p key={x}>
                  <Check size={17} />
                  {x}
                </p>
              ))}
            </aside>
          )}
        </div>
      </section>
      {slug === "lidar-data-processing" && <LidarInfographic />}
      {slug === "lidar-data-processing" && <LidarDemo />}
      {slug === "gis-services" && <GisExplodedMap />}
      {slug === "photogrammetry" && <PhotogrammetryInfographic />}
      {slug === "remote-sensing" && <RemoteSensingInfographic />}
      {["topographical-surveys", "dgps-surveys"].includes(slug) && <SurveyInfographic />}
      {["scan-to-bim", "bim-scan-to-bim"].includes(slug) && <ScanToBimNotice />}
      {slug === "cadastral-mapping" && (
        <section className="section service-section">
          <div className="container">
            <MapComparison />
            <p className="small-note">
              Public Innsbruck sample · © OpenStreetMap contributors · Mapzen terrain / Austria DGM
              / Copernicus
            </p>
          </div>
        </section>
      )}
      <DeliveryProcess />
      <section className="section">
        <div className="container">
          <h2>Connected capabilities</h2>
          <div className="related-links">
            {services
              .filter((x) => x.category === s.category && x.slug !== slug)
              .map((x) => (
                <Link key={x.slug} to="/services/$slug" params={{ slug: x.slug }}>
                  {x.name}
                  <ArrowUpRight size={18} />
                </Link>
              ))}
          </div>
        </div>
      </section>
      <Consultation />
    </>
  );
}
export function IndustriesPage() {
  return (
    <>
      <PageHeading
        label="Industry solutions"
        title="A clearer view of your industry."
        description="Sector-specific geospatial and engineering support for the built and natural environment."
      />
      <section className="section">
        <div className="container">
          {["Infrastructure", "Natural Resources", "Specialised Industries"].map((g, i) => (
            <div className="directory-group" key={g}>
              <h2>{g}</h2>
              <div>
                {industries
                  .filter((x) => x.group === i)
                  .map((x) => (
                    <Link
                      key={x.slug}
                      to="/industries/$slug"
                      params={{ slug: x.slug }}
                      className="directory-link"
                    >
                      <div>
                        <h3>{x.name}</h3>
                        <p>{x.description}</p>
                      </div>
                      <ArrowUpRight />
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Consultation />
    </>
  );
}
export function IndustryPage({ slug }: { slug: string }) {
  const i = industries.find((i) => i.slug === slug);
  if (!i) return null;
  return (
    <>
      <PageHeading label="Industry solutions" title={i.name} description={i.description} />
      <IndustryVisual slug={slug} />
      <IndustryTechnical slug={slug} />
      <section className="section">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">Sector-specific understanding</span>
            <h2>
              The right information.
              <br />
              For the next decision.
            </h2>
          </div>
          <div>
            <p className="lead">{i.description}</p>
            <p>
              We connect surveying, data processing and engineering workflows to your programme’s
              requirements. Scope, data specifications and deliverables are defined together before
              work begins.
            </p>
            <Link className="button" to="/request-quote">
              Discuss Your Project
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section service-section">
        <div className="container">
          <h2>Explore supporting services</h2>
          <div className="related-links">
            {services
              .filter((x) => [0, 1, 2].includes(x.category))
              .slice(0, 8)
              .map((x) => (
                <Link to="/services/$slug" params={{ slug: x.slug }} key={x.slug}>
                  {x.name}
                  <ArrowUpRight size={18} />
                </Link>
              ))}
          </div>
        </div>
      </section>
      <Consultation />
    </>
  );
}
export function AboutPage() {
  return (
    <>
      <PageHeading
        label="About Hantech"
        title="Complex data. Real-world progress."
        description="A multidisciplinary geospatial and engineering company, established in 2019 in New Delhi."
      />
      <section className="section">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>
              Turning information
              <br />
              into possibility.
            </h2>
          </div>
          <div>
            <p className="lead">
              Hantech Engineering and Technology Pvt. Ltd. brings geospatial services and
              engineering capabilities together for domestic and international markets.
            </p>
            <p>
              Our services span GIS, CAD, LiDAR and photogrammetry, along with architectural,
              structural and MEP building information modelling.
            </p>
            <p>
              We support infrastructure and environmental projects with field surveys, geospatial
              production and engineering-ready outputs. Our work connects the people who capture
              spatial information with the people who design, build and manage the world around us.
            </p>
            <Link to="/services" className="text-link">
              Explore Our Expertise
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <TechnicalShowcase />
      <Consultation />
    </>
  );
}
export function GlobalPage() {
  return (
    <>
      <PageHeading
        label="Global solutions"
        title="Your global geospatial delivery partner."
        description="Technical delivery and outsourcing support for geospatial companies, engineering consultancies, drone operators and surveying organisations."
      />
      <section className="section">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">International collaboration</span>
            <h2>
              One specification.
              <br />A shared standard.
            </h2>
          </div>
          <div>
            <p className="lead">
              Remote production support from New Delhi, built around the way your team works.
            </p>
            <p>
              Transfer your datasets through agreed channels. Define coordinate systems,
              classification schemas, output formats and review stages together. Receive reviewed
              deliverables with quality documentation.
            </p>
            <Link className="button" to="/request-quote">
              Request a Pilot Project
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section service-section">
        <div className="container">
          <h2>Ways to work together</h2>
          <div className="engagement-grid">
            {[
              {
                title: "Project-based outsourcing",
                text: "Defined scope, specification and timeline. You send data and requirements; we return quality-reviewed deliverables.",
              },
              {
                title: "Dedicated technical resources",
                text: "Specialists aligned with your projects, workflows and tools, subject to scoping and agreement.",
              },
              {
                title: "Long-term delivery partnerships",
                text: "An ongoing production partnership with agreed capacity, standards and communication rhythms.",
              },
              {
                title: "Overflow production support",
                text: "Extra capacity for peak workloads and deadline requirements.",
              },
              {
                title: "Trial or pilot engagements",
                text: "A small project on your own data to evaluate quality and fit before a larger commitment.",
              },
            ].map((x, i) => (
              <div key={x.title}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container global-grid">
          <GlobalPerspective />
          <div>
            <span className="eyebrow">A connected perspective</span>
            <h2>
              Technical capacity.
              <br />
              Without unnecessary distance.
            </h2>
            <p>
              Explore target collaboration markets. New Delhi is the delivery centre shown; no
              overseas offices are implied.
            </p>
          </div>
        </div>
      </section>
      <DeliveryProcess />
      <Consultation />
    </>
  );
}
export function ContactPage({ quote = false }: { quote?: boolean }) {
  return (
    <>
      <PageHeading
        label={quote ? "Request a quote" : "Contact Hantech"}
        title={quote ? "Let’s discuss your next project." : "Start with a conversation."}
        description="Share your objectives, datasets and technical requirements. Let’s find the right way forward."
      />
      <section className="section">
        <div className="container contact-layout">
          <div>
            <span className="eyebrow">Connect with our team</span>
            <h2>
              A project starts
              <br />
              with perspective.
            </h2>
            <p>
              For a detailed project enquiry, use Hantech’s existing enquiry page. You can also
              contact the team directly by email or phone.
            </p>
            <a
              className="button"
              href="https://hantech-geospatial-w-zm50.bolt.host/request-quote"
              target="_blank"
              rel="noreferrer"
            >
              Open Hantech’s Enquiry Form
              <ArrowUpRight size={18} />
            </a>
            <p className="small-note">Opens the existing Hantech website in a new tab.</p>
            <div className="contact-details">
              <a href="mailto:info@hantech.in">
                <Mail size={21} />
                <span>
                  <small>Email</small>info@hantech.in
                </span>
                <ArrowUpRight size={18} />
              </a>
              <a href="tel:+91931505151">
                <Phone size={21} />
                <span>
                  <small>Phone</small>+91 93115 05151
                </span>
                <ArrowUpRight size={18} />
              </a>
              <div>
                <MapPin size={21} />
                <span>
                  <small>Visit us</small>RZ-F-173/3, Sadh Nagar, Palam Colony,
                  <br />
                  New Delhi – 110045, India
                </span>
              </div>
            </div>
          </div>
          <aside className="contact-aside">
            <span className="eyebrow">A useful starting point</span>
            <h3>Tell us about</h3>
            {[
              "Your project and industry",
              "Available datasets and coverage",
              "Required outputs and formats",
              "Coordinate system and specifications",
              "Your timeline and review requirements",
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                {x}
              </div>
            ))}
            <p>
              Please don’t send confidential datasets before agreeing an appropriate transfer method
              with the team.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
export function InsightsPage() {
  return (
    <>
      <PageHeading
        label="Knowledge centre"
        title="A more informed perspective."
        description="Practical reading on LiDAR, GIS, photogrammetry and geospatial outsourcing."
      />
      <section className="section">
        <div className="container">
          <div className="directory-group">
            <h2>Technology & practice</h2>
            <div>
              {[
                {
                  slug: "what-is-lidar-data-processing",
                  title: "What Is LiDAR Data Processing and How Does It Work?",
                },
                {
                  slug: "lidar-vs-photogrammetry",
                  title: "LiDAR vs Photogrammetry: Understanding the Differences",
                },
                {
                  slug: "guide-to-outsourcing-lidar-processing",
                  title: "A Guide to Outsourcing LiDAR Data Processing",
                },
                { slug: "understanding-dtm-dsm-dem", title: "Understanding DTM, DSM and DEM" },
                {
                  slug: "understanding-point-cloud-classification",
                  title: "Understanding Point Cloud Classification",
                },
              ].map((x) => (
                <a
                  className="directory-link"
                  key={x.slug}
                  href={`https://hantech-geospatial-w-zm50.bolt.host/insights/${x.slug}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h3>{x.title}</h3>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
          <p className="small-note">Articles open on the existing Hantech website.</p>
        </div>
      </section>
      <Consultation />
    </>
  );
}
export function ProjectsPage() {
  return (
    <>
      <PageHeading
        label="Projects & capabilities"
        title="The detail behind the decisions."
        description="Explore genuine technical media and the workflows that turn captured spatial data into engineering-ready information."
      />
      <TechnicalShowcase />
      <section className="section">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">Project conversations</span>
            <h2>
              Expertise relevant
              <br />
              to your requirements.
            </h2>
          </div>
          <div>
            <p className="lead">Discuss your sector, data and deliverables with our team.</p>
            <p>
              Project references and client-specific material are shared subject to disclosure
              approval. No technical image on this page is presented as a named client project.
            </p>
            <Link className="button" to="/contact">
              Discuss Project Experience
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
export function CareersPage() {
  return (
    <>
      <PageHeading
        label="Careers"
        title="Map your career here."
        description="Explore opportunities across surveying, LiDAR, GIS, photogrammetry and engineering."
      />
      <section className="section">
        <div className="container intro-grid">
          <h2>
            A wider perspective
            <br />
            on your future.
          </h2>
          <div>
            <p className="lead">
              Work across the spatial data lifecycle with a multidisciplinary geospatial and
              engineering team.
            </p>
            <p>
              For current vacancies and application information, visit Hantech’s existing careers
              page.
            </p>
            <a
              className="button"
              href="https://hantech-geospatial-w-zm50.bolt.host/careers"
              target="_blank"
              rel="noreferrer"
            >
              View Current Opportunities
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
export function QualityPage() {
  return (
    <>
      <PageHeading
        label="Quality & data security"
        title="Trust is a process."
        description="Project specifications, structured reviews and responsible data handling support every delivery."
      />
      <section className="section">
        <div className="container">
          <div className="engagement-grid">
            {[
              {
                title: "Project-specific requirements",
                text: "Accuracy targets, classification schemas, formats and acceptance criteria are agreed before production.",
              },
              {
                title: "Data validation",
                text: "Source datasets are reviewed for completeness, coordinate systems, density and coverage.",
              },
              {
                title: "Review and documentation",
                text: "Sample approvals, stage reviews and final validation align outputs with the agreed specification.",
              },
              {
                title: "Confidentiality",
                text: "Data handling and confidentiality arrangements, including NDAs, can be discussed with our team.",
              },
              {
                title: "Secure transfer",
                text: "Datasets are exchanged through agreed, access-controlled channels suited to their volume and sensitivity.",
              },
              {
                title: "Client-specific workflows",
                text: "Review stages, QA checklists and sign-off points can be adopted as part of the project specification.",
              },
            ].map((x) => (
              <div key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
          <Link className="button" to="/contact">
            Request Procurement Documentation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <Consultation />
    </>
  );
}
