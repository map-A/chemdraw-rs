import { primitiveRegistry } from '@/canvas/tools/primitiveRegistry';
import { generateRingTopology } from './ringGeometry';

interface RingDef {
  id: string;
  name: string;
  sides: number;
  aromatic?: boolean;
  radius: number;
}

const RINGS: RingDef[] = [
  { id: 'ring_cyclopropane', name: '环丙烷 (Cyclopropane)', sides: 3, radius: 28 },
  { id: 'ring_cyclobutane', name: '环丁烷 (Cyclobutane)', sides: 4, radius: 32 },
  { id: 'ring_cyclopentane', name: '环戊烷 (Cyclopentane)', sides: 5, radius: 38 },
  { id: 'ring_cyclohexane', name: '环己烷 (Cyclohexane)', sides: 6, radius: 42 },
  { id: 'ring_benzene', name: '苯环 (Benzene)', sides: 6, aromatic: true, radius: 42 },
  { id: 'ring_chair', name: '椅式构象1 (Chair Form 1)', sides: 6, radius: 42 },
  { id: 'ring_chair2', name: '椅式构象2 (Chair Form 2)', sides: 6, radius: 42 },
  { id: 'ring_cycloheptane', name: '环庚烷 (Cycloheptane)', sides: 7, radius: 45 },
  { id: 'ring_cyclooctane', name: '环辛烷 (Cyclooctane)', sides: 8, radius: 48 },
  { id: 'ring_cyclopentadiene', name: '环戊二烯 (Cyclopentadiene)', sides: 5, radius: 38 },
];

export function registerRingPrimitives() {
  for (const ring of RINGS) {
    primitiveRegistry.registerPrimitive({
      id: ring.id,
      name: ring.name,
      category: 'Rings',
      generate: ({ center, rotationAngle, scale }) => {
        const topo = generateRingTopology(
          center,
          ring.sides,
          Boolean(ring.aromatic),
          ring.radius,
          ring.id,
          rotationAngle,
          scale
        );
        return {
          atoms: topo.atoms,
          bonds: topo.bonds,
          shapes: [],
        };
      },
    });
  }
}

// Auto-register upon module load
registerRingPrimitives();
