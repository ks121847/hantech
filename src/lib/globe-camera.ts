/** Distance at which a sphere remains fully inside the narrower camera axis. */
export function globeFitDistance(
  verticalFovDegrees: number,
  aspect: number,
  radius: number,
  margin = 1.14,
) {
  const vertical = (verticalFovDegrees * Math.PI) / 180;
  const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * Math.max(0.01, aspect));
  return (radius / Math.sin(Math.min(vertical, horizontal) / 2)) * margin;
}
