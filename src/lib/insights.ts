/** Knowledge Centre articles migrated verbatim from Hantech's earlier website. */
export type Insight = {
  slug: string;
  title: string;
  tag: string;
  date: string;
  minutes: number;
  service: string;
  sections: { heading: string; body: string[] }[];
};
export const insights: Insight[] = [
  {
    slug: "what-is-lidar-data-processing",
    title: "What Is LiDAR Data Processing and How Does It Work?",
    tag: "LiDAR",
    date: "17 November 2025",
    minutes: 7,
    service: "lidar-data-processing",
    sections: [
      { heading: "What LiDAR captures", body: ["A LiDAR sensor fires laser pulses at the ground and records how long each pulse takes to return. The result is a point cloud: millions of three-dimensional points, each with a position and often an intensity value. A single drone flight over a few square kilometres can easily produce hundreds of millions of these points.", "Raw point clouds are not yet usable for engineering. They contain noise, returns from birds and dust, and — crucially — no distinction between the ground surface, buildings, vehicles and vegetation. Turning that undifferentiated cloud into a reliable terrain model is the job of LiDAR data processing."] },
      { heading: "Step one: classification", body: ["The first major stage is classification: deciding what each point represents. Automated algorithms separate ground points from non-ground points, then further separate buildings, vegetation, vehicles and wires.", "Automated classification is never perfect. Professional workflows combine algorithms with manual quality passes, where technicians review tiles of the cloud and correct misclassifications — for example, points on steep slopes or under dense canopy where algorithms struggle."] },
      { heading: "Step two: terrain and surface models", body: ["Once ground points are isolated, they are gridded into a Digital Terrain Model (DTM) — the bare earth surface. Including all points instead produces a Digital Surface Model (DSM), which shows everything as it stands: buildings, trees, infrastructure.", "From these surfaces follow contours, cross-sections, elevation models and drainage analysis — the products engineering teams actually design from."] },
      { heading: "Step three: extraction and delivery", body: ["The final stage converts classified data into deliverables: feature vectors for roads and buildings, volumetric measurements of stockpiles, or structured BIM models of scanned assets.", "Deliverables are typically supplied in LAS/LAZ for point clouds, GeoTIFF for raster surfaces, and CAD or GIS formats for vectors — chosen to drop straight into the client's design environment."] },
      { heading: "Why it matters", body: ["The difference between a raw point cloud and a processed one is the difference between data and information. A well-processed LiDAR dataset becomes the single source of terrain truth that every subsequent design, analysis and construction decision relies on."] },
    ],
  },
  {
    slug: "lidar-vs-photogrammetry",
    title: "LiDAR vs Photogrammetry: Understanding the Differences",
    tag: "LiDAR",
    date: "1 November 2025",
    minutes: 6,
    service: "photogrammetry",
    sections: [
      { heading: "Two different ways of seeing", body: ["Photogrammetry builds 3D models from overlapping photographs. Software identifies matching features across hundreds of images and triangulates their positions. LiDAR measures distance directly, timing individual laser pulses.", "That single difference drives everything else: photogrammetry needs light and texture; LiDAR needs neither."] },
      { heading: "Where each method wins", body: ["Under vegetation canopy, LiDAR wins decisively. Laser pulses slip through gaps in leaves and reach the ground, while photogrammetry can only model what the camera can see.", "For visual outputs — orthomosaics, realistic 3D models, textured deliverables — photogrammetry excels, because every point carries photographic colour.", "For corridors with a single capture opportunity, LiDAR's direct measurement is more forgiving of poor lighting and low texture."] },
      { heading: "Accuracy and cost", body: ["Both methods achieve survey-grade accuracy with proper ground control and workflow. Photogrammetry equipment is generally cheaper; LiDAR units cost more but reduce re-flying risk.", "In practice, many projects combine them: LiDAR for the terrain surface, photogrammetry for the colour and detail layered on top."] },
      { heading: "Choosing for your project", body: ["Ask three questions: Does vegetation cover the ground you need to see? Do you need photorealistic outputs? What is the accuracy tolerance and re-capture cost?", "A geospatial partner that offers both methods — and processes data from either — can recommend the honest fit rather than the one they happen to fly."] },
    ],
  },
  {
    slug: "guide-to-outsourcing-lidar-processing",
    title: "A Guide to Outsourcing LiDAR Data Processing",
    tag: "Geospatial outsourcing",
    date: "8 October 2025",
    minutes: 8,
    service: "lidar-data-processing",
    sections: [
      { heading: "Why companies outsource processing", body: ["LiDAR processing is cyclical and skill-intensive. Capture crews may fly all season while processing capacity sits idle between projects — and hiring classification specialists for peaks is expensive everywhere in the world.", "Outsourcing converts that fixed capacity problem into a variable one: you pay for processed deliverables, not for benches that wait."] },
      { heading: "What to outsource — and what to keep", body: ["Process production (classification, DTM generation, feature extraction, drafting) transfers well because it is specification-driven and quality-checkable.", "Client relationships, final acceptance and methodology ownership usually stay in-house. The clearest dividing line: outsource the production that follows your specification; keep the specification itself."] },
      { heading: "Choosing a partner", body: ["Judge candidates on three things: their QA process (ask how errors are found, not whether they exist), their willingness to run a pilot on your real data, and the clarity of their specification questions before work starts.", "A partner who asks detailed questions about classification schemas, coordinate systems and deliverable formats before quoting is a partner who has done this before."] },
      { heading: "Structuring the first engagement", body: ["Start with a pilot project: one meaningful dataset, full specification, real deadline. Evaluate the deliverable exactly as you would an internal team's work.", "From there, scale through project-based work toward dedicated capacity or long-term delivery partnerships as trust accumulates."] },
      { heading: "Data protection expectations", body: ["Expect confidentiality agreements, controlled data access and defined data retention. Ask how datasets are stored, who can access them and what happens after project close — a professional partner answers all three without hesitation."] },
    ],
  },
  {
    slug: "understanding-dtm-dsm-dem",
    title: "Understanding DTM, DSM and DEM",
    tag: "LiDAR",
    date: "23 September 2025",
    minutes: 5,
    service: "lidar-data-processing",
    sections: [
      { heading: "The three surfaces", body: ["A Digital Terrain Model (DTM) represents the bare earth with buildings and vegetation removed. A Digital Surface Model (DSM) represents everything as it stands — rooftops, treetops, infrastructure. A Digital Elevation Model (DEM) is the umbrella term; in practice it is used loosely for either, which causes most of the confusion.", "The distinction is not academic. A flood model computed on a DSM instead of a DTM will treat every building as an obstacle in the watercourse."] },
      { heading: "Which one your project needs", body: ["Engineering design, earthworks and hydrology almost always need the DTM. Line-of-sight, telecommunications and urban modelling need the DSM. Environmental applications often need both, compared against each other to derive canopy height."] },
      { heading: "Where the surfaces come from", body: ["LiDAR is the most reliable source for DTMs because classification separates ground from non-ground points explicitly. Photogrammetry produces excellent DSMs but struggles to see the ground under canopy.", "When specifying deliverables, name the surface you mean and the points it should be built from — a one-line clarification that prevents the most common terrain data disappointment."] },
    ],
  },
  {
    slug: "understanding-point-cloud-classification",
    title: "Understanding Point Cloud Classification",
    tag: "LiDAR",
    date: "29 July 2025",
    minutes: 6,
    service: "lidar-data-processing",
    sections: [
      { heading: "Why classification is the heart of LiDAR work", body: ["Every LiDAR product downstream depends on classification. The DTM is only as good as the ground class; vegetation analysis only as good as the vegetation class; building extraction only as good as the building class.", "Classification assigns each point a category using the standard LAS class codes — ground, low/medium/high vegetation, buildings, and others defined by the project schema."] },
      { heading: "Automated first, human always", body: ["Algorithms handle the bulk: progressive ground filtering, geometric rules and machine learning sort most points correctly in hours instead of years.", "The residual errors concentrate where algorithms always struggle — steep terrain, dense canopy, low objects, bridge decks. Professional workflows route those tiles to human review, which is where quality is actually made."] },
      { heading: "Project schemas beat defaults", body: ["A client may need vehicles separated from buildings, or power lines split by voltage class, or a class the default schema never imagined. The classification schema is therefore a project decision, agreed before processing starts."] },
      { heading: "How to judge classified data", body: ["Check ground class in the hardest places: slopes, under trees, water edges. Sample check building footprints against imagery. Measure whether the DTM \"bleeds\" through vegetation. Fifteen minutes of targeted checking reveals more than any certificate."] },
    ],
  },
];
