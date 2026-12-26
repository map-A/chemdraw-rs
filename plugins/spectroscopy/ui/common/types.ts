export interface NmrPeak {
  shift_ppm: number;
  intensity: number;
  splitting: string;
  assignment: string;
  atom_ids?: number[];
}

export interface NmrSpectrumResult {
  nucleus: string;
  frequency_mhz: number;
  peaks: NmrPeak[];
  summary: string;
}

export interface ChemicalPropertyReport {
  formula: string;
  molecular_weight: number;
  exact_mass: number;
  elemental_analysis: [string, number][];
  valence_warnings: [number, string][];
}
