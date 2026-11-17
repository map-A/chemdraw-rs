/**
 * ChemDraw-RS Molecule Domain Model & Geometry Calculations
 * Aligned with GPUI CAD document model (chem-bridge/chemdraw-gpui/src/document/model.rs).
 */

import type { Molecule } from '../types/chem';

export interface BoundingBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

export function computeMoleculeBounds(molecule: Molecule): BoundingBox | null {
  if (molecule.atoms.length === 0) return null;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const atom of molecule.atoms) {
    if (atom.pos[0] < minX) minX = atom.pos[0];
    if (atom.pos[0] > maxX) maxX = atom.pos[0];
    if (atom.pos[1] < minY) minY = atom.pos[1];
    if (atom.pos[1] > maxY) maxY = atom.pos[1];
  }

  return {
    minX,
    minY,
    maxX,
    maxY,
    width: maxX - minX,
    height: maxY - minY,
    centerX: (minX + maxX) / 2,
    centerY: (minY + maxY) / 2,
  };
}

export function countConnectedComponents(molecule: Molecule): number {
  if (molecule.atoms.length === 0) return 0;

  const adj = new Map<number, number[]>();
  for (const a of molecule.atoms) {
    adj.set(a.id, []);
  }

  for (const b of molecule.bonds) {
    adj.get(b.source)?.push(b.target);
    adj.get(b.target)?.push(b.source);
  }

  const visited = new Set<number>();
  let components = 0;

  for (const atom of molecule.atoms) {
    if (visited.has(atom.id)) continue;
    components++;
    const queue = [atom.id];
    visited.add(atom.id);

    while (queue.length > 0) {
      const curr = queue.shift();
      if (curr === undefined) break;
      for (const neighbor of adj.get(curr) || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }

  return components;
}

export function createEmptyMolecule(): Molecule {
  return {
    atoms: [],
    bonds: [],
    shapes: [],
    arrows: [],
    brackets: [],
    texts: [],
    groups: [],
  };
}

export function cloneMolecule(mol: Molecule): Molecule {
  return structuredClone(mol);
}
