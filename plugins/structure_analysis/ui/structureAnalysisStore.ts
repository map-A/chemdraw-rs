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
  private refreshTimer: ReturnType<typeof setTimeout> | null = null;
  private refreshEpoch = 0;
  private lastFingerprint = '';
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
          this.scheduleRefresh(
            doc.molecule,
            Array.from(doc.selectedAtomIds || []),
            Array.from(doc.selectedBondIds || []),
            doc.id
          );
        }
      }) as EventListener);
    }
  }

  private computeFingerprint(
    docId: string,
    mol: Molecule | undefined,
    selectedAtoms: number[],
    selectedBonds: number[]
  ): string {
    const atoms = mol?.atoms ?? [];
    const bonds = mol?.bonds ?? [];
    let hash = 2166136261;
    for (let i = 0; i < atoms.length; i++) {
      const a = atoms[i];
      hash ^= a.id;
      hash = Math.imul(hash, 16777619);
      hash ^= Math.round((a.pos?.[0] ?? 0) * 10);
      hash = Math.imul(hash, 16777619);
      hash ^= Math.round((a.pos?.[1] ?? 0) * 10);
      hash = Math.imul(hash, 16777619);
      for (let c = 0; c < a.element.length; c++) {
        hash ^= a.element.charCodeAt(c);
        hash = Math.imul(hash, 16777619);
      }
    }
    return `${docId}|a${atoms.length}|b${bonds.length}|sa:${selectedAtoms.join(',')}|sb:${selectedBonds.join(',')}|h:${hash >>> 0}`;
  }

  private scheduleRefresh(
    mol?: Molecule,
    selectedAtoms?: number[],
    selectedBonds?: number[],
    docId?: string
  ) {
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      this.refreshTimer = null;
      void this.refreshAnalysis(mol, selectedAtoms, selectedBonds, docId);
    }, 80);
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
    const targetAtoms = selectedAtoms ?? Array.from(documentStore.selectedAtomIds);
    const targetBonds = selectedBonds ?? Array.from(documentStore.selectedBondIds);
    const activeMol = mol ?? documentStore.getDocument(targetDocId)?.molecule;
    const fp = this.computeFingerprint(targetDocId, activeMol, targetAtoms, targetBonds);
    if (fp === this.lastFingerprint) {
      return;
    }
    const reqEpoch = ++this.refreshEpoch;
    try {
      const nextStats = await calculateChemStats(targetDocId, mol, targetAtoms, targetBonds);
      if (reqEpoch !== this.refreshEpoch) return;
      const nextReport = buildChemicalPropertyReport(nextStats);
      this.lastFingerprint = fp;
      this.state = {
        ...this.state,
        chemStats: nextStats,
        report: nextReport,
        isAnalyzing: false,
      };
      this.notify();
    } catch (e) {
      console.error('StructureAnalysis refreshAnalysis failed:', e);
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
