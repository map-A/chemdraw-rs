import { useState, useEffect } from 'react';
import type { Molecule } from '@/types/chem';
import type { ChemicalPropertyReport } from './types';
import {
  EMPTY_CHEM_STATS_RESULT,
  buildChemicalPropertyReport,
  calculateChemStats,
  type ChemicalCalculationResult,
} from './chemStats';
import { documentStore } from '@/store/documentStore';

export type { ChemicalCalculationResult };

export const EMPTY_CHEM_STATS: ChemicalCalculationResult = { ...EMPTY_CHEM_STATS_RESULT };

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
      window.addEventListener('chemdraw-document-changed', ((e: CustomEvent<{ id?: string; molecule?: Molecule; selectedAtomIds?: Set<number>; selectedBondIds?: Set<number> }>) => {
        const doc = e.detail;
        if (doc && doc.id) {
          void this.refreshAnalysis(
            doc.molecule,
            Array.from(doc.selectedAtomIds || []),
            Array.from(doc.selectedBondIds || []),
            doc.id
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

  public setReport(report: ChemicalPropertyReport | null): void {
    this.state = { ...this.state, report };
    this.notify();
  }

  public async refreshAnalysis(
    mol?: Molecule,
    selectedAtoms?: number[],
    selectedBonds?: number[],
    docId?: string
  ): Promise<void> {
    const targetDocId = docId || documentStore.activeDoc?.id;
    if (!targetDocId) return;
    try {
      this.state.isAnalyzing = true;
      this.notify();
      const targetAtoms = selectedAtoms ?? Array.from(documentStore.selectedAtomIds);
      const targetBonds = selectedBonds ?? Array.from(documentStore.selectedBondIds);
      const nextStats = await calculateChemStats(targetDocId, mol, targetAtoms, targetBonds);
      const nextReport = buildChemicalPropertyReport(nextStats);
      this.state = {
        ...this.state,
        chemStats: nextStats,
        report: nextReport,
      };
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
      setRev((r) => r + 1);
    });
  }, []);

  return structureAnalysisStore.state;
}
