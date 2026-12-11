import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { insights } from "../../lib/insights";
import { services } from "../../lib/hantech";
import { PageHeading } from "./content";
import { Consultation } from "./navigation";

export const contact = {
  email: "info@hantech.in",
  phones: [
    { label: "+91 93115 05151", tel: "+919311505151" },
    { label: "+91 92051 33315", tel: "+919205133315" },
  ],
  address: "RZ-F-173/3, Sadh Nagar, Palam Colony, New Delhi – 110045, India",
};

export function InsightArticle({ slug }: { slug: string }) {
  const a = insights.find((x) => x.slug === slug);
  if (!a) return null;
  const svc = services.find((s) => s.slug === a.service);
  const more = insights.filter((x) => x.slug !== slug).slice(0, 2);
  return (
    <>
      <PageHeading label={a.tag} title={a.title} description={`Hantech Technical Team · ${a.minutes} min read · ${a.date}`} />
      <article className="section">
        <div className="container article-body">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </section>
          ))}
          {svc && (
            <aside className="article-related">
              <span className="eyebrow">Related service</span>
              <Link to="/services/$slug" params={{ slug: svc.slug }} className="text-link">
                Explore Hantech’s {svc.name} capabilities <ArrowUpRight size={16} />
              </Link>
            </aside>
          )}
          <div className="article-more">
            <h2>Continue reading</h2>
            {more.map((m) => (
              <Link key={m.slug} to="/insights/$slug" params={{ slug: m.slug }} className="directory-link">
                <h3>{m.title}</h3>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
      </article>
      <Consultation />
    </>
  );
}

export function PrivacyPage() {
  const parts: [string, string][] = [
    ["1. Who we are", `Hantech Engineering and Technology Pvt. Ltd. (“Hantech”, “we”) operates this website from ${contact.address}. Questions about this policy can be sent to ${contact.email}.`],
    ["2. Information we collect", "This website does not use enquiry forms. When you contact us by email or phone, we receive the information you choose to share, such as your name, email address, company, phone number and project details. Basic technical data, such as pages visited and referring pages, may be recorded to understand how visitors use the site."],
    ["3. How we use your information", "We use the information you provide to respond to your enquiry, prepare quotations and deliver services. We do not sell your personal information to third parties."],
    ["4. Client project data", "Datasets transferred to us for processing are handled under the confidentiality arrangements agreed for each project, are accessed only by the project team, and are retained or deleted per the agreed project terms."],
    ["5. Data security", "We apply reasonable technical and organisational measures to protect personal information against unauthorised access or disclosure."],
    ["6. Your rights", `You may request access to, correction of, or deletion of the personal information we hold about you by writing to ${contact.email}. We will respond within a reasonable period.`],
    ["7. Changes to this policy", "We may update this policy from time to time. The current version is always published on this page."],
  ];
  return (
    <>
      <PageHeading label="Legal" title="Privacy Policy" description="How Hantech handles the personal information you share with us." />
      <section className="section">
        <div className="container article-body">
          {parts.map(([h, p]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

/** Direct enquiry channels. No form is shown until a delivering form is approved. */
export function EnquiryChannels({ quote }: { quote: boolean }) {
  const subject = encodeURIComponent(quote ? "Project quotation request" : "Enquiry from hantech website");
  const body = encodeURIComponent(
    "Name:\nCompany:\nCountry:\nPhone:\n\nProject type (e.g. LiDAR, GIS, photogrammetry, survey, BIM):\nArea / quantity:\nInput data available:\nCoordinate system:\nRequired outputs and formats:\nTarget timeline:\n",
  );
  return (
    <div className="contact-details">
      <a href={`mailto:${contact.email}?subject=${subject}&body=${body}`}>
        <Mail size={21} />
        <span>
          <small>{quote ? "Email your project brief" : "Email"}</small>
          {contact.email}
        </span>
        <ArrowUpRight size={18} />
      </a>
      {contact.phones.map((p) => (
        <a key={p.tel} href={`tel:${p.tel}`}>
          <Phone size={21} />
          <span>
            <small>Phone</small>
            {p.label}
          </span>
          <ArrowUpRight size={18} />
        </a>
      ))}
      <a href="https://www.google.com/maps/place/Hantech+Engineering+and+Technology+Private+Limited/@28.5919582,77.0939624,17z" target="_blank" rel="noreferrer">
        <MapPin size={21} />
        <span>
          <small>Office</small>
          {contact.address}
        </span>
        <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
