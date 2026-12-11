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
