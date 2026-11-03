import type { Atom, Bond, BondType, ElementSymbol } from '@/types/chem';
import { documentStore } from '@/store/documentStore';

export interface RingTopology {
  atoms: Atom[];
  bonds: Bond[];
}

/**
 * Calculates coordinates and topology for regular polygons, aromatic rings,
 * and conformational chair forms.
 */
export function generateRingTopology(
  center: [number, number],
  sides: number,
  aromatic = false,
  radius = 40.0,
  ringType?: string,
  rotationAngle = 0,
  scale = 1.0
): RingTopology {
  const effRadius = radius * Math.max(scale, 0.05);

  const rotatePoint = (pt: [number, number]): [number, number] => {
    if (rotationAngle === 0) return pt;
    const cos = Math.cos(rotationAngle);
    const sin = Math.sin(rotationAngle);
    const dx = pt[0] - center[0];
    const dy = pt[1] - center[1];
    return [
      center[0] + dx * cos - dy * sin,
      center[1] + dx * sin + dy * cos,
    ];
  };

  if (ringType === 'ring_chair' || ringType === 'ring_chair2') {
    const isChair2 = ringType === 'ring_chair2';
    const bondLen = effRadius;
    const sign = isChair2 ? -1 : 1;
    const dx1 = bondLen * 0.615 * sign;
    const dy1 = bondLen * 0.405;
    const dx2 = bondLen * 1.033 * sign;
    const dy2 = bondLen * 0.516;
    const dx3 = bondLen * 0.084 * sign;
    const dy3 = bondLen * 0.237;

    const chairCoords: [number, number][] = [
      rotatePoint([center[0] - dx1, center[1] - dy1]),
      rotatePoint([center[0] - dx2, center[1] + dy2]),
      rotatePoint([center[0] - dx3, center[1] + dy3]),
      rotatePoint([center[0] + dx1, center[1] + dy1]),
      rotatePoint([center[0] + dx2, center[1] - dy2]),
      rotatePoint([center[0] + dx3, center[1] - dy3]),
    ];

    const atoms: Atom[] = chairCoords.map((pos, idx) => ({
      id: idx + 1,
      element: 'C' as ElementSymbol,
      pos,
      charge: 0,
    }));

    const bonds: Bond[] = [0, 1, 2, 3, 4, 5].map(idx => ({
      id: idx + 1,
      source: atoms[idx].id,
      target: atoms[(idx + 1) % 6].id,
      bond_type: 'Single' as BondType,
    }));

    return { atoms, bonds };
  }

  // ChemDraw canonical initial orientations:
  // - 6-ring (Benzene & Cyclohexane): vertical sides, apices North & South (-PI/2)
  // - 5-ring Cyclopentane: vertical left edge, apex East (0)
  // - 5-ring Cyclopentadiene: horizontal bottom edge, apex North (-PI/2)
  // - 4-ring Cyclobutane: horizontal & vertical edges ((-3*PI)/4)
  // - 3-ring Cyclopropane: vertical left edge, apex East (0)
  // - 7-ring: apex North (-PI/2)
  // - 8-ring: horizontal top/bottom, vertical left/right (PI/8)
  let baseAngle = -Math.PI / 2;
  if (ringType === 'ring_cyclopropane' || ringType === 'ring_cyclopentane') {
    baseAngle = 0;
  } else if (sides === 4 || ringType === 'ring_cyclobutane') {
    baseAngle = (-3 * Math.PI) / 4;
  } else if (sides === 6 || ringType === 'ring_cyclohexane' || ringType === 'ring_benzene') {
    baseAngle = -Math.PI / 2;
  } else if (sides === 8 || ringType === 'ring_cyclooctane') {
    baseAngle = Math.PI / 8;
  } else if (ringType === 'ring_cyclopentadiene') {
    baseAngle = -Math.PI / 2;
  }

  const angleStep = (2 * Math.PI) / sides;
  const atoms: Atom[] = [];
  const atomIds: number[] = [];

  for (let i = 0; i < sides; i++) {
    const angle = baseAngle + i * angleStep + rotationAngle;
    const x = center[0] + effRadius * Math.cos(angle);
    const y = center[1] + effRadius * Math.sin(angle);
    const id = i + 1;
    atomIds.push(id);
    atoms.push({ id, element: 'C' as ElementSymbol, pos: [x, y], charge: 0 });
  }

  const bonds: Bond[] = [];
  for (let i = 0; i < sides; i++) {
    const source = atomIds[i];
    const target = atomIds[(i + 1) % sides];
    let bondType: BondType = 'Single';
    let doublePosition: string | undefined = undefined;

    if (aromatic && i % 2 === 0) {
      bondType = 'Double';
      doublePosition = 'Left'; // inner offset towards center when rotating clockwise from -PI/2
    }
    if (ringType === 'ring_cyclopentadiene' && (i === 1 || i === 3)) {
      bondType = 'Double';
      doublePosition = 'Left'; // inner offset
    }
    bonds.push({
      id: i + 1,
      source,
      target,
      bond_type: bondType,
      double_position: doublePosition,
    });
  }

  return { atoms, bonds };
}

/**
 * Calculates topology for common chemical functional groups / fragments.
 */
export function generateGroupTopology(
  group: string,
  center: [number, number] = [300, 300]
): RingTopology {
  const isAromatic = group.includes('benzene') || group.includes('phenyl');
  return generateRingTopology(center, 6, isAromatic);
}

/**
 * Adds a chemical ring into the active document.
 */
export async function addRing(
  center: [number, number],
  sides: number,
  aromatic = false,
  radius = 40.0,
  ringType?: string,
  rotationAngle = 0
): Promise<void> {
  const { atoms, bonds } = generateRingTopology(center, sides, aromatic, radius, ringType, rotationAngle);
  documentStore.stampMolecule({ atoms, bonds }, [0, 0]);
}

/**
 * Stamps a chemical functional group into the active document.
 */
export async function stampGroup(group: string, center?: [number, number]): Promise<void> {
  const { atoms, bonds } = generateGroupTopology(group, center);
  documentStore.stampMolecule({ atoms, bonds }, [0, 0]);
}
