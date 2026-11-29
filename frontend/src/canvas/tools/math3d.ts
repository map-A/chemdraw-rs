/**
 * Interactive 3D Math Helper for Canvas Rotation Tool
 */

export function rotatePoint3D(
  point: [number, number, number],
  center: [number, number, number],
  angleX: number,
  angleY: number
): [number, number, number] {
  let x = point[0] - center[0];
  let y = point[1] - center[1];
  let z = point[2] - center[2];

  // Rotate around Y axis (Yaw - horizontal mouse motion)
  const cosY = Math.cos(angleY);
  const sinY = Math.sin(angleY);
  const xNew = x * cosY + z * sinY;
  const zTemp = -x * sinY + z * cosY;
  x = xNew;
  z = zTemp;

  // Rotate around X axis (Pitch - vertical mouse motion)
  const cosX = Math.cos(angleX);
  const sinX = Math.sin(angleX);
  const yNew = y * cosX - z * sinX;
  const zNew = y * sinX + z * cosX;
  y = yNew;
  z = zNew;

  return [x + center[0], y + center[1], z + center[2]];
}
