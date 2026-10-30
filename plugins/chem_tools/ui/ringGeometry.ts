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
    const dx = effRadius * 0.866;
    const dy = effRadius * 0.5;
    const sign = isChair2 ? -1 : 1;
    const chairCoords: [number, number][] = [
      rotatePoint([center[0] - dx * sign, center[1] - dy * 0.5]),
      rotatePoint([center[0] - dx * 0.4 * sign, center[1] - dy * 1.5]),
      rotatePoint([center[0] + dx * 0.6 * sign, center[1] - dy * 1.2]),
      rotatePoint([center[0] + dx * sign, center[1] + dy * 0.5]),
      rotatePoint([center[0] + dx * 0.4 * sign, center[1] + dy * 1.5]),
      rotatePoint([center[0] - dx * 0.6 * sign, center[1] + dy * 1.2]),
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

  const angleStep = (2 * Math.PI) / sides;
  const atoms: Atom[] = [];
  const atomIds: number[] = [];

  for (let i = 0; i < sides; i++) {
    const angle = i * angleStep - Math.PI / 2 + rotationAngle;
    const x = center[0] + effRadius * Math.cos(angle);
    const y = center[1] + effRadius * Math.sin(angle);
    const id = i + 1;
    atomIds.push(id);
    atoms.push({ id, element: 'C', pos: [x, y], charge: 0 });
  }

  const bonds: Bond[] = [];
  for (let i = 0; i < sides; i++) {
    const source = atomIds[i];
    const target = atomIds[(i + 1) % sides];
    let bondType: BondType = 'Single';
    if (aromatic && i % 2 === 0) {
      bondType = 'Double';
    }
    if (ringType === 'ring_cyclopentadiene' && (i === 0 || i === 2)) {
      bondType = 'Double';
    }
    bonds.push({
      id: i + 1,
      source,
      target,
      bond_type: bondType,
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
