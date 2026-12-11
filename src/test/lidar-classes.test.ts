import { describe, expect, it } from "vitest";
import { groupOf } from "../lib/lidar-classes";
describe("DALES 2 classification grouping", () => {
  it("keeps conductors and utility poles distinct", () => {
    expect(groupOf(3)).toBe("wire");
    expect(groupOf(9)).toBe("pole");
  });
  it("uses the source taxonomy instead of assuming ASPRS codes", () => {
    expect(groupOf(0)).toBe("ground");
    expect(groupOf(1)).toBe("vegetation");
    expect(groupOf(5)).toBe("vegetation");
    expect(groupOf(12)).toBe("building");
    expect(groupOf(14)).toBe("building");
    expect(groupOf(2)).toBe("other");
  });
});
