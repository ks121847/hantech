import roads from "../../assets/industry-roads.asset.json";
import rail from "../../assets/industry-railways.asset.json";
import water from "../../assets/industry-water.asset.json";
import power from "../../assets/industry-power.asset.json";
import mining from "../../assets/industry-mining.asset.json";
import forest from "../../assets/industry-forestry.asset.json";
import urban from "../../assets/industry-urban.asset.json";
import oil from "../../assets/industry-oil-gas.asset.json";
import aec from "../../assets/industry-aec.asset.json";
export const industryVisuals: Record<string, { image: string; label: string; title: string; steps: string[] }> = {
  "roads-and-highways": {
    image: roads.url,
    label: "Corridor intelligence",
    title: "A clearer route from survey to design.",
    steps: ["Alignment & control", "Corridor mapping", "Terrain & cross-sections"],
  },
  "railways-and-metro": {
    image: rail.url,
    label: "Rail infrastructure",
    title: "Connect every part of the corridor.",
    steps: ["Route planning", "Topographic capture", "Engineering documentation"],
  },
  "water-resources": {
    image: water.url,
    label: "Water & terrain",
    title: "Understand the landscape around the flow.",
    steps: ["Catchment context", "Terrain & bathymetry", "Infrastructure planning"],
  },
  "power-and-energy": {
    image: power.url,
    label: "Energy infrastructure",
    title: "See the connections that matter.",
    steps: ["Transmission corridors", "Site & terrain survey", "Asset documentation"],
  },
  mining: {
    image: mining.url,
    label: "Surface intelligence",
    title: "Measure the landscape as it changes.",
    steps: ["Site survey", "Surface & volume analysis", "Progress comparison"],
  },
  "forestry-and-environment": {
    image: forest.url,
    label: "Environmental intelligence",
    title: "A more complete view of the canopy.",
    steps: ["Land-cover mapping", "Vegetation context", "Environmental monitoring"],
  },
  "urban-development": {
    image: urban.url,
    label: "Urban intelligence",
    title: "Bring the city’s layers together.",
    steps: ["Base mapping", "Spatial data organisation", "Planning context"],
  },
  "oil-and-gas": {
    image: oil.url,
    label: "Facility & corridor intelligence",
    title: "Know the infrastructure in detail.",
    steps: ["Route & facility survey", "Spatial documentation", "Inspection context"],
  },
  "architecture-engineering-construction": {
    image: aec.url,
    label: "The built environment",
    title: "A sound foundation for every model.",
    steps: ["Existing conditions", "Scan & model coordination", "As-built documentation"],
  },
};
export function IndustryVisual({ slug }: { slug: string }) {
  const v = industryVisuals[slug];
  if (!v) return null;
  return (
    <section className="industry-editorial">
      <div className="container">
        <div className="industry-wide-image">
          <img
            src={v.image}
            width="1200"
            height="800"
            loading="lazy"
            alt={v.label + " — illustrative sector photography"}
          />
          <div>
            <span className="eyebrow">{v.label}</span>
            <h2>{v.title}</h2>
          </div>
          <span className="photo-credit">
            Illustrative sector photography · Pexels · not a Hantech project
          </span>
        </div>
        <div className="industry-visual-steps">
          {v.steps.map((s, i) => (
            <div key={s}>
              <span>0{i + 1}</span>
              <h3>{s}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
