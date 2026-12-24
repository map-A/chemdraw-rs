export interface ChemicalPropertyReport {
  formula: string;
  molecular_weight: number;
  exact_mass: number;
  elemental_analysis: [string, number][];
  valence_warnings: [number, string][];
}
