/**
 * ChemDraw-RS 3D Depth Perception & Color Fading Utility
 * Matching ChemDraw's Page::CalculateDepthFadedColour & CDColor::Fade decompiled algorithms.
 */

export interface DepthRange {
  minZ: number;
  maxZ: number;
  hasDepth: boolean;
}

/**
 * Parses any CSS color string (#hex, rgb, named) into RGB components [0..255].
 */
export function parseColorToRgb(colorStr: string): { r: number; g: number; b: number } {
  if (!colorStr) return { r: 15, g: 23, b: 42 }; // default slate-900

  // 6-digit or 3-digit hex
  if (colorStr.startsWith('#')) {
    let hex = colorStr.slice(1);
    if (hex.length === 3) {
      hex = hex.split('').map(c => c + c).join('');
    }
    if (hex.length >= 6) {
      const num = parseInt(hex.slice(0, 6), 16);
      return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255,
      };
    }
  }

  // rgb(r, g, b)
  const rgbMatch = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (rgbMatch) {
    return {
      r: parseInt(rgbMatch[1], 10),
      g: parseInt(rgbMatch[2], 10),
      b: parseInt(rgbMatch[3], 10),
    };
  }

  return { r: 15, g: 23, b: 42 };
}

/**
 * Calculates depth-faded color blending linearly towards white (255, 255, 255).
 * Formula derived from ChemDrawBase `Page::CalculateDepthFadedColour` and `CDColor::Fade`:
 * - Maximum fade factor = 0.75 (furthest elements fade up to 75% towards white).
 * - Foreground elements (maxZ) remain at 100% full original opacity / contrast.
 */
export function calculateDepthFadedColor(
  baseColor: string,
  z: number,
  minZ: number,
  maxZ: number
): string {
  const zRange = maxZ - minZ;
  if (zRange <= 0.0001) {
    return baseColor;
  }

  const clampedZ = Math.min(Math.max(z, minZ), maxZ);
  // ChemDraw official constant: max 75% attenuation
  // Nearest object (maxZ) has 0 attenuation (100% original color).
  // Furthest object (minZ) has 0.75 attenuation towards white.
  const attenuation = ((maxZ - clampedZ) / zRange) * 0.75;

  const { r, g, b } = parseColorToRgb(baseColor);
  const fadeChannel = (c: number) => {
    const faded = c + (255 - c) * attenuation;
    return Math.min(255, Math.max(0, Math.round(faded)));
  };

  return `rgb(${fadeChannel(r)}, ${fadeChannel(g)}, ${fadeChannel(b)})`;
}

/**
 * Scans an array of atoms to compute minZ and maxZ across perspective-enabled atoms.
 */
export function computeDepthRange(
  atoms: Array<{ pos_z?: number | null; showPerspective?: boolean | null }>
): DepthRange {
  let minZ = Infinity;
  let maxZ = -Infinity;
  let hasDepth = false;

  for (const a of atoms) {
    if (a.pos_z !== undefined && a.pos_z !== null && (a.showPerspective ?? true)) {
      hasDepth = true;
      if (a.pos_z < minZ) minZ = a.pos_z;
      if (a.pos_z > maxZ) maxZ = a.pos_z;
    }
  }

  if (!hasDepth || maxZ - minZ <= 0.0001) {
    return { minZ: 0, maxZ: 0, hasDepth: false };
  }

  return { minZ, maxZ, hasDepth: true };
}

/**
 * Rotates a 3D point around centroid by Euler pitch (angleX) and yaw (angleY) in radians.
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
