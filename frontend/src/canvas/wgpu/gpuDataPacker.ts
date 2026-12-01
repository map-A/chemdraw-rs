import type { Molecule, Atom } from '../../types/chem';
import { ELEMENT_RGBA_MAP } from '@/constants';
import { sharedGpuBufferPool, GpuBufferPool } from './gpuBufferPool';

export type RgbaTuple = [number, number, number, number];

export interface GpuNodePrimitive {
  pos: [number, number];
  radius: number;
  flags: number; // bit 0: selected, bit 1: hovered, bit 2: custom/highlight
  color: RgbaTuple;
}

export interface GpuEdgePrimitive {
  p1: [number, number];
  p2: [number, number];
  width: number;
  edgeType: number; // 1: single/solid, 2: double, 3: triple, 4: wedge/arrow, 5: hash/dashed, 6: aromatic
  flags: number;
  color: RgbaTuple;
}

export interface PackedGpuGeometry {
  atomsData: Float32Array;
  bondsData: Float32Array;
}

const DEFAULT_COLOR: RgbaTuple = [0.06, 0.09, 0.16, 1.0];

export function parseHexColor(color?: string | [number, number, number]): RgbaTuple | null {
  if (!color) return null;
  if (Array.isArray(color) && color.length >= 3) {
    return [color[0], color[1], color[2], 1.0];
  }
  if (typeof color === 'string' && color.startsWith('#') && color.length >= 7) {
    const r = parseInt(color.slice(1, 3), 16) / 255;
    const g = parseInt(color.slice(3, 5), 16) / 255;
    const b = parseInt(color.slice(5, 7), 16) / 255;
    if (isNaN(r) || isNaN(g) || isNaN(b)) return null;
    return [r, g, b, 1.0];
  }
  return null;
}

/**
 * Pure Generic CAD 2D Graph GPU Packer.
 * Completely agnostic of chemistry or domain logic.
 * Takes arbitrary 2D nodes and stroked edges and writes directly into reusable GPU instance buffers.
 */
export function packGenericGraphForGpu(
  nodes: GpuNodePrimitive[],
  edges: GpuEdgePrimitive[],
  bufferPool: GpuBufferPool = sharedGpuBufferPool
): PackedGpuGeometry {
  const nodeCount = nodes.length;
  const atomsData = bufferPool.acquireAtomBuffer(nodeCount);

  for (let i = 0; i < nodeCount; i++) {
    const node = nodes[i];
    const baseIdx = i * GpuBufferPool.ATOM_STRIDE;
    atomsData[baseIdx + 0] = node.pos[0];
    atomsData[baseIdx + 1] = node.pos[1];
    atomsData[baseIdx + 2] = node.radius;
    atomsData[baseIdx + 3] = node.flags;
    atomsData[baseIdx + 4] = node.color[0];
    atomsData[baseIdx + 5] = node.color[1];
    atomsData[baseIdx + 6] = node.color[2];
    atomsData[baseIdx + 7] = node.color[3];
  }

  const edgeCount = edges.length;
  const bondsData = bufferPool.acquireBondBuffer(edgeCount);

  for (let i = 0; i < edgeCount; i++) {
    const edge = edges[i];
    const baseIdx = i * GpuBufferPool.BOND_STRIDE;
    bondsData[baseIdx + 0] = edge.p1[0];
    bondsData[baseIdx + 1] = edge.p1[1];
    bondsData[baseIdx + 2] = edge.p2[0];
    bondsData[baseIdx + 3] = edge.p2[1];
    bondsData[baseIdx + 4] = edge.width;
    bondsData[baseIdx + 5] = edge.edgeType;
    bondsData[baseIdx + 6] = edge.flags;
    bondsData[baseIdx + 7] = 0.0;
    bondsData[baseIdx + 8] = edge.color[0];
    bondsData[baseIdx + 9] = edge.color[1];
    bondsData[baseIdx + 10] = edge.color[2];
    bondsData[baseIdx + 11] = edge.color[3];
  }

  return { atomsData, bondsData };
}

// ---------------------------------------------------------------------------
// Domain Scene Compiler: Molecule -> Generic GPU Graph Primitives
// ---------------------------------------------------------------------------

const DEFAULT_ELEMENT_COLORS: Record<string, RgbaTuple> = {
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

export function parseBondTypeToGpuCode(bondType?: string): number {
  const typeStr = (bondType || '').toLowerCase();
  if (typeStr.includes('double')) return 2;
  if (typeStr.includes('triple')) return 3;
  if (typeStr.includes('wedge')) return 4;
  if (typeStr.includes('hash')) return 5;
  if (typeStr.includes('aromatic')) return 6;
  return 1;
}

export function compileMoleculeToGpuGeometry(
  mol: Molecule,
  selectedAtomIds: Set<number>,
  selectedBondIds: Set<number>,
  hoveredAtomId?: number | null,
  hoveredBondId?: number | null,
  bufferPool: GpuBufferPool = sharedGpuBufferPool
): PackedGpuGeometry {
  const atomCount = mol.atoms.length;
  const atomMap = new Map<number, Atom>();
  const nodes: GpuNodePrimitive[] = new Array(atomCount);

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
    const color = customColor || DEFAULT_ELEMENT_COLORS[atom.element] || DEFAULT_COLOR;
    // Skeletal carbon vertices have no circular disc in ChemDraw (unless selected or hovered)
    const radius = isHetero ? 11.0 : (isSelected || isHovered ? 8.0 : 0.0);
    const alpha = isHetero ? 0.95 : (isSelected || isHovered ? 0.9 : 0.0);

    nodes[i] = {
      pos: atom.pos,
      radius,
      flags,
      color: [color[0], color[1], color[2], alpha],
    };
  }

  const bondCount = mol.bonds.length;
  const edges: GpuEdgePrimitive[] = [];

  for (let i = 0; i < bondCount; i++) {
    const bond = mol.bonds[i];
    const a1 = atomMap.get(bond.source);
    const a2 = atomMap.get(bond.target);
    if (!a1 || !a2) continue;

    const isSelected = selectedBondIds.has(bond.id);
    const isHovered = hoveredBondId === bond.id;

    let flags = 0;
    if (isSelected) flags |= 1;
    if (isHovered) flags |= 2;

    const customBondColor = parseHexColor(bond.color);
    const bColor = customBondColor || DEFAULT_COLOR;

    edges.push({
      p1: a1.pos,
      p2: a2.pos,
      width: isSelected ? 3.0 : 2.0,
      edgeType: parseBondTypeToGpuCode(bond.bond_type),
      flags,
      color: bColor,
    });
  }

  return packGenericGraphForGpu(nodes, edges, bufferPool);
}

// Re-export alias for seamless compatibility
export const packMoleculeForGpu = compileMoleculeToGpuGeometry;
