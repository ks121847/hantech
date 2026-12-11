# Hantech technical storytelling upgrade

## What changed

- The existing design, navy sticky header, menus, catalogue routes, content and external enquiry entry points remain in place.
- The project lifecycle is now a two-column six-stage visual story, with stage numbers, concise descriptions, progress, manual selection and reading-position activation. Its sticky desktop visual uses the same real Innsbruck environment. Phones receive stacked relevant technical imagery rather than a forced sticky canvas.
- Main terrain viewer: actual public DEM heights, OpenStreetMap cartography, 550 mapped building footprints, road, waterway and rail geometry. Cartographic terrain, elevation sample points, elevation surface and built environment modes; layer toggles, orbit, zoom buttons, rotation and reset. Relief exaggeration and estimated building heights are disclosed.
- Genuine LiDAR demonstration: 27,500 actual points from PDAL’s Autzen sample, original RGB and source classification retained. The source only contains ground and unclassified points; no vegetation or building classes have been invented. Actual 3D coordinates can be explored on demand.
- Keyboard/mouse/touch range-based comparisons use the same source data: base map versus DEM contours, and original LiDAR point colours versus ground classification.
- Hero has stable typography with manually selected infrastructure, point-cloud and terrain perspectives. There is no autoplay, generated video, particles or rainbow typography.
- International section includes an on-demand textured Earth globe and region controls; India is the delivery centre, other regions are explicitly target markets, never overseas offices.
- Relevant service pages include actual LiDAR or related map-layer demonstrations. Nine industry pages have distinct technically relevant photographs and sector-specific workflow labels. Heritage retains its existing content rather than using an inaccurate illustration.
- Added restrained dropdown, image, arrow, progress and contextual-heading transitions. Reduced-motion styles disable these transitions. Renderer code and datasets load separately from SSR page content; demand rendering, capped pixel density, offscreen terrain unmounting, geometry disposal, static fallbacks and error boundaries limit overhead.
- Dataset, derivative, texture and photography provenance is recorded in MEDIA_REGISTER.md. The PDAL distribution licence is preserved and linked in the UI.

## Verification performed

- 33 tests passed: 30 existing routing tests plus three terrain interpolation, disclosed scale and comparison-boundary tests.
- Production build completed successfully. Latest platform validation after app edits: build OK.
- Browser exercised hero image switching; Industries menu; all four terrain modes; camera zoom/rotate/reset; layer toggles; actual LiDAR 3D rendering; both keyboard comparisons; all six manual stages; textured globe readiness; target-market selection; four representative industry pages and LiDAR service page. No page or console errors were observed in that run.
- Screenshots visually inspected for terrain, actual LiDAR, delivery scene, textured Earth and current 502px preview layout. A canvas existing in the page was not accepted as a completed render; readiness and visible geometry were checked.
- Reduced-motion layout checks at 502×674, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080: no horizontal overflow, responsive navigation, automatic desktop stage activation, mobile stacked stages, sticky header background and keyboard comparison passed.
- Browser with WebGL disabled at 390×844 verified that static map, essential information and contour comparison remain accessible.
- Existing enquiry link verified. No enquiry submitted; notification delivery remains untested.

## Deliberate boundaries and remaining limitations

- The Innsbruck sample is real elevation/map data, not satellite imagery, raw LiDAR, a surveyed DSM or a Hantech client project. Survey boundaries, flight plan and review markers are clearly illustrative. No fake drone model, fictitious quality scores, fabricated BIM model or misleading labels are used.
- The public Autzen LiDAR is a separate environment, not represented as the source of the Innsbruck terrain. Its supplied classes illustrate ground classification, not a Hantech classification job.
- Exact satellite→orthophoto, DSM→DTM, building-scan→BIM and engineering-design comparisons were not added because suitable matched assets were not obtained. The available data is not relabelled to imply these capabilities.
- The delivery story does not show a realistic moving drone, independently verified acquisition, live coordinate validation, client CAD/BIM deliverables or a continuous scientific classification pipeline. Those require suitable recorded or authoritatively paired source material.
- Industry-specific 3D models are not fabricated. Distinct relevant sector photography and workflows replace generic blank pages, but authoritative industry models remain unavailable.
- Real-device GPU frame rate, physical touch feel and Safari GPU behavior cannot be established from the software-rendered sandbox. In the preview, drag the terrain, use +/−, move each comparison, and select globe markets to check your device’s feel. Core rendering and control wiring were exercised here.
- Public points are subsampled for web performance. The terrain is for visual explanation, not survey/design measurements.
- Original enquiry integrations and full original article content still require the original source archive. The existing Bolt website has not been changed.
- Technical media reused from official Hantech pages still needs owner rights confirmation before publication; original phone-number discrepancy and approved client material remain pending from the earlier redesign.
