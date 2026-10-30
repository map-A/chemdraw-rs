import { useState, useEffect } from 'react';
import type { Molecule } from '@/types/chem';
import type { ChemicalPropertyReport } from './types';
import {
  computeFallbackChemStats,
  buildChemicalPropertyReport,
  type ChemicalCalculationResult,
} from './chemStats';
import { documentStore } from '@/store/documentStore';

export type { ChemicalCalculationResult };

export const EMPTY_CHEM_STATS: ChemicalCalculationResult = {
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

export interface StructureAnalysisState {
  chemStats: ChemicalCalculationResult;
  report: ChemicalPropertyReport | null;
  isAnalyzing: boolean;
}

class StructureAnalysisManager {
  private listeners = new Set<() => void>();
  public state: StructureAnalysisState = {
    chemStats: { ...EMPTY_CHEM_STATS },
    report: null,
    isAnalyzing: false,
  };

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('chemdraw-document-changed', ((e: CustomEvent) => {
        const doc = e.detail;
        if (doc && doc.molecule) {
          this.updateStats(
            doc.molecule,
            Array.from(doc.selectedAtomIds || []),
            Array.from(doc.selectedBondIds || [])
          );
        }
      }) as EventListener);
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  public get chemStats(): ChemicalCalculationResult {
    return this.state.chemStats;
  }

  public get report(): ChemicalPropertyReport | null {
    return this.state.report;
  }

  public get isAnalyzing(): boolean {
    return this.state.isAnalyzing;
  }

  public updateStats(
    mol: Molecule,
    selectedAtoms: number[] = [],
    selectedBonds: number[] = []
  ): void {
    const nextStats = computeFallbackChemStats(mol, selectedAtoms, selectedBonds);
    const nextReport = buildChemicalPropertyReport(nextStats);

    this.state = {
      ...this.state,
      chemStats: nextStats,
      report: nextReport,
    };
    this.notify();
  }

  public setReport(report: ChemicalPropertyReport | null): void {
    this.state = { ...this.state, report };
    this.notify();
  }

  public async refreshAnalysis(
    mol?: Molecule,
    selectedAtoms?: number[],
    selectedBonds?: number[]
  ): Promise<void> {
    try {
      this.state.isAnalyzing = true;
      this.notify();
      const targetMol = mol || documentStore.molecule;
      const targetAtoms = selectedAtoms ?? Array.from(documentStore.selectedAtomIds);
      const targetBonds = selectedBonds ?? Array.from(documentStore.selectedBondIds);
      this.updateStats(targetMol, targetAtoms, targetBonds);
    } catch (e) {
      console.error('StructureAnalysis refreshAnalysis failed:', e);
    } finally {
      this.state.isAnalyzing = false;
      this.notify();
    }
  }
}

export const structureAnalysisStore = new StructureAnalysisManager();

export function useStructureAnalysisStore(): StructureAnalysisState {
  const [, setRev] = useState(0);

  useEffect(() => {
    return structureAnalysisStore.subscribe(() => {
      setRev(r => r + 1);
    });
  }, []);

  return structureAnalysisStore.state;
}
