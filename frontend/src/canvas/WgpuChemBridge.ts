// WGPU Chemical Hardware Accelerated Rendering Engine Bridge (via crates/chem-render)
import init, { WgpuChemCanvas } from '../wasm/chem-render/chem_render.js';
import wasmUrl from '../wasm/chem-render/chem_render_bg.wasm?url';
import type { Molecule, Atom } from '../types/chem';

let wasmInitPromise: Promise<unknown> | null = null;

export async function ensureWgpuEngineInit(): Promise<void> {
  if (!wasmInitPromise) {
    wasmInitPromise = init(wasmUrl);
  }
  await wasmInitPromise;
}

import { ELEMENT_RGBA_MAP } from '../constants/periodicTable';

const ELEMENT_COLORS: Record<string, [number, number, number, number]> = {
  ...ELEMENT_RGBA_MAP,
  H: [0.39, 0.45, 0.55, 1.0],
  C: [0.06, 0.09, 0.16, 1.0],
  N: [0.15, 0.39, 0.92, 1.0],
  O: [0.86, 0.15, 0.15, 1.0],
  F: [0.09, 0.64, 0.29, 1.0],
  P: [0.92, 0.35, 0.05, 1.0],
  S: [0.85, 0.47, 0.02, 1.0],
  Cl: [0.09, 0.64, 0.29, 1.0],
  Br: [0.60, 0.11, 0.11, 1.0],
  I: [0.58, 0.20, 0.92, 1.0],
  B: [0.86, 0.15, 0.47, 1.0],
  Si: [0.28, 0.33, 0.41, 1.0],
  Fe: [0.71, 0.33, 0.04, 1.0],
  Zn: [0.01, 0.52, 0.78, 1.0],
};

const DEFAULT_COLOR: [number, number, number, number] = [0.06, 0.09, 0.16, 1.0];

function parseHexColor(hex?: string): [number, number, number, number] | null {
  if (!hex || !hex.startsWith('#') || hex.length < 7) return null;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  if (isNaN(r) || isNaN(g) || isNaN(b)) return null;
  return [r, g, b, 1.0];
}

export function packMoleculeForGpu(
  mol: Molecule,
  selectedAtomIds: Set<number>,
  selectedBondIds: Set<number>,
  hoveredAtomId?: number | null,
  hoveredBondId?: number | null
): { atomsData: Float32Array; bondsData: Float32Array } {
  const atomCount = mol.atoms.length;
  // 8 floats per atom: [x, y, radius, flags, r, g, b, a]
  const atomsData = new Float32Array(atomCount * 8);

  const atomMap = new Map<number, Atom>();
  for (let i = 0; i < atomCount; i++) {
    const atom = mol.atoms[i];
    atomMap.set(atom.id, atom);

    const isSelected = selectedAtomIds.has(atom.id);
    const isHovered = hoveredAtomId === atom.id;
    const isHetero = atom.element !== 'C';

    let flags = 0;
    if (isSelected) flags |= 1;
    if (isHovered) flags |= 2;
    if (isHetero) flags |= 4;

    const customColor = parseHexColor(atom.color);
    const color = customColor || ELEMENT_COLORS[atom.element] || DEFAULT_COLOR;
    const baseIdx = i * 8;
    atomsData[baseIdx + 0] = atom.pos[0];
    atomsData[baseIdx + 1] = atom.pos[1];
    atomsData[baseIdx + 2] = isHetero ? 11.0 : (isSelected || isHovered ? 8.0 : 3.5);
    atomsData[baseIdx + 3] = flags;
    atomsData[baseIdx + 4] = color[0];
    atomsData[baseIdx + 5] = color[1];
    atomsData[baseIdx + 6] = color[2];
    atomsData[baseIdx + 7] = isHetero ? 0.95 : (isSelected || isHovered ? 0.9 : 0.85);
  }

  const bondCount = mol.bonds.length;
  // 12 floats per bond: [p1.x, p1.y, p2.x, p2.y, width, bond_type, flags, _pad, r, g, b, a]
  const bondsData = new Float32Array(bondCount * 12);

  for (let i = 0; i < bondCount; i++) {
    const bond = mol.bonds[i];
    const a1 = atomMap.get(bond.source);
    const a2 = atomMap.get(bond.target);
    const baseIdx = i * 12;

    if (!a1 || !a2) {
      continue;
    }

    const isSelected = selectedBondIds.has(bond.id);
    const isHovered = hoveredBondId === bond.id;

    let flags = 0;
    if (isSelected) flags |= 1;
    if (isHovered) flags |= 2;

    const typeStr = (bond.bond_type || '').toLowerCase();
    let bType = 1;
    if (typeStr.includes('double')) {
      bType = 2;
    } else if (typeStr.includes('triple')) {
      bType = 3;
    } else if (typeStr.includes('wedge')) {
      bType = 4;
    } else if (typeStr.includes('hash')) {
      bType = 5;
    } else if (typeStr.includes('aromatic')) {
      bType = 6;
    } else {
      bType = 1;
    }

    bondsData[baseIdx + 0] = a1.pos[0];
    bondsData[baseIdx + 1] = a1.pos[1];
    bondsData[baseIdx + 2] = a2.pos[0];
    bondsData[baseIdx + 3] = a2.pos[1];
    bondsData[baseIdx + 4] = isSelected ? 3.0 : 2.0; // width
    bondsData[baseIdx + 5] = bType;
    bondsData[baseIdx + 6] = flags;
    const customBondColor = parseHexColor(bond.color);
    const bColor = customBondColor || [0.06, 0.09, 0.16, 1.0];
    bondsData[baseIdx + 8] = bColor[0]; // r
    bondsData[baseIdx + 9] = bColor[1]; // g
    bondsData[baseIdx + 10] = bColor[2]; // b
    bondsData[baseIdx + 11] = bColor[3]; // a
  }

  return { atomsData, bondsData };
}

export async function createWgpuChemRenderer(
  canvas: HTMLCanvasElement
): Promise<WgpuChemCanvas | null> {
  try {
    await ensureWgpuEngineInit();
    return await WgpuChemCanvas.create(canvas);
  } catch (err) {
    console.warn('[WgpuChemRenderer] Fallback: WebGPU not available or failed to init:', err);
    return null;
  }
}
