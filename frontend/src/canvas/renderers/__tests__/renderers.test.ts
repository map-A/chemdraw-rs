import { describe, it, expect } from 'vitest';
import type { Molecule, Atom, Bond } from '../../../types/chem';
import {
  mapBondTypeToLineStyle,
  resolveDoublePosition,
  compileBondsToGenericEdges,
} from '../renderBonds';
import {
  getStandardMaxValence,
  getWarningAtomIds,
} from '../renderWarnings';

describe('renderBonds', () => {
  describe('mapBondTypeToLineStyle', () => {
    it('maps all supported bond types accurately', () => {
      expect(mapBondTypeToLineStyle('Single')).toBe('solid');
      expect(mapBondTypeToLineStyle('Double')).toBe('double');
      expect(mapBondTypeToLineStyle('Triple')).toBe('triple');
      expect(mapBondTypeToLineStyle('Quadruple')).toBe('quadruple');
      expect(mapBondTypeToLineStyle('Wedge')).toBe('wedge');
      expect(mapBondTypeToLineStyle('Hash')).toBe('hash');
      expect(mapBondTypeToLineStyle('HashedLine')).toBe('hashed_line');
      expect(mapBondTypeToLineStyle('Bold')).toBe('bold');
      expect(mapBondTypeToLineStyle('Wavy')).toBe('wavy');
      expect(mapBondTypeToLineStyle('Dative')).toBe('dative');
      expect(mapBondTypeToLineStyle('HollowWedge')).toBe('hollow_wedge');
      expect(mapBondTypeToLineStyle('Aromatic')).toBe('aromatic');
      expect(mapBondTypeToLineStyle(undefined)).toBe('solid');
    });
  });

  describe('resolveDoublePosition', () => {
    it('resolves double_position', () => {
      const bLeft: Bond = { id: 1, source: 1, target: 2, bond_type: 'Double', double_position: 'Left' };
      const bRight: Bond = { id: 2, source: 1, target: 2, bond_type: 'Double', double_position: 'Right' };
      const bCenter: Bond = { id: 3, source: 1, target: 2, bond_type: 'Double', double_position: 'Center' };
      expect(resolveDoublePosition(bLeft)).toBe('Left');
      expect(resolveDoublePosition(bRight)).toBe('Right');
      expect(resolveDoublePosition(bCenter)).toBe('Center');
    });

    it('resolves serde camelCase doublePosition and lowercase position', () => {
      const bSerde = { id: 1, source: 1, target: 2, bond_type: 'Double' as const, doublePosition: 'right' };
      const bPos: Bond = { id: 2, source: 1, target: 2, bond_type: 'Double', position: 'left' };
      const bCenter: Bond = { id: 3, source: 1, target: 2, bond_type: 'Double', position: 'center' };
      const bNone: Bond = { id: 4, source: 1, target: 2, bond_type: 'Double' };

      expect(resolveDoublePosition(bSerde)).toBe('Right');
      expect(resolveDoublePosition(bPos)).toBe('Left');
      expect(resolveDoublePosition(bCenter)).toBe('Center');
      expect(resolveDoublePosition(bNone)).toBeUndefined();
    });
  });

  describe('compileBondsToGenericEdges', () => {
    it('compiles bonds into generic edges and filters dangling atom references', () => {
      const atomMap = new Map<number, Atom>([
        [1, { id: 1, element: 'C', pos: [0, 0], charge: 0 }],
        [2, { id: 2, element: 'O', pos: [40, 0], charge: 0 }],
      ]);
      const bonds: Bond[] = [
        { id: 10, source: 1, target: 2, bond_type: 'Double', double_position: 'Right' },
        { id: 11, source: 1, target: 99, bond_type: 'Single' }, // Dangling target
      ];

      const selectedBondIds = new Set<number>([10]);
      const edges = compileBondsToGenericEdges(bonds, atomMap, selectedBondIds, 10);

      expect(edges).toHaveLength(1);
      expect(edges[0]).toEqual({
        id: 10,
        p1: [0, 0],
        p2: [40, 0],
        style: 'double',
        color: undefined,
        doublePosition: 'Right',
        isSelected: true,
        isHovered: true,
      });
    });
  });
});

describe('renderWarnings', () => {
  describe('getStandardMaxValence', () => {
    it('matches authoritative chemdraw-bridge limits', () => {
      expect(getStandardMaxValence('H')).toBe(1);
      expect(getStandardMaxValence('C')).toBe(4);
      expect(getStandardMaxValence('N')).toBe(4);
      expect(getStandardMaxValence('O', 0)).toBe(2);
      expect(getStandardMaxValence('O', 1)).toBe(3);
      expect(getStandardMaxValence('P')).toBe(5);
      expect(getStandardMaxValence('S')).toBe(6);
      expect(getStandardMaxValence('Fe')).toBe(8);
    });
  });

  describe('getWarningAtomIds', () => {
    it('flags hypervalent carbon (5-valent)', () => {
      const mol: Molecule = {
        atoms: [
          { id: 1, element: 'C', pos: [0, 0], charge: 0 },
          { id: 2, element: 'H', pos: [10, 0], charge: 0 },
          { id: 3, element: 'H', pos: [0, 10], charge: 0 },
          { id: 4, element: 'H', pos: [-10, 0], charge: 0 },
          { id: 5, element: 'H', pos: [0, -10], charge: 0 },
          { id: 6, element: 'H', pos: [10, 10], charge: 0 },
        ],
        bonds: [
          { id: 1, source: 1, target: 2, bond_type: 'Single' },
          { id: 2, source: 1, target: 3, bond_type: 'Single' },
          { id: 3, source: 1, target: 4, bond_type: 'Single' },
          { id: 4, source: 1, target: 5, bond_type: 'Single' },
          { id: 5, source: 1, target: 6, bond_type: 'Single' },
        ],
      };

      const warningIds = getWarningAtomIds(mol);
      expect(warningIds.has(1)).toBe(true);
      expect(warningIds.has(2)).toBe(false);
    });

    it('flags explicitly marked abnormal_valence atom', () => {
      const mol: Molecule = {
        atoms: [
          { id: 1, element: 'C', pos: [0, 0], charge: 0, abnormal_valence: true },
          { id: 2, element: 'H', pos: [10, 0], charge: 0 },
        ],
        bonds: [
          { id: 1, source: 1, target: 2, bond_type: 'Single' },
        ],
      };

      const warningIds = getWarningAtomIds(mol);
      expect(warningIds.has(1)).toBe(true);
      expect(warningIds.has(2)).toBe(false);
    });

    it('returns empty set for valid valence structure', () => {
      const mol: Molecule = {
        atoms: [
          { id: 1, element: 'C', pos: [0, 0], charge: 0 },
          { id: 2, element: 'O', pos: [20, 0], charge: 0 },
        ],
        bonds: [
          { id: 1, source: 1, target: 2, bond_type: 'Double' },
        ],
      };

      const warningIds = getWarningAtomIds(mol);
      expect(warningIds.size).toBe(0);
    });
  });
});
