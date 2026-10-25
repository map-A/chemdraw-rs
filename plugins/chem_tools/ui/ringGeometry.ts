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
  ringType?: string
): RingTopology {
  if (ringType === 'ring_chair' || ringType === 'ring_chair2') {
    const isChair2 = ringType === 'ring_chair2';
    const dx = radius * 0.866;
    const dy = radius * 0.5;
    const sign = isChair2 ? -1 : 1;
    const chairCoords: [number, number][] = [
      [center[0] - dx * sign, center[1] - dy * 0.5],
      [center[0] - dx * 0.4 * sign, center[1] - dy * 1.5],
      [center[0] + dx * 0.6 * sign, center[1] - dy * 1.2],
      [center[0] + dx * sign, center[1] + dy * 0.5],
      [center[0] + dx * 0.4 * sign, center[1] + dy * 1.5],
      [center[0] - dx * 0.6 * sign, center[1] + dy * 1.2],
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
    const angle = i * angleStep - Math.PI / 2;
    const x = center[0] + radius * Math.cos(angle);
    const y = center[1] + radius * Math.sin(angle);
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
  ringType?: string
): Promise<void> {
  const { atoms, bonds } = generateRingTopology(center, sides, aromatic, radius, ringType);
  documentStore.stampMolecule({ atoms, bonds }, [0, 0]);
}

/**
 * Stamps a chemical functional group into the active document.
 */
export async function stampGroup(group: string, center?: [number, number]): Promise<void> {
  const { atoms, bonds } = generateGroupTopology(group, center);
  documentStore.stampMolecule({ atoms, bonds }, [0, 0]);
}
