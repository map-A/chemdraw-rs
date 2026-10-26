// ============================================================================
// ChemDraw-RS CAD Engine & Visual Styling Constants
// 纯 CAD 几何、绘图参数与视觉着色配置（100% 解耦化学业务知识库）
// ============================================================================

export const CAD_CONFIG = {
  defaultBondLength: 40.0,
  defaultBondSpacing: 5.0,
  doubleBondGap: 4.0,
  tripleBondGap: 3.5,
  atomHitRadius: 16.0,
  bondHitDistance: 12.0,
  gridSize: 20.0,
  snapDistance: 10.0,
  defaultZoom: 1.0,
  minZoom: 0.1,
  maxZoom: 8.0,
  defaultFontFamily: 'Arial, sans-serif',
  defaultFontSize: 13,
} as const;

/**
 * Standard IUPAC/CPK Visual Color Palette for 2D & WebGPU Canvas Rendering
 */
export const ELEMENT_CPK_HEX: Record<string, string> = {
  H: '#71717a',
  C: '#0f172a',
  N: '#2563eb',
  O: '#dc2626',
  F: '#16a34a',
  Cl: '#16a34a',
  Br: '#991b1b',
  I: '#7c3aed',
  P: '#ea580c',
  S: '#ca8a04',
  B: '#f59e0b',
  Si: '#d97706',
  Li: '#9333ea',
  Na: '#9333ea',
  K: '#8b5cf6',
  Mg: '#059669',
  Ca: '#059669',
  Fe: '#ea580c',
  Cu: '#c2410c',
  Zn: '#64748b',
  He: '#06b6d4',
  Ne: '#06b6d4',
  Ar: '#06b6d4',
  Kr: '#06b6d4',
  Xe: '#06b6d4',
};

/**
 * Precomputed RGBA vectors [r, g, b, a] in 0.0 ~ 1.0 range for WebGPU vertex shaders
 */
function hexToRgbaVec(hex: string): [number, number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  return [r, g, b, 1.0];
}

export const ELEMENT_RGBA_MAP: Record<string, [number, number, number, number]> = Object.fromEntries(
  Object.entries(ELEMENT_CPK_HEX).map(([sym, hex]) => [sym, hexToRgbaVec(hex)])
);

/**
 * Set of all valid 118 IUPAC chemical element symbols for fast lexical validation
 */
export const VALID_ELEMENT_SYMBOLS = new Set([
  'H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar',
  'K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br',
  'Kr','Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te',
  'I','Xe','Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm',
  'Yb','Lu','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn',
  'Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr',
  'Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv','Ts','Og',
]);

const SYMBOL_CASE_MAP = new Map<string, string>(
  Array.from(VALID_ELEMENT_SYMBOLS).map(s => [s.toLowerCase(), s])
);

/**
 * Normalize an input string into a standard IUPAC element symbol (e.g. "cl" -> "Cl")
 */
export function normalizeElementSymbol(input: string): string | null {
  const trimmed = input.trim().toLowerCase();
  return SYMBOL_CASE_MAP.get(trimmed) || null;
}

/**
 * Get canvas CPK hex color for a given element symbol
 */
export function getElementColor(symbol: string): string {
  const norm = normalizeElementSymbol(symbol) || symbol;
  return ELEMENT_CPK_HEX[norm] || '#0f172a';
}

/**
 * Lightweight symbol & color metadata for canvas inline editing and ghost tools
 */
export function getElement(key: string | number): { symbol: string; cpkHex: string } | undefined {
  if (typeof key === 'number') {
    // Basic atomic number mapping for common elements
    const common = ['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl'];
    const sym = common[key - 1];
    if (sym) {
      return { symbol: sym, cpkHex: getElementColor(sym) };
    }
    return undefined;
  }
  const norm = normalizeElementSymbol(key);
  if (!norm) return undefined;
  return {
    symbol: norm,
    cpkHex: getElementColor(norm),
  };
}
