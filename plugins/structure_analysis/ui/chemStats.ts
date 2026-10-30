import type { Molecule } from '@/types/chem';
import {
  getAtomicWeight,
  getMonoisotopicMass,
  getStandardValence,
} from '@plugins/periodic_table/ui';
import type { ChemicalPropertyReport } from './types';

export interface ChemicalCalculationResult {
  raw_formula: string;
  subscript_formula: string;
  molecular_weight: number;
  exact_mass: number;
  formatted_mw: string;
  is_selection: boolean;
  atom_count: number;
  bond_count: number;
  element_counts: [string, number][];
  bond_type_counts: [string, number][];
  elemental_analysis: [string, number][];
  valence_warnings: [number, string][];
}

/**
 * Synchronous client-side chemical calculation for formulas, molecular weights,
 * exact masses, elemental analysis percentages, and valence checking.
 */
export function computeFallbackChemStats(
  mol: Molecule,
  selectedAtoms?: number[],
  _selectedBonds?: number[]
): ChemicalCalculationResult {
  const isSelection = (selectedAtoms?.length ?? 0) > 0;
  const targetAtoms = isSelection
    ? mol.atoms.filter(a => selectedAtoms!.includes(a.id))
    : mol.atoms;
  const targetAtomIds = new Set(targetAtoms.map(a => a.id));
  const targetBonds = isSelection
    ? mol.bonds.filter(b => targetAtomIds.has(b.source) && targetAtomIds.has(b.target))
    : mol.bonds;

  if (targetAtoms.length === 0) {
    return {
      raw_formula: '—',
      subscript_formula: '—',
      molecular_weight: 0.0,
      exact_mass: 0.0,
      formatted_mw: '—',
      is_selection: isSelection,
      atom_count: 0,
      bond_count: 0,
      element_counts: [],
      bond_type_counts: [],
      elemental_analysis: [],
      valence_warnings: [],
    };
  }

  // Count valence used per atom
  const valenceMap = new Map<number, number>();
  for (const b of targetBonds) {
    const order =
      b.bond_type === 'Double'
        ? 2
        : b.bond_type === 'Triple'
        ? 3
        : b.bond_type === 'Quadruple'
        ? 4
        : 1;
    valenceMap.set(b.source, (valenceMap.get(b.source) || 0) + order);
    valenceMap.set(b.target, (valenceMap.get(b.target) || 0) + order);
  }

  const counts = new Map<string, number>();
  let totalImplicitH = 0;
  let mw = 0.0;
  let exactMass = 0.0;
  const valenceWarnings: [number, string][] = [];

  for (const a of targetAtoms) {
    counts.set(a.element, (counts.get(a.element) || 0) + 1);
    mw += getAtomicWeight(a.element);
    exactMass += getMonoisotopicMass(a.element);

    const used = valenceMap.get(a.id) || 0;
    const stdVal = getStandardValence(a.element);

    if (a.explicit_hydrogens !== undefined && a.explicit_hydrogens !== null) {
      totalImplicitH += a.explicit_hydrogens;
      if (used + a.explicit_hydrogens > stdVal + 2) {
        valenceWarnings.push([a.id, `原子 ${a.element} (${a.id}) 价键使用 (${used + a.explicit_hydrogens}) 超过标准价态 ${stdVal}`]);
      }
    } else if (a.element !== 'H') {
      const imp = Math.max(0, stdVal - used);
      totalImplicitH += imp;
      if (used > stdVal + 2) {
        valenceWarnings.push([a.id, `原子 ${a.element} (${a.id}) 价键使用 (${used}) 超过标准价态 ${stdVal}`]);
      }
    }
  }

  if (totalImplicitH > 0) {
    counts.set('H', (counts.get('H') || 0) + totalImplicitH);
    mw += totalImplicitH * getAtomicWeight('H');
    exactMass += totalImplicitH * getMonoisotopicMass('H');
  }

  // Hill notation: C first, then H, then alphabetical
  let rawFormula = '';
  if (counts.has('C')) {
    const cCount = counts.get('C')!;
    rawFormula += 'C' + (cCount > 1 ? cCount : '');
    if (counts.has('H')) {
      const hCount = counts.get('H')!;
      rawFormula += 'H' + (hCount > 1 ? hCount : '');
    }
  } else if (counts.has('H')) {
    const hCount = counts.get('H')!;
    rawFormula += 'H' + (hCount > 1 ? hCount : '');
  }

  const otherElements = Array.from(counts.keys())
    .filter(k => k !== 'C' && (k !== 'H' || !counts.has('C')))
    .sort();

  for (const sym of otherElements) {
    if (sym === 'H' && !counts.has('C')) continue;
    const cnt = counts.get(sym)!;
    rawFormula += sym + (cnt > 1 ? cnt : '');
  }

  // Subscript formula
  const subMap: Record<string, string> = {
    '0': '₀',
    '1': '₁',
    '2': '₂',
    '3': '₃',
    '4': '₄',
    '5': '₅',
    '6': '₆',
    '7': '₇',
    '8': '₈',
    '9': '₉',
  };
  const subscriptFormula = rawFormula.replace(/\d/g, d => subMap[d] || d);

  // Element counts sorted: C, H, then alphabetical
  const elementCounts: [string, number][] = Array.from(counts.entries()).sort((a, b) => {
    if (a[0] === 'C') return -1;
    if (b[0] === 'C') return 1;
    if (a[0] === 'H') return -1;
    if (b[0] === 'H') return 1;
    return a[0].localeCompare(b[0]);
  });

  // Elemental analysis percentages (%)
  const elementalAnalysis: [string, number][] = elementCounts.map(([sym, cnt]) => {
    const weight = cnt * getAtomicWeight(sym);
    const pct = mw > 0 ? (weight / mw) * 100 : 0;
    return [sym, pct];
  });

  // Bond type counts
  const bondTypeMap = new Map<string, number>();
  for (const b of targetBonds) {
    bondTypeMap.set(b.bond_type, (bondTypeMap.get(b.bond_type) || 0) + 1);
  }
  const bondTypeCounts: [string, number][] = Array.from(bondTypeMap.entries()).sort(
    (a, b) => b[1] - a[1]
  );

  return {
    raw_formula: rawFormula,
    subscript_formula: subscriptFormula,
    molecular_weight: mw,
    exact_mass: exactMass,
    formatted_mw: mw.toFixed(3) + ' g/mol',
    is_selection: isSelection,
    atom_count: targetAtoms.length,
    bond_count: targetBonds.length,
    element_counts: elementCounts,
    bond_type_counts: bondTypeCounts,
    elemental_analysis: elementalAnalysis,
    valence_warnings: valenceWarnings,
  };
}

export function buildChemicalPropertyReport(stats: ChemicalCalculationResult): ChemicalPropertyReport {
  return {
    formula: stats.raw_formula,
    molecular_weight: stats.molecular_weight,
    exact_mass: stats.exact_mass,
    elemental_analysis: stats.elemental_analysis,
    valence_warnings: stats.valence_warnings,
  };
}

export async function calculateChemStats(
  mol: Molecule,
  selectedAtoms?: number[],
  selectedBonds?: number[]
): Promise<ChemicalCalculationResult> {
  return computeFallbackChemStats(mol, selectedAtoms, selectedBonds);
}
