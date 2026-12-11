export type LidarGroup = "ground" | "vegetation" | "building" | "wire" | "pole" | "other";
/** Display groups follow the DALES 2 taxonomy, not ASPRS LAS defaults. */
export const lidarClasses: { id: LidarGroup; name: string; codes: string; token: string }[] = [
  { id: "wire", name: "Powerline · conductor", codes: "DALES class 3", token: "--scene-wire" },
  { id: "pole", name: "Utility pole", codes: "DALES class 9", token: "--scene-pole" },
  { id: "ground", name: "Ground", codes: "DALES class 0", token: "--scene-ground-class" },
  { id: "building", name: "Buildings", codes: "DALES classes 12–14", token: "--scene-building-class" },
  { id: "vegetation", name: "Vegetation", codes: "DALES classes 1 & 5", token: "--scene-vegetation" },
  { id: "other", name: "Other context", codes: "Vehicles, fences & other poles", token: "--scene-other" },
];
export function groupOf(code: number): LidarGroup {
  if (code === 3) return "wire";
  if (code === 9) return "pole";
  if (code === 0) return "ground";
  if (code === 1 || code === 5) return "vegetation";
  if (code >= 12 && code <= 14) return "building";
  return "other";
}
