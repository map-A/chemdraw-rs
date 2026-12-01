import { useState, useEffect } from 'react';
import type { Molecule, NmrSpectrumResult } from '@/types/chem';
import { documentStore } from '@/store/documentStore';
import { docPredictNmr } from '@/api/modules/domainCalculations';

export interface SpectroscopyState {
  nmr1H: NmrSpectrumResult | null;
  nmr13C: NmrSpectrumResult | null;
  isAnalyzing: boolean;
}

class SpectroscopyManager {
  private listeners = new Set<() => void>();
  public state: SpectroscopyState = {
    nmr1H: null,
    nmr13C: null,
    isAnalyzing: false,
  };

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('chemdraw-document-changed', ((e: CustomEvent<{ id?: string; molecule?: Molecule; selectedAtomIds?: Set<number> }>) => {
        const doc = e.detail;
        if (doc && doc.id) {
          void this.refreshAnalysis(doc.molecule, Array.from(doc.selectedAtomIds || []), undefined, doc.id);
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

  public get nmr1H(): NmrSpectrumResult | null {
    return this.state.nmr1H;
  }

  public get nmr13C(): NmrSpectrumResult | null {
    return this.state.nmr13C;
  }

  public get isAnalyzing(): boolean {
    return this.state.isAnalyzing;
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
    _selectedBonds?: number[],
    docId?: string
  ): Promise<void> {
    const targetDocId = docId || documentStore.activeDoc?.id;
    const targetMol = mol || documentStore.molecule;
    if (!targetDocId || targetMol.atoms.length === 0) {
      this.state = { ...this.state, nmr1H: null, nmr13C: null, isAnalyzing: false };
      this.notify();
      return;
    }
    try {
      this.state.isAnalyzing = true;
      this.notify();
      const targetAtoms = selectedAtoms ?? Array.from(documentStore.selectedAtomIds);
      const [res1H, res13C] = await Promise.all([
        docPredictNmr(targetDocId, '1H', targetAtoms),
        docPredictNmr(targetDocId, '13C', targetAtoms),
      ]);
      this.state = {
        ...this.state,
        nmr1H: res1H as NmrSpectrumResult | null,
        nmr13C: res13C as NmrSpectrumResult | null,
      };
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
      setRev((r) => r + 1);
    });
  }, []);

  return spectroscopyStore.state;
}
