import hero from "../assets/hero.asset.json";
import cloud from "../assets/point-cloud.asset.json";
import terrain from "../assets/dtm.asset.json";
import ortho from "../assets/ortho.asset.json";
import drone from "../assets/drone.asset.json";
import mobile from "../assets/mobile-lidar.asset.json";
export const media = {
  hero: hero.url,
  cloud: cloud.url,
  terrain: terrain.url,
  ortho: ortho.url,
  drone: drone.url,
  mobile: mobile.url,
};
export const categories = [
  "Geospatial Data Processing",
  "Survey & Data Acquisition",
  "Engineering & Digital Modelling",
  "Emerging Visualisation Solutions",
];
export type Service = {
  slug: string;
  name: string;
  description: string;
  category: number;
  image?: string;
};
export const services: Service[] = [
  {
    slug: "lidar-data-processing",
    name: "LiDAR Data Processing",
    description:
      "Point cloud classification, terrain modelling and feature extraction from airborne, drone, mobile and terrestrial LiDAR.",
    category: 0,
    image: media.cloud,
  },
  {
    slug: "photogrammetry",
    name: "Photogrammetry",
    description:
      "Aerial triangulation, stereo compilation, orthophoto production and 3D modelling from aerial, drone and satellite imagery.",
    category: 0,
    image: media.ortho,
  },
  {
    slug: "gis-services",
    name: "Geographic Information Systems (GIS)",
    description:
      "Spatial data creation, digitisation, georeferencing, analysis, geodatabase development and cartographic production.",
    category: 0,
  },
  {
    slug: "remote-sensing",
    name: "Remote Sensing",
    description:
      "Satellite imagery processing, land cover classification and change detection for environmental and planning applications.",
    category: 0,
  },
  {
    slug: "cadastral-mapping",
    name: "Cadastral Mapping",
    description:
      "Parcel mapping, georeferencing of land records and cadastral data preparation for land administration programmes.",
    category: 0,
  },
  {
    slug: "3d-modelling",
    name: "3D Modelling",
    description:
      "3D city models, terrain visualisations and spatial models from imagery and point cloud data.",
    category: 0,
    image: media.cloud,
  },
  {
    slug: "drone-surveys",
    name: "Drone Surveys",
    description:
      "Aerial mapping, topographical surveys, orthomosaics, stockpile volumes and construction progress monitoring.",
    category: 1,
    image: media.drone,
  },
  {
    slug: "drone-videography",
    name: "Drone Videography",
    description:
      "Professional aerial videography for infrastructure, construction and promotional applications.",
    category: 1,
    image: media.drone,
  },
  {
    slug: "topographical-surveys",
    name: "Topographical Surveys",
    description:
      "Ground surveys capturing terrain, features and elevations for engineering design and planning.",
    category: 1,
    image: media.terrain,
  },
  {
    slug: "dgps-surveys",
    name: "DGPS Surveys",
    description:
      "Differential GPS positioning for control networks, boundary mapping and georeferencing applications.",
    category: 1,
  },
  {
    slug: "bathymetric-surveys",
    name: "Bathymetric Surveys",
    description:
      "Underwater terrain and depth mapping for rivers, reservoirs, ports and coastal waters.",
    category: 1,
  },
  {
    slug: "gpr-surveys",
    name: "Ground Penetrating Radar (GPR) Surveys",
    description: "Subsurface utility and structure detection for safe excavation and design.",
    category: 1,
  },
  {
    slug: "bim-scan-to-bim",
    name: "BIM and Scan to BIM",
    description:
      "Point-cloud-to-BIM workflows, architectural and structural modelling and as-built documentation.",
    category: 2,
  },
  {
    slug: "scan-to-bim",
    name: "Scan to BIM",
    description:
      "Transform laser scanning point cloud data into architectural, structural and MEP building models.",
    category: 2,
  },
  {
    slug: "cad-drafting",
    name: "CAD Drafting",
    description:
      "Engineering drafting and structured CAD documentation for design and project delivery.",
    category: 2,
  },
  {
    slug: "architectural-structural-modelling",
    name: "Architectural & Structural Modelling",
    description:
      "Building information modelling for architectural and structural engineering coordination.",
    category: 2,
  },
  {
    slug: "ar-vr-solutions",
    name: "AR / VR Solutions",
    description: "Immersive spatial visualisation for understanding sites and engineering models.",
    category: 3,
  },
  {
    slug: "interactive-3d-environments",
    name: "Interactive 3D Environments",
    description: "Interactive presentation of spatial models and engineering environments.",
    category: 3,
  },
  {
    slug: "spatial-visualisation",
    name: "Spatial Visualisation",
    description:
      "Communicate terrain, mapping and engineering information through clear spatial representations.",
    category: 3,
  },
];
export const industries = [
  {
    slug: "roads-and-highways",
    name: "Roads & Highways",
    group: 0,
    description:
      "Corridor mapping, alignment surveys and road asset intelligence for highway programmes.",
  },
  {
    slug: "railways-and-metro",
    name: "Railways & Metro",
    group: 0,
    description:
      "Rail corridor mapping, station documentation and infrastructure surveys for rail programmes.",
  },
  {
    slug: "urban-development",
    name: "Urban Development",
    group: 0,
    description: "Base maps, 3D city models and planning GIS for cities and urban authorities.",
  },
  {
    slug: "architecture-engineering-construction",
    name: "Architecture, Engineering & Construction",
    group: 0,
    description:
      "Existing-conditions data, Scan to BIM and progress documentation for AEC projects.",
  },
  {
    slug: "mining",
    name: "Mining",
    group: 1,
    description:
      "Stockpile volumes, haul road surveys and pit progress mapping for mining operations.",
  },
  {
    slug: "water-resources",
    name: "Water Resources",
    group: 1,
    description:
      "Bathymetry, terrain modelling and flood-support mapping for water infrastructure.",
  },
  {
    slug: "forestry-and-environment",
    name: "Forestry & Environment",
    group: 1,
    description:
      "Canopy analysis, land cover mapping and environmental monitoring from remote data.",
  },
  {
    slug: "power-and-energy",
    name: "Power & Energy",
    group: 2,
    description:
      "Transmission corridor mapping, solar site surveys and plant as-built documentation.",
  },
  {
    slug: "oil-and-gas",
    name: "Oil & Gas",
    group: 2,
    description:
      "Pipeline route surveys, plant documentation and remote area mapping for energy operations.",
  },
  {
    slug: "archaeology-and-heritage",
    name: "Archaeology & Heritage",
    group: 2,
    description: "Non-contact documentation of monuments, sites and heritage landscapes.",
  },
];
export const stages = [
  {
    name: "Project Discovery",
    text: "Understanding requirements, business objectives, accuracy expectations and deliverables.",
  },
  {
    name: "Data Acquisition or Transfer",
    text: "Receiving or capturing the required geospatial datasets.",
  },
  {
    name: "Data Validation",
    text: "Reviewing source data, coordinate systems and project specifications.",
  },
  {
    name: "Processing and Analysis",
    text: "Executing agreed classification, mapping, modelling or engineering workflows.",
  },
  {
    name: "Quality Assurance",
    text: "Reviewing completeness, accuracy and compliance with agreed requirements.",
  },
  {
    name: "Delivery and Support",
    text: "Providing final outputs, documentation and revision support as agreed.",
  },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Hantech` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Hantech` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
