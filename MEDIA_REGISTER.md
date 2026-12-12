# Hantech media register

| Asset | Source | Use | Rights and attribution |
| --- | --- | --- | --- |
| White-lettered three-colour logo | Existing Hantech website /hantech-logo-original.png | Navy header and footer | Existing Hantech brand asset; unchanged |
| Favicon | hantech.in/wp-content/uploads/2024/08/cropped-Hantech-icon-1-192x192.png | Browser icon | Official Hantech brand asset |
| Highway aerial | Pexels photo 4626415, images.pexels.com/photos/4626415/pexels-photo-4626415.jpeg | Hero | Pexels licence; illustrative infrastructure photography, not a Hantech project |
| Point cloud | hantech.in/wp-content/uploads/2024/12/point-cloud.jpg | LiDAR and technical showcase | Existing official Hantech site media; ownership/licensing confirmation required before publication; no client or project attribution inferred |
| Mobile LiDAR | hantech.in/wp-content/uploads/2024/12/MLS-2.jpg | Mobile mapping technical showcase | Existing official Hantech site media; ownership/licensing confirmation required before publication |
| Terrain | hantech.in/wp-content/uploads/2025/01/dtm.jpg | DTM technical showcase | Existing official Hantech site media; ownership/licensing confirmation required before publication |
| Orthophoto | hantech.in/wp-content/uploads/2025/01/ortho.jpg | Photogrammetry and orthophoto showcase | Existing official Hantech site media; ownership/licensing confirmation required before publication |
| Survey UAV | hantech.in/wp-content/uploads/2024/12/lidra-drone.jpg | Survey services | Existing official Hantech site media; no equipment ownership claim; licensing confirmation required before publication |

All app photography is hosted through Lovable Assets. The technical showcase displays static screenshots from official service pages, not an interactive dataset or a named client project. No AI-generated media is used.

## Public Innsbruck spatial sample

- Bounds: 11.3818359375–11.40380859375 E, 47.2643200803–47.2792290026 N.
- Bare-earth heights: Mapzen Terrain Tiles, AWS terrarium/14/8710/5744.png; accessed 2026-12-11. https://registry.opendata.aws/terrain-tiles/ and https://github.com/tilezen/joerd/blob/master/docs/attribution.md. Austria terrain data © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich, CC BY 3.0 AT; European terrain produced using Copernicus data and information funded by the European Union. The aggregate tile does not identify the contributor of each pixel.
- Map image: https://tile.openstreetmap.org/14/8710/5744.png. © OpenStreetMap contributors. Attribution and ODbL: https://www.openstreetmap.org/copyright.
- Feature geometry: small bounding-box extract from https://api.openstreetmap.org/api/0.6/map. © OpenStreetMap contributors, ODbL. Original public extract retained in /tmp during processing; the CDN sample JSON contains the reduced derived elevation/features database, accessible through the asset URL under the same ODbL terms for OSM feature content.
- Derived terrain: 65×65 elevation grid with actual sampled public DEM heights, 1.8× vertical exaggeration. Not LiDAR data. 550 mapped building footprints retained for performance; building heights come from mapped tags when present, otherwise illustrative estimates. Road, waterway and rail geometries are mapped features.
- Contour comparison: same OSM map, with 20 m contours computed from that same DEM. This is a layer comparison—not raw/processed imagery, a cadastral survey, an accuracy claim or a Hantech project.
- Project boundary, flight-plan lines and review markers are clearly labelled illustrative planning annotations over real terrain. No synthetic drone, fake scan-to-BIM pair or fabricated quality score is used.

## Public LiDAR demonstration

- Source: PDAL test/data/las/autzen_trim.las, https://github.com/PDAL/PDAL/blob/master/test/data/las/autzen_trim.las. Distribution copyright © 2025 Hobu, Inc., BSD licence, https://github.com/PDAL/PDAL/blob/master/LICENSE.txt. The complete distribution licence is preserved as a CDN asset linked beside the viewer.
- The source contains 110,000 genuine points; the viewer retains every fourth point, 27,500 observations. Original coordinates, RGB values and source class identifiers are preserved in the derived sample; coordinates are translated and uniformly scaled only for rendering.
- Source classifications: 1 = unclassified, 2 = ground. No vegetation or building classes have been invented. Colour/classification images are rendered from exactly the same points, camera and bounding box.
- This dataset is separate from the Innsbruck DEM/OSM sample. Neither dataset is represented as Hantech work or processing.

