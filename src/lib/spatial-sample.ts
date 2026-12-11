export type SamplePoint = [number, number];
export type SpatialSample = {
  grid: number;
  heights: number[];
  minimum: number;
  maximum: number;
  bounds: number[];
  name: string;
  verticalScale: number;
  features: {
    buildings: { points: SamplePoint[]; height: number; estimated: boolean }[];
    roads: { points: SamplePoint[]; kind: string }[];
    water: SamplePoint[][];
    rail: SamplePoint[][];
  };
};
export type SceneMode = "map" | "elevation" | "samples" | "engineering";
export type SceneLayers = { buildings: boolean; roads: boolean; water: boolean; rail: boolean };
export const sceneModes: { id: SceneMode; name: string; description: string }[] = [
  {
    id: "map",
    name: "Cartographic terrain",
    description:
      "OpenStreetMap cartography draped over real public bare-earth elevation. This is a map texture, not satellite imagery.",
  },
  {
    id: "samples",
    name: "Elevation samples",
    description:
      "Actual DEM grid observations displayed as 3D points. These are elevation samples, not raw LiDAR returns.",
  },
  {
    id: "elevation",
    name: "Elevation model",
    description:
      "Public bare-earth terrain heights, shaded by elevation. Vertical relief is exaggerated 1.8× for interpretation.",
  },
  {
    id: "engineering",
    name: "Built environment",
    description:
      "Mapped building footprints, road alignments, waterways and rail geometry. Building heights use mapped values where available, otherwise illustrative estimates.",
  },
];
export function heightAt(data: SpatialSample, u: number, v: number): number {
  const x = Math.max(0, Math.min(1, u)) * (data.grid - 1),
    y = Math.max(0, Math.min(1, v)) * (data.grid - 1);
  const x0 = Math.floor(x),
    y0 = Math.floor(y),
    x1 = Math.min(x0 + 1, data.grid - 1),
    y1 = Math.min(y0 + 1, data.grid - 1);
  const get = (a: number, b: number) => data.heights[b * data.grid + a] ?? data.minimum;
  return (
    (get(x0, y0) * (1 - (x - x0)) + get(x1, y0) * (x - x0)) * (1 - (y - y0)) +
    (get(x0, y1) * (1 - (x - x0)) + get(x1, y1) * (x - x0)) * (y - y0)
  );
}
export function toScene(data: SpatialSample, [u, v]: SamplePoint): [number, number, number] {
  return [
    (u - 0.5) * 100,
    ((heightAt(data, u, v) - data.minimum) / 17) * data.verticalScale,
    (v - 0.5) * 100,
  ];
}
export function clampComparison(value: number) {
  return Math.max(0, Math.min(100, value));
}
