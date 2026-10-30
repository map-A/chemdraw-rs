import { useState, useEffect } from 'react';
import type { Molecule, NmrSpectrumResult } from '@/types/chem';
import { documentStore } from '@/store/documentStore';
import { computeFallbackChemStats } from '@plugins/structure_analysis/ui';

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
      window.addEventListener('chemdraw-document-changed', ((e: CustomEvent) => {
        const doc = e.detail;
        if (doc && doc.molecule) {
          this.updateNmr(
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

  public get nmr1H(): NmrSpectrumResult | null {
    return this.state.nmr1H;
  }

  public get nmr13C(): NmrSpectrumResult | null {
    return this.state.nmr13C;
  }

  public get isAnalyzing(): boolean {
    return this.state.isAnalyzing;
  }

  public updateNmr(
    mol: Molecule,
    selectedAtoms: number[] = [],
    selectedBonds: number[] = []
  ): void {
    const stats = computeFallbackChemStats(mol, selectedAtoms, selectedBonds);
    let mock1H: NmrSpectrumResult | null = null;
    let mock13C: NmrSpectrumResult | null = null;

    if (stats.atom_count > 0) {
      const hasC = stats.element_counts.some(([e]) => e === 'C');
      const hasH = stats.element_counts.some(([e]) => e === 'H');

      if (hasH) {
        mock1H = {
          nucleus: '1H',
          frequency_mhz: 400.13,
          summary: `${stats.raw_formula} ¹H-NMR (400 MHz, CDCl3)`,
          peaks: [
            { shift_ppm: 7.26, intensity: 1.0, splitting: 's', assignment: 'CDCl3 溶剂峰' },
            { shift_ppm: 2.15, intensity: 3.0, splitting: 's', assignment: 'CH3 甲基氢' },
            { shift_ppm: 1.25, intensity: 2.0, splitting: 'm', assignment: 'CH2 脂肪链氢' },
          ],
        };
      }

      if (hasC) {
        mock13C = {
          nucleus: '13C',
          frequency_mhz: 100.61,
          summary: `${stats.raw_formula} ¹³C-NMR (100 MHz, CDCl3)`,
          peaks: [
            { shift_ppm: 77.16, intensity: 1.0, splitting: 't', assignment: 'CDCl3 溶剂三重峰' },
            { shift_ppm: 128.4, intensity: 2.5, splitting: 's', assignment: '芳香碳 (Ar-C)' },
            { shift_ppm: 29.8, intensity: 4.0, splitting: 's', assignment: '脂肪族碳 (Aliphatic)' },
          ],
        };
      }
    }

    this.state = {
      ...this.state,
      nmr1H: mock1H,
      nmr13C: mock13C,
    };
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
      this.updateNmr(targetMol, targetAtoms, targetBonds);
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
