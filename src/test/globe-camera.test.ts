import { describe, expect, it } from "vitest";
import { globeFitDistance } from "../lib/globe-camera";

describe("Globe camera framing", () => {
  it("keeps the complete globe inside a wide viewport", () => {
    const radius = 2.05;
    const distance = globeFitDistance(40, 1.6, radius);
    const angularDiameter = 2 * Math.asin(radius / distance);
    expect(angularDiameter).toBeLessThan((40 * Math.PI) / 180);
  });

  it("moves the camera farther away when the viewport becomes narrower", () => {
    const wide = globeFitDistance(40, 1.6, 2.05);
    const narrow = globeFitDistance(40, 0.7, 2.05);
    expect(narrow).toBeGreaterThan(wide);
  });
});
