import type { Atom, Bond } from '../types/chem';

export interface BBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

/**
 * 2D Spatial Hash Grid & Bounding Volume Index for CAD-scale picking.
 * Provides O(1) ~ O(log N) fast proximity queries for 50,000+ atom lattices.
 */
export class ChemSpatialIndex {
  private cellSize: number;
  private atomGrid = new Map<string, number[]>();
  private bondGrid = new Map<string, number[]>();
  private atomMap = new Map<number, Atom>();
  private bondMap = new Map<number, Bond>();

  constructor(cellSize = 64) {
    this.cellSize = cellSize;
  }

  private hashCell(x: number, y: number): string {
    const cx = Math.floor(x / this.cellSize);
    const cy = Math.floor(y / this.cellSize);
    return `${cx}:${cy}`;
  }

  public rebuild(atoms: Atom[], bonds: Bond[]): void {
    this.atomGrid.clear();
    this.bondGrid.clear();
    this.atomMap.clear();
    this.bondMap.clear();

    for (const a of atoms) {
      this.atomMap.set(a.id, a);
      const key = this.hashCell(a.pos[0], a.pos[1]);
      let bucket = this.atomGrid.get(key);
      if (!bucket) {
        bucket = [];
        this.atomGrid.set(key, bucket);
      }
      bucket.push(a.id);
    }

    for (const b of bonds) {
      this.bondMap.set(b.id, b);
      const a1 = this.atomMap.get(b.source);
      const a2 = this.atomMap.get(b.target);
      if (!a1 || !a2) continue;

      // Rasterize bond segment into spatial grid cells
      const minX = Math.min(a1.pos[0], a2.pos[0]);
      const maxX = Math.max(a1.pos[0], a2.pos[0]);
      const minY = Math.min(a1.pos[1], a2.pos[1]);
      const maxY = Math.max(a1.pos[1], a2.pos[1]);

      const startCX = Math.floor(minX / this.cellSize);
      const endCX = Math.floor(maxX / this.cellSize);
      const startCY = Math.floor(minY / this.cellSize);
      const endCY = Math.floor(maxY / this.cellSize);

      for (let cx = startCX; cx <= endCX; cx++) {
        for (let cy = startCY; cy <= endCY; cy++) {
          const key = `${cx}:${cy}`;
          let bucket = this.bondGrid.get(key);
          if (!bucket) {
            bucket = [];
            this.bondGrid.set(key, bucket);
          }
          bucket.push(b.id);
        }
      }
    }
  }

  public findAtomNear(x: number, y: number, radius = 16): Atom | null {
    const r2 = radius * radius;
    const startCX = Math.floor((x - radius) / this.cellSize);
    const endCX = Math.floor((x + radius) / this.cellSize);
    const startCY = Math.floor((y - radius) / this.cellSize);
    const endCY = Math.floor((y + radius) / this.cellSize);

    let closest: Atom | null = null;
    let closestDistSq = r2;

    for (let cx = startCX; cx <= endCX; cx++) {
      for (let cy = startCY; cy <= endCY; cy++) {
        const bucket = this.atomGrid.get(`${cx}:${cy}`);
        if (!bucket) continue;
        for (const atomId of bucket) {
          const a = this.atomMap.get(atomId);
          if (!a) continue;
          const dx = a.pos[0] - x;
          const dy = a.pos[1] - y;
          const distSq = dx * dx + dy * dy;
          if (distSq <= closestDistSq) {
            closestDistSq = distSq;
            closest = a;
          }
        }
      }
    }

    return closest;
  }

  public findBondNear(x: number, y: number, maxDist = 12): Bond | null {
    const maxDistSq = maxDist * maxDist;
    const startCX = Math.floor((x - maxDist) / this.cellSize);
    const endCX = Math.floor((x + maxDist) / this.cellSize);
    const startCY = Math.floor((y - maxDist) / this.cellSize);
    const endCY = Math.floor((y + maxDist) / this.cellSize);

    let closest: Bond | null = null;
    let closestDistSq = maxDistSq;

    const checkedBonds = new Set<number>();

    for (let cx = startCX; cx <= endCX; cx++) {
      for (let cy = startCY; cy <= endCY; cy++) {
        const bucket = this.bondGrid.get(`${cx}:${cy}`);
        if (!bucket) continue;
        for (const bondId of bucket) {
          if (checkedBonds.has(bondId)) continue;
          checkedBonds.add(bondId);

          const b = this.bondMap.get(bondId);
          if (!b) continue;
          const a1 = this.atomMap.get(b.source);
          const a2 = this.atomMap.get(b.target);
          if (!a1 || !a2) continue;

          const distSq = pointToSegmentDistanceSq(x, y, a1.pos[0], a1.pos[1], a2.pos[0], a2.pos[1]);
          if (distSq <= closestDistSq) {
            closestDistSq = distSq;
            closest = b;
          }
        }
      }
    }

    return closest;
  }
}

function pointToSegmentDistanceSq(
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
    return dpx * dpx + dpy * dpy;
  }
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  const diffX = px - projX;
  const diffY = py - projY;
  return diffX * diffX + diffY * diffY;
}
