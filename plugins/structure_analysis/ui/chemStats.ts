import type { Molecule } from '@/types/chem';
import { docCalculateChemStats } from '@/api/modules/domainCalculations';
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

export const EMPTY_CHEM_STATS_RESULT: ChemicalCalculationResult = {
  raw_formula: '—',
  subscript_formula: '—',
  molecular_weight: 0.0,
  exact_mass: 0.0,
  formatted_mw: '—',
  is_selection: false,
  atom_count: 0,
  bond_count: 0,
  element_counts: [],
  bond_type_counts: [],
  elemental_analysis: [],
  valence_warnings: [],
};

export function buildChemicalPropertyReport(stats: ChemicalCalculationResult): ChemicalPropertyReport {
  return {
    formula: stats.raw_formula,
    molecular_weight: stats.molecular_weight,
    exact_mass: stats.exact_mass,
    elemental_analysis: stats.elemental_analysis,
    valence_warnings: stats.valence_warnings,
  };
}

/**
 * Authoritative chemical stats calculation delegated to Rust `doc_calculate_chem_stats`.
 */
export async function calculateChemStats(
  docId: string,
  _mol?: Molecule,
  selectedAtoms?: number[],
  selectedBonds?: number[]
): Promise<ChemicalCalculationResult> {
  const res = await docCalculateChemStats(docId, selectedAtoms, selectedBonds);
  return res || { ...EMPTY_CHEM_STATS_RESULT, is_selection: Boolean(selectedAtoms?.length) };
}
