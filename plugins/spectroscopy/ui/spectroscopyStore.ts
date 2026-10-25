import { useState, useEffect } from 'react';
import type { Molecule, ChemicalPropertyReport, NmrSpectrumResult } from '@/types/chem';
import {
  computeFallbackChemStats,
  type ChemicalCalculationResult,
} from './chemStats';
import { documentStore } from '@/store/documentStore';

export type { ChemicalCalculationResult };

export const EMPTY_CHEM_STATS: ChemicalCalculationResult = {
  raw_formula: '—',
  subscript_formula: '—',
  molecular_weight: 0.0,
  formatted_mw: '—',
  is_selection: false,
  atom_count: 0,
  bond_count: 0,
  element_counts: [],
  bond_type_counts: [],
};

export interface SpectroscopyState {
  chemStats: ChemicalCalculationResult;
  report: ChemicalPropertyReport | null;
  nmr1H: NmrSpectrumResult | null;
  nmr13C: NmrSpectrumResult | null;
  isAnalyzing: boolean;
}

class SpectroscopyManager {
  private listeners = new Set<() => void>();
  public state: SpectroscopyState = {
    chemStats: { ...EMPTY_CHEM_STATS },
    report: null,
    nmr1H: null,
    nmr13C: null,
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

  public get nmr1H(): NmrSpectrumResult | null {
    return this.state.nmr1H;
  }

  public get nmr13C(): NmrSpectrumResult | null {
    return this.state.nmr13C;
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
    this.state = {
      ...this.state,
      chemStats: nextStats,
    };
    this.notify();
  }

  public setReport(report: ChemicalPropertyReport | null): void {
    this.state = { ...this.state, report };
    this.notify();
  }

  public setNmr(type: '1H' | '13C', result: NmrSpectrumResult | null): void {
    if (type === '1H') {
      this.state = { ...this.state, nmr1H: result };
    } else {
      this.state = { ...this.state, nmr13C: result };
    }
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
      console.error('Spectroscopy refreshAnalysis failed:', e);
    } finally {
      this.state.isAnalyzing = false;
      this.notify();
    }
  }
}

export const spectroscopyStore = new SpectroscopyManager();

export function useSpectroscopyStore(): SpectroscopyState {
  const [, setRev] = useState(0);

  useEffect(() => {
    return spectroscopyStore.subscribe(() => {
      setRev(r => r + 1);
    });
  }, []);

  return spectroscopyStore.state;
}
