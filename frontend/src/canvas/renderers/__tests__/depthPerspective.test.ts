import { describe, it, expect } from 'vitest';
import {
  calculateDepthFadedColor,
  computeDepthRange,
  rotatePoint3D,
} from '../depthPerspective';
import { applyOp, invertOp, type ChemOp } from '../../../core/transaction';
import type { Molecule } from '../../../types/chem';

describe('Structure Perspective & Depth Cueing', () => {
  describe('calculateDepthFadedColor', () => {
    it('should return original color at front (maxZ)', () => {
      // Frontmost atom: z = maxZ = 100
      const color = calculateDepthFadedColor('#000000', 100, 0, 100);
      expect(color).toBe('rgb(0, 0, 0)');
    });

    it('should fade exactly 75% towards white at furthest back (minZ)', () => {
      // Furthest back atom: z = minZ = 0
      // 0 + (255 - 0) * 0.75 = 191.25 -> 191
      const color = calculateDepthFadedColor('#000000', 0, 0, 100);
      expect(color).toBe('rgb(191, 191, 191)');
    });

    it('should linearly interpolate depth fading factor', () => {
      // Midpoint: z = 50, fade factor = 0.5 * 0.75 = 0.375
      // 0 + 255 * 0.375 = 95.625 -> 96
      const color = calculateDepthFadedColor('#000000', 50, 0, 100);
      expect(color).toBe('rgb(96, 96, 96)');
    });
  });

  describe('computeDepthRange', () => {
    it('should detect hasDepth false when all pos_z are absent or zero', () => {
      const atoms = [
        { id: 1, element: 'C', pos: [0, 0] as [number, number], charge: 0, pos_z: undefined },
        { id: 2, element: 'C', pos: [10, 10] as [number, number], charge: 0, pos_z: undefined },
      ];
      const range = computeDepthRange(atoms);
      expect(range.hasDepth).toBe(false);
    });

    it('should detect hasDepth true and compute minZ/maxZ when atoms have varying z', () => {
      const atoms = [
        { id: 1, element: 'C', pos: [0, 0] as [number, number], charge: 0, pos_z: -20 },
        { id: 2, element: 'C', pos: [10, 10] as [number, number], charge: 0, pos_z: 30 },
      ];
      const range = computeDepthRange(atoms);
      expect(range.hasDepth).toBe(true);
      expect(range.minZ).toBe(-20);
      expect(range.maxZ).toBe(30);
    });
  });

  describe('rotatePoint3D', () => {
    it('should rotate around centroid correctly along pitch and yaw', () => {
      const point: [number, number, number] = [10, 0, 0];
      const centroid: [number, number, number] = [0, 0, 0];
      // 90 deg rotation around Y axis (yaw = pi / 2)
      const rotated = rotatePoint3D(point, centroid, 0, Math.PI / 2);
      expect(rotated[0]).toBeCloseTo(0, 4);
      expect(rotated[1]).toBeCloseTo(0, 4);
      expect(rotated[2]).toBeCloseTo(-10, 4);
    });
  });

  describe('Invertible Transactions', () => {
    const baseMol: Molecule = {
      atoms: [
        { id: 1, element: 'C', pos: [0, 0], charge: 0 },
        { id: 2, element: 'O', pos: [10, 0], charge: 0 },
      ],
      bonds: [
        { id: 1, source: 1, target: 2, bond_type: 'Single' },
      ],
    };

    it('should invert rotate_atoms_3d perfectly to identity state', () => {
      const op: ChemOp = {
        type: 'rotate_atoms_3d',
        deltas: [
          { id: 1, prevPos3d: [0, 0, 0], nextPos3d: [0, 0, 15] },
          { id: 2, prevPos3d: [10, 0, 0], nextPos3d: [8, 0, -15] },
        ],
      };

      const applied = applyOp(baseMol, op);
      expect(applied.atoms[0].pos_z).toBe(15);
      expect(applied.atoms[0].showPerspective).toBe(true);

      const inverted = invertOp(op);
      const restored = applyOp(applied, inverted);
      expect(restored.atoms[0].pos_z).toBe(0);
      expect(restored.atoms[1].pos_z).toBe(0);
    });

    it('should invert flatten_atoms operation', () => {
      const rotatedMol: Molecule = {
        ...baseMol,
        atoms: [
          { id: 1, element: 'C', pos: [5, 5], charge: 0, pos_z: 25 },
        ],
      };

      const flattenOp: ChemOp = {
        type: 'flatten_atoms',
        atoms: [
          { id: 1, prevPos3d: [5, 5, 25], nextPos2d: [5, 5] },
        ],
      };

      const flattened = applyOp(rotatedMol, flattenOp);
      expect(flattened.atoms[0].pos_z).toBeNull();

      const inverted = invertOp(flattenOp);
      const restored = applyOp(flattened, inverted);
      expect(restored.atoms[0].pos_z).toBe(25);
    });
  });
});
