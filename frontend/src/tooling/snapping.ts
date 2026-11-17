/**
 * ChemDraw-RS Geometric Snapping Engine
 * Aligned with GPUI tooling snapping (chem-bridge/chemdraw-gpui/src/tooling).
 */

export interface SnapResult {
  pos: [number, number];
  snappedAngle?: number;
  snappedDistance?: boolean;
}

/**
 * Snap angle to nearest interval (default: 15 degrees = PI / 12).
 */
export function snapAngle(angleRad: number, intervalDeg = 15): number {
  const intervalRad = (intervalDeg * Math.PI) / 180;
  return Math.round(angleRad / intervalRad) * intervalRad;
}

/**
 * Snaps a target position relative to an origin by fixed angle increments.
 */
export function snapPolarPosition(
  origin: [number, number],
  target: [number, number],
  fixedLength?: number,
  intervalDeg = 15
): SnapResult {
  const dx = target[0] - origin[0];
  const dy = target[1] - origin[1];
  const rawDist = Math.sqrt(dx * dx + dy * dy);

  if (rawDist < 1e-4) {
    return { pos: target };
  }

  const rawAngle = Math.atan2(dy, dx);
  const snapped = snapAngle(rawAngle, intervalDeg);
  const distance = fixedLength !== undefined ? fixedLength : rawDist;

  const snappedX = origin[0] + distance * Math.cos(snapped);
  const snappedY = origin[1] + distance * Math.sin(snapped);

  return {
    pos: [snappedX, snappedY],
    snappedAngle: snapped,
    snappedDistance: fixedLength !== undefined,
  };
}
