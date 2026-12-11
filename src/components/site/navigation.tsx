import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X, Mail, Phone, ArrowUpRight } from "lucide-react";
import logo from "../../assets/logo.asset.json";
import { categories, industries, services } from "../../lib/hantech";

export function Header() {
  const [open, setOpen] = useState<"Services" | "Industries" | null>(null);
  const [mobile, setMobile] = useState(false);
  const [ready, setReady] = useState(false);
  const header = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = useLocation({ select: (l) => l.pathname });
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [path]);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  const leave = () => {
    cancel();
    timer.current = setTimeout(() => setOpen(null), 180);
  };
  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(null);
          setMobile(false);
        }
      }}
    >
      <div className="utility">
        <div className="container utility-inner">
          <div>
            <a href="mailto:info@hantech.in">
              <Mail size={12} />
              info@hantech.in
            </a>
            <a href="tel:+91931505151">
              <Phone size={12} />
              +91 93115 05151
            </a>
          </div>
        </div>
      </div>
      <div className="container nav-row">
        <Link to="/" aria-label="Hantech home" className="brand">
          <img
            src={logo.url}
            width="768"
            height="267"
            alt="Hantech Engineering and Technology Pvt. Ltd."
          />
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav" onMouseLeave={leave}>
          <Link to="/" className={path === "/" ? "nav-link active" : "nav-link"}>
            Home
          </Link>
          <Link to="/about" className="nav-link">
            About
          </Link>
          {(["Services", "Industries"] as const).map((name) => (
            <div
              key={name}
              className="nav-menu-trigger"
              onMouseEnter={() => {
                cancel();
                setOpen(name);
              }}
            >
              <button
                className="nav-link"
                aria-expanded={open === name}
                aria-controls={`${name.toLowerCase()}-menu`}
                onClick={() => {
                  cancel();
                  setOpen(open === name ? null : name);
                }}
              >
                {name}
                <ChevronDown size={13} />
              </button>
            </div>
          ))}
          <Link to="/international-solutions" className="nav-link">
            Global Solutions
          </Link>
          <Link to="/projects" className="nav-link">
            Projects
          </Link>
          <Link to="/insights" className="nav-link">
            Insights
          </Link>
        </nav>
        <Link to="/request-quote" className="button quote-button">
          Request a Quote
          <ArrowUpRight size={16} />
        </Link>
        <button
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
          className="mobile-toggle"
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
      {ready && <span data-testid="navigation-ready" hidden />}
      {open && (
        <div
          className="mega-menu"
          id={`${open.toLowerCase()}-menu`}
          onMouseEnter={cancel}
          onMouseLeave={leave}
        >
          <div className="mega-title">
            <span>{open === "Industries" ? "Industry expertise" : "Our capabilities"}</span>
            <Link to={open === "Industries" ? "/industries" : "/services"}>
              View All {open}
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className={`mega-columns ${open === "Services" ? "four-columns" : ""}`}>
            {(open === "Industries"
              ? ["Infrastructure", "Natural Resources", "Specialised Industries"]
              : categories
            ).map((group, i) => (
              <div key={group}>
                <h3>{group}</h3>
                {open === "Industries"
                  ? industries
                      .filter((x) => x.group === i)
                      .map((x) => (
                        <Link key={x.slug} to="/industries/$slug" params={{ slug: x.slug }}>
                          {x.name}
                          <ArrowUpRight size={13} />
                        </Link>
                      ))
                  : services
                      .filter((x) => x.category === i)
                      .map((x) => (
                        <Link key={x.slug} to="/services/$slug" params={{ slug: x.slug }}>
                          {x.name}
                          <ArrowUpRight size={13} />
                        </Link>
                      ))}
              </div>
            ))}
          </div>
        </div>
      )}
      {mobile && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          {(["Services", "Industries"] as const).map((name) => (
            <details key={name}>
              <summary>
                {name}
                <ChevronDown size={16} />
              </summary>
              <Link to={name === "Services" ? "/services" : "/industries"}>View All {name}</Link>
              {name === "Services"
                ? categories.map((c, i) => (
                    <div key={c}>
                      <h3>{c}</h3>
                      {services
                        .filter((s) => s.category === i)
                        .map((s) => (
                          <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}>
                            {s.name}
                          </Link>
                        ))}
                    </div>
                  ))
                : ["Infrastructure", "Natural Resources", "Specialised Industries"].map((c, i) => (
                    <div key={c}>
                      <h3>{c}</h3>
                      {industries
                        .filter((s) => s.group === i)
                        .map((s) => (
                          <Link key={s.slug} to="/industries/$slug" params={{ slug: s.slug }}>
                            {s.name}
                          </Link>
                        ))}
                    </div>
                  ))}
            </details>
          ))}
          <Link to="/international-solutions">Global Solutions</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/request-quote" className="button">
            Request a Quote
            <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}
export function Consultation() {
  return (
    <section className="consultation">
      <div className="container consultation-inner">
        <div>
          <span className="eyebrow">Let’s work together</span>
          <h2>
            Your next project.
            <br />A clearer perspective.
          </h2>
        </div>
        <div>
          <p>
            Tell us what you’re planning. We’ll help you turn complex spatial data into your next
            step forward.
          </p>
          <Link className="button" to="/request-quote">
            Discuss Your Project
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" aria-label="Hantech home">
            <img src={logo.url} width="768" height="267" alt="Hantech" />
          </Link>
          <p>
            Geospatial intelligence and engineering solutions. From data acquisition to
            decision-ready deliverables.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About Hantech</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/international-solutions">Global Solutions</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/projects">Projects</Link>
          <Link to="/insights">Knowledge Centre</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/quality-data-security">Quality & Data Security</Link>
        </div>
        <div>
          <h3>Start a conversation</h3>
          <a href="mailto:info@hantech.in">
            info@hantech.in
            <ArrowUpRight size={15} />
          </a>
          <a href="tel:+91931505151">+91 93115 05151</a>
          <p>New Delhi, India</p>
          <Link to="/contact">
            Contact us
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Hantech Engineering and Technology Pvt. Ltd.</span>
        <a
          href="https://hantech-geospatial-w-zm50.bolt.host/privacy-policy"
          target="_blank"
          rel="noreferrer"
        >
          Privacy Policy
          <ArrowUpRight size={12} />
        </a>
        <span>Built on expertise. Driven by precision.</span>
      </div>
    </footer>
  );
}
