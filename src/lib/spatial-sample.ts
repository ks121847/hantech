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
/** Marching-squares contour segments in UV space for one elevation level. */
export function contourSegments(data: SpatialSample, level: number): [SamplePoint, SamplePoint][] {
  const n = data.grid;
  const h = (x: number, y: number) => data.heights[y * n + x] ?? data.minimum;
  const out: [SamplePoint, SamplePoint][] = [];
  const lerp = (a: number, b: number) => (a === b ? 0.5 : (level - a) / (b - a));
  for (let y = 0; y < n - 1; y++)
    for (let x = 0; x < n - 1; x++) {
      const c = [h(x, y), h(x + 1, y), h(x + 1, y + 1), h(x, y + 1)];
      const edges: SamplePoint[] = [];
      const corners: [number, number][] = [
        [x, y],
        [x + 1, y],
        [x + 1, y + 1],
        [x, y + 1],
      ];
      for (let e = 0; e < 4; e++) {
        const a = c[e]!,
          b = c[(e + 1) % 4]!;
        if (a < level !== b < level) {
          const t = lerp(a, b);
          const p = corners[e]!,
            q = corners[(e + 1) % 4]!;
          edges.push([(p[0] + (q[0] - p[0]) * t) / (n - 1), (p[1] + (q[1] - p[1]) * t) / (n - 1)]);
        }
      }
      if (edges.length >= 2) out.push([edges[0]!, edges[1]!]);
      if (edges.length === 4) out.push([edges[2]!, edges[3]!]);
    }
  return out;
}
/** Real DEM heights sampled at evenly spaced points between two UV positions. */
export function elevationProfile(data: SpatialSample, a: SamplePoint, b: SamplePoint, steps = 40) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const f = i / steps;
    const u = a[0] + (b[0] - a[0]) * f,
      v = a[1] + (b[1] - a[1]) * f;
    return { f, u, v, height: heightAt(data, u, v) };
  });
}
/** D8 flow routing on the DEM grid: each cell drains to its steepest lower neighbour. */
export function flowAccumulation(data: SpatialSample) {
  const n = data.grid;
  const h = (x: number, y: number) => data.heights[y * n + x] ?? data.minimum;
  const down = new Int32Array(n * n).fill(-1);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let best = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const X = x + dx,
            Y = y + dy;
          if ((!dx && !dy) || X < 0 || Y < 0 || X >= n || Y >= n) continue;
          const drop = (h(x, y) - h(X, Y)) / Math.hypot(dx, dy);
          if (drop > best) {
            best = drop;
            down[y * n + x] = Y * n + X;
          }
        }
    }
  const order = Array.from({ length: n * n }, (_, i) => i).sort(
    (a, b) => (data.heights[b] ?? 0) - (data.heights[a] ?? 0),
  );
  const acc = new Float64Array(n * n).fill(1);
  for (const i of order) if (down[i]! >= 0) acc[down[i]!] = (acc[down[i]!] ?? 0) + (acc[i] ?? 0);
  return { down, acc };
}
