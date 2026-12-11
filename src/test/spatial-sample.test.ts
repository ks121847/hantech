import { describe, it, expect } from "vitest";
import { heightAt, toScene, clampComparison, type SpatialSample } from "../lib/spatial-sample";
const sample: SpatialSample = {
  grid: 2,
  heights: [100, 200, 300, 400],
  minimum: 100,
  maximum: 400,
  bounds: [0, 0, 1, 1],
  name: "Test terrain",
  verticalScale: 1.8,
  features: { buildings: [], roads: [], water: [], rail: [] },
};
describe("Public terrain geometry", () => {
  it("interpolates actual source elevations rather than generating arbitrary terrain", () => {
    expect(heightAt(sample, 0.5, 0.5)).toBe(250);
    expect(heightAt(sample, 0, 0)).toBe(100);
    expect(heightAt(sample, 1, 1)).toBe(400);
  });
  it("applies the disclosed vertical exaggeration while aligning map coordinates", () => {
    expect(toScene(sample, [0, 0])).toEqual([-50, 0, -50]);
    expect(toScene(sample, [1, 1])[1]).toBeCloseTo((300 / 17) * 1.8);
  });
  it("keeps comparison controls within the image bounds", () => {
    expect(clampComparison(-20)).toBe(0);
    expect(clampComparison(120)).toBe(100);
    expect(clampComparison(51)).toBe(51);
  });
});
import { contourSegments, elevationProfile } from "../lib/spatial-sample";
describe("Derived terrain products", () => {
  it("places a contour exactly where the source elevation crosses the level", () => {
    const segs = contourSegments(sample, 150);
    expect(segs).toHaveLength(1);
    const xs = segs[0]!.flat();
    expect(xs).toContain(0.5); // 150 is halfway between 100 and 200 along the top edge
  });
  it("draws no contour outside the measured elevation range", () => {
    expect(contourSegments(sample, 50)).toHaveLength(0);
  });
  it("samples the profile from the real DEM at both ends", () => {
    const p = elevationProfile(sample, [0, 0], [1, 1], 4);
    expect(p[0]!.height).toBe(100);
    expect(p[4]!.height).toBe(400);
  });
});
import { flowAccumulation } from "../lib/spatial-sample";
describe("Watershed flow routing", () => {
  it("drains every cell of a tilted surface to the lowest corner", () => {
    const tilt: SpatialSample = { ...sample, grid: 3, heights: [9, 8, 7, 6, 5, 4, 3, 2, 1] };
    const { acc, down } = flowAccumulation(tilt);
    expect(down[8]).toBe(-1); // lowest cell has nowhere to drain
    expect(acc[8]).toBe(9); // all nine cells reach it
  });
});