## Additional editorial assets

- Industry photographs reuse the technically relevant source photographs already linked on the existing website, downloaded from Pexels and stored as CDN pointers: roads 8860492; railways 3031102; water 38264962; power 12174436; mining 2892618; forestry 9210282; urban 5940392; oil & gas 4883682; AEC 4170185. Pexels licence applies. Images are explicitly illustrative and not Hantech project references.
- The official site's 400px sector images were inspected and rejected for this upgrade because several contain questionable surveying imagery or illustrations; they were not added to the app.
- Earth texture: https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg. NASA Blue Marble imagery, distributed in Three.js examples under its MIT distribution; NASA attribution is shown. No NASA logo or endorsement is implied. NASA media policy: https://www.nasa.gov/nasa-brand-center/images-and-media/.

## Powerline interactive upgrade (2026-12-11)

- Active LiDAR source: DALES 2, Bendjilali et al. (CVPR Workshops 2026), https://huggingface.co/datasets/mbendjilali/DALES-2, MIT dataset license as stated in the repository README. Download: test/5080_54470.laz. Retains source labels: 3 powerline conductors, 9 utility poles, 0 ground, 1/5 vegetation, 12/13/14 buildings; other labels remain contextual. These are DALES labels, **not ASPRS class numbers**.
- The web sample is a 220×220 m crop, class-stratified to preserve sparse wires, 62,014 points including 8,350 class-3 conductor observations and 113 class-9 utility pole observations. Coordinates translated, uniformly scaled 0.9 and axes reoriented for display; class identifiers unchanged. Height above ground is an estimate from nearest sampled ground returns, not an engineering clearance measurement. Wires were visually inspected in plan and elevation before use.
- Rejected USGS Mecklenburg and Colorado trial samples: their apparent class-14 groups formed broad overlap strips rather than wire geometry. They are not used in the app; their numeric codes were insufficient to establish conductor semantics. The earlier Autzen assets remain available but are no longer the active classification demo.

## V2 — Cinematic Geospatial Edition additions
| Pointer | Source | Licence / status |
|---|---|---|
| src/assets/innsbruck-map-hd.asset.json | 16 OpenStreetMap z16 tiles (x 34840–34843, y 22976–22979) stitched to 1024 px, same area as the earlier z14 tile | © OpenStreetMap contributors, ODbL |
| src/assets/terrain-poster.asset.json | Render of the project's own 3D Innsbruck scene (Mapzen terrain + OSM texture + OSM buildings) | Derivative of ODbL / Mapzen terrain sources |
| src/assets/dales-render.asset.json | Render of the DALES 2 test tile 5080_54470 subsample in the LiDAR viewer, source class colours | DALES 2, MIT licence; labels from the dataset |
| src/assets/s2-true.asset.json | EOX Sentinel-2 cloudless 2016 (s2cloudless_3857), 3×3 z14 tiles around Innsbruck | CC BY 4.0, “Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016)” |
| src/assets/s2-vari.asset.json | VARI (G−R)/(G+R−B) computed from the s2-true image; visible-band index, not NDVI | Derivative, CC BY 4.0 |
Derived at runtime (not stored): contours (marching squares), elevation profiles, D8 drainage, GIS layer images drawn from the OSM features in innsbruck-data. The real-world map mode also requests standard raster tiles directly from https://tile.openstreetmap.org/{z}/{x}/{y}.png with visible © OpenStreetMap contributors attribution; no API key is used.
Not sourced (gaps): licensed survey-drone GLB, rail cutaway model, open-pit mine model, pipeline corridor data, heritage photogrammetry model, matched building point cloud + BIM pair.
