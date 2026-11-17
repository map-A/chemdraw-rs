/**
 * ChemDraw-RS Viewport Hit-Testing & Entity Picking
 * Aligned with GPUI viewport picking (chem-bridge/chemdraw-gpui/src/viewport).
 */

import type { Molecule, Atom, Bond, DrawingShape, TextAnnotation } from '../types/chem';

export interface PickResult {
  hitType: 'atom' | 'bond' | 'shape' | 'text' | 'none';
  atom?: Atom;
  bond?: Bond;
  shape?: DrawingShape;
  text?: TextAnnotation;
  distance: number;
}

export function pickAtom(
  worldPos: [number, number],
  atoms: Atom[],
  tolerance = 12
): { atom: Atom; distance: number } | null {
  let closest: Atom | null = null;
  let minDist = tolerance;

  for (const atom of atoms) {
    const dx = atom.pos[0] - worldPos[0];
    const dy = atom.pos[1] - worldPos[1];
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minDist) {
      minDist = dist;
      closest = atom;
    }
  }

  return closest ? { atom: closest, distance: minDist } : null;
}

export function pointToSegmentDistance(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;

  if (lenSq === 0) {
    const dpx = px - x1;
    const dpy = py - y1;
    return Math.sqrt(dpx * dpx + dpy * dpy);
  }

  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));

  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  const dpx = px - projX;
  const dpy = py - projY;
  return Math.sqrt(dpx * dpx + dpy * dpy);
}

export function pickBond(
  worldPos: [number, number],
  molecule: Molecule,
  tolerance = 8
): { bond: Bond; distance: number } | null {
  const atomMap = new Map<number, Atom>();
  for (const a of molecule.atoms) {
    atomMap.set(a.id, a);
  }

  let closest: Bond | null = null;
  let minDist = tolerance;

  for (const bond of molecule.bonds) {
    const a1 = atomMap.get(bond.source);
    const a2 = atomMap.get(bond.target);
    if (!a1 || !a2) continue;

    const dist = pointToSegmentDistance(
      worldPos[0],
      worldPos[1],
      a1.pos[0],
      a1.pos[1],
      a2.pos[0],
      a2.pos[1]
    );

    if (dist < minDist) {
      minDist = dist;
      closest = bond;
    }
  }

  return closest ? { bond: closest, distance: minDist } : null;
}
