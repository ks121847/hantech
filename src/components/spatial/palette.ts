import { Color } from "three";
// Called only inside client-rendered scenes; semantic OKLCH tokens are resolved by the browser.
export function sceneColor(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new Color();
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const p = ctx.getImageData(0, 0, 1, 1).data;
  return new Color(`rgb(${p[0]},${p[1]},${p[2]})`);
}
