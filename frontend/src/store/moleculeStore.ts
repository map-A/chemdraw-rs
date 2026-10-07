import { useState, useEffect } from 'react';
import type {
  Atom,
  Bond,
  ChemTool,
  Molecule,
  ChemicalPropertyReport,
  NmrSpectrumResult,
  BondType,
  ElementSymbol,
  ReactionArrow,
  DrawingBracket,
  FontSettings,
} from '../types/chem';
import {
  analyzeMolecule,
  cleanupMolecule,
  predict1HNmrSpectrum,
  predict13CNmrSpectrum,
  loadPreset as apiLoadPreset,
  alignMoleculeAtoms,
  distributeMoleculeAtoms,
  rotateMoleculeAtoms,
  flipMoleculeAtoms,
  stampFunctionalGroup,
  loadBenchmarkDataset,
  parseFormat,
  copyAsFormat,
  openFolderDialog,
  openFileDialog,
  saveFileDialog,
  readWorkspaceDirectory,
  readChemicalFile,
  saveChemicalFile,
  type WorkspaceNode,
  calculateChemStats,
  type ChemicalCalculationResult,
  isTauri,
  dbSaveSessionDraft,
  dbRemoveSessionDraft,
} from '../api/chemApi';

const DEFAULT_BENZENE: Molecule = {
  atoms: [
    { id: 1, element: 'C', pos: [300, 200], charge: 0 },
    { id: 2, element: 'C', pos: [340, 225], charge: 0 },
    { id: 3, element: 'C', pos: [340, 275], charge: 0 },
    { id: 4, element: 'C', pos: [300, 300], charge: 0 },
    { id: 5, element: 'C', pos: [260, 275], charge: 0 },
    { id: 6, element: 'C', pos: [260, 225], charge: 0 },
  ],
  bonds: [
    { id: 1, source: 1, target: 2, bond_type: 'Double' },
    { id: 2, source: 2, target: 3, bond_type: 'Single' },
    { id: 3, source: 3, target: 4, bond_type: 'Double' },
    { id: 4, source: 4, target: 5, bond_type: 'Single' },
    { id: 5, source: 5, target: 6, bond_type: 'Double' },
    { id: 6, source: 6, target: 1, bond_type: 'Single' },
  ],
};

const MAX_HISTORY = 50;

const EMPTY_CHEM_STATS: ChemicalCalculationResult = {
  raw_formula: '',
  subscript_formula: '',
  molecular_weight: 0,
  formatted_mw: '0.00 g/mol',
  is_selection: false,
  atom_count: 0,
  bond_count: 0,
  element_counts: [],
  bond_type_counts: [],
};

export interface DocumentItem {
  id: string;
  fileName: string;
  filePath: string | null;
  molecule: Molecule;
  history: Molecule[];
  historyIndex: number;
  selectedAtomIds: Set<number>;
  selectedBondIds: Set<number>;
  hoveredAtomId: number | null;
  hoveredBondId: number | null;
  pan: [number, number];
  zoom: number;
  isDirty: boolean;
  chemStats: ChemicalCalculationResult;
  report: ChemicalPropertyReport | null;
  nmr1H: NmrSpectrumResult | null;
  nmr13C: NmrSpectrumResult | null;
}

export class MoleculeManager {
  private listeners = new Set<() => void>();
  public revision = 0;

  // Multi-document state (like VS Code multi-editor tabs)
  public documents: Map<string, DocumentItem> = new Map();
  public activeDocId: string = '';
  public untitledCounter = 0;

  public activeTool: ChemTool = 'bond_single';
  public isAnalyzing = false;

  // CAD / ChemDraw Color & Font Manager State
  public currentColor: string = '#0f172a';
  public currentFont: FontSettings = {
    family: 'Arial',
    size: 14,
    bold: false,
    italic: false,
    subscript: false,
    superscript: false,
  };
  public isColorManagerOpen = false;
  public isFontManagerOpen = false;
  public isSettingsOpen = false;

  // Workspace and File Management State
  public workspaceNode: WorkspaceNode | null = null;
  public workspaceName: string = '';

  constructor() {
    // Start with empty workspace and NO open documents (like VS Code on fresh startup)
    this.documents.clear();
    this.activeDocId = '';
  }

  public createDefaultDoc(id: string, fileName: string): DocumentItem {
    return {
      id,
      fileName,
      filePath: null,
      molecule: { atoms: [], bonds: [] },
      history: [{ atoms: [], bonds: [] }],
      historyIndex: 0,
      selectedAtomIds: new Set<number>(),
      selectedBondIds: new Set<number>(),
      hoveredAtomId: null,
      hoveredBondId: null,
      pan: [0, 0],
      zoom: 1.0,
      isDirty: false,
      chemStats: { ...EMPTY_CHEM_STATS },
      report: null,
      nmr1H: null,
      nmr13C: null,
    };
  }

  public get activeDoc(): DocumentItem | null {
    if (!this.activeDocId) {
      if (this.documents.size > 0) {
        const first = this.documents.values().next().value!;
        this.activeDocId = first.id;
        return first;
      }
      return null;
    }
    const doc = this.documents.get(this.activeDocId);
    if (!doc && this.documents.size > 0) {
      const first = this.documents.values().next().value!;
      this.activeDocId = first.id;
      return first;
    }
    return doc || null;
  }

  // Active document property accessors for transparent backward compatibility
  public get molecule(): Molecule { return this.activeDoc?.molecule || { atoms: [], bonds: [] }; }
  public set molecule(m: Molecule) { if (this.activeDoc) this.activeDoc.molecule = m; }

  public get currentFileName(): string { return this.activeDoc?.fileName || ''; }
  public set currentFileName(n: string) { if (this.activeDoc) this.activeDoc.fileName = n; }

  public get currentFilePath(): string | null { return this.activeDoc?.filePath || null; }
  public set currentFilePath(p: string | null) { if (this.activeDoc) this.activeDoc.filePath = p; }

  public get selectedAtomIds(): Set<number> { return this.activeDoc?.selectedAtomIds || new Set(); }
  public set selectedAtomIds(s: Set<number>) { if (this.activeDoc) this.activeDoc.selectedAtomIds = s; }

  public get selectedBondIds(): Set<number> { return this.activeDoc?.selectedBondIds || new Set(); }
  public set selectedBondIds(s: Set<number>) { if (this.activeDoc) this.activeDoc.selectedBondIds = s; }

  public get hoveredAtomId(): number | null { return this.activeDoc?.hoveredAtomId || null; }
  public set hoveredAtomId(h: number | null) { if (this.activeDoc) this.activeDoc.hoveredAtomId = h; }

  public get hoveredBondId(): number | null { return this.activeDoc?.hoveredBondId || null; }
  public set hoveredBondId(h: number | null) { if (this.activeDoc) this.activeDoc.hoveredBondId = h; }

  public get pan(): [number, number] { return this.activeDoc?.pan || [0, 0]; }
  public set pan(p: [number, number]) { if (this.activeDoc) this.activeDoc.pan = p; }

  public get zoom(): number { return this.activeDoc?.zoom ?? 1.0; }
  public set zoom(z: number) { if (this.activeDoc) this.activeDoc.zoom = z; }

  public get chemStats(): ChemicalCalculationResult { return this.activeDoc?.chemStats || EMPTY_CHEM_STATS; }
  public set chemStats(s: ChemicalCalculationResult) { if (this.activeDoc) this.activeDoc.chemStats = s; }

  public get report(): ChemicalPropertyReport | null { return this.activeDoc?.report || null; }
  public set report(r: ChemicalPropertyReport | null) { if (this.activeDoc) this.activeDoc.report = r; }

  public get nmr1H(): NmrSpectrumResult | null { return this.activeDoc?.nmr1H || null; }
  public set nmr1H(n: NmrSpectrumResult | null) { if (this.activeDoc) this.activeDoc.nmr1H = n; }

  public get nmr13C(): NmrSpectrumResult | null { return this.activeDoc?.nmr13C || null; }
  public set nmr13C(n: NmrSpectrumResult | null) { if (this.activeDoc) this.activeDoc.nmr13C = n; }

  public get history(): Molecule[] { return this.activeDoc?.history || []; }
  public set history(h: Molecule[]) { if (this.activeDoc) this.activeDoc.history = h; }

  public get historyIndex(): number { return this.activeDoc?.historyIndex || 0; }
  public set historyIndex(i: number) { if (this.activeDoc) this.activeDoc.historyIndex = i; }

  public getAllDocuments(): DocumentItem[] {
    return Array.from(this.documents.values());
  }

  public getDocument(id: string): DocumentItem | undefined {
    return this.documents.get(id);
  }

  // Document Navigation History (VS Code style back/forward arrows)
  public docHistory: string[] = [];
  public docHistoryIndex: number = -1;
  private isNavigatingDocHistory = false;

  public recordDocHistory(id: string) {
    if (!id || this.isNavigatingDocHistory) return;
    if (this.docHistoryIndex >= 0 && this.docHistory[this.docHistoryIndex] === id) return;
    if (this.docHistoryIndex < this.docHistory.length - 1) {
      this.docHistory = this.docHistory.slice(0, this.docHistoryIndex + 1);
    }
    this.docHistory.push(id);
    this.docHistoryIndex = this.docHistory.length - 1;
  }

  public canNavigateDocBack(): boolean {
    return this.docHistoryIndex > 0;
  }

  public canNavigateDocForward(): boolean {
    return this.docHistoryIndex >= 0 && this.docHistoryIndex < this.docHistory.length - 1;
  }

  public navigateDocBack() {
    if (!this.canNavigateDocBack()) return;
    this.isNavigatingDocHistory = true;
    try {
      let nextIdx = this.docHistoryIndex - 1;
      while (nextIdx >= 0) {
        const targetId = this.docHistory[nextIdx];
        if (this.documents.has(targetId)) {
          this.docHistoryIndex = nextIdx;
          this.activeDocId = targetId;
          this.notify();
          window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: targetId }));
          window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: targetId }));
          return;
        }
        nextIdx--;
      }
    } finally {
      this.isNavigatingDocHistory = false;
    }
  }

  public navigateDocForward() {
    if (!this.canNavigateDocForward()) return;
    this.isNavigatingDocHistory = true;
    try {
      let nextIdx = this.docHistoryIndex + 1;
      while (nextIdx < this.docHistory.length) {
        const targetId = this.docHistory[nextIdx];
        if (this.documents.has(targetId)) {
          this.docHistoryIndex = nextIdx;
          this.activeDocId = targetId;
          this.notify();
          window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: targetId }));
          window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: targetId }));
          return;
        }
        nextIdx++;
      }
    } finally {
      this.isNavigatingDocHistory = false;
    }
  }

  public setActiveDocument(id: string) {
    if (this.documents.has(id)) {
      if (this.activeDocId !== id) {
        this.activeDocId = id;
        this.recordDocHistory(id);
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: id }));
      } else if (this.docHistoryIndex === -1 || this.docHistory[this.docHistoryIndex] !== id) {
        this.recordDocHistory(id);
      }
    }
  }

  private draftTimer: any = null;
  private queueSessionDraftSave(doc: DocumentItem) {
    if (!isTauri) return;
    if (this.draftTimer) clearTimeout(this.draftTimer);
    this.draftTimer = setTimeout(() => {
      try {
        dbSaveSessionDraft({
          doc_id: doc.id,
          tab_index: 0,
          file_path: doc.filePath || undefined,
          is_dirty: doc.isDirty,
          last_active_at: Math.floor(Date.now() / 1000),
        });
      } catch {
        // Ignored
      }
    }, 1200);
  }

  public closeDocument(id: string) {
    if (isTauri) {
      dbRemoveSessionDraft(id).catch(() => {});
    }
    this.documents.delete(id);
    this.docHistory = this.docHistory.filter(hId => hId !== id);
    if (this.docHistoryIndex >= this.docHistory.length) {
      this.docHistoryIndex = this.docHistory.length - 1;
    }
    if (this.activeDocId === id) {
      if (this.docHistoryIndex >= 0 && this.documents.has(this.docHistory[this.docHistoryIndex])) {
        this.activeDocId = this.docHistory[this.docHistoryIndex];
      } else {
        const remaining = Array.from(this.documents.values());
        if (remaining.length > 0) {
          this.activeDocId = remaining[remaining.length - 1].id;
        } else {
          this.activeDocId = '';
        }
      }
    }
    this.notify();
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public notify() {
    this.revision++;
    for (const listener of this.listeners) {
      listener();
    }
  }

  public getMolecule(docId?: string): Molecule {
    if (docId && this.documents.has(docId)) {
      return this.documents.get(docId)!.molecule;
    }
    return this.activeDoc?.molecule || { atoms: [], bonds: [] };
  }

  public getCanUndo(docId?: string): boolean {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    return doc ? doc.historyIndex > 0 : false;
  }

  public getCanRedo(docId?: string): boolean {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    return doc ? doc.historyIndex < doc.history.length - 1 : false;
  }

  public setMolecule(newMol: Molecule, commitHistory = true, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.molecule = newMol;
    doc.isDirty = true;
    this.queueSessionDraftSave(doc);
    if (commitHistory) {
      if (newMol.atoms.length > 3000) {
        doc.history = [newMol];
        doc.historyIndex = 0;
      } else {
        const truncated = doc.history.slice(0, doc.historyIndex + 1);
        truncated.push(JSON.parse(JSON.stringify(newMol)));
        if (truncated.length > MAX_HISTORY) {
          truncated.shift();
        }
        doc.history = truncated;
        doc.historyIndex = doc.history.length - 1;
      }
      this.refreshAnalysis(doc.id);
    }
    this.notify();
  }

  public undo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (doc && doc.historyIndex > 0) {
      doc.historyIndex--;
      doc.molecule = JSON.parse(JSON.stringify(doc.history[doc.historyIndex]));
      this.refreshAnalysis(doc.id);
      this.notify();
    }
  }

  public redo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (doc && doc.historyIndex < doc.history.length - 1) {
      doc.historyIndex++;
      doc.molecule = JSON.parse(JSON.stringify(doc.history[doc.historyIndex]));
      this.refreshAnalysis(doc.id);
      this.notify();
    }
  }

  public setActiveTool(tool: ChemTool) {
    this.activeTool = tool;
    this.notify();
  }

  public setSelection(atomIds: number[], bondIds: number[], docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.selectedAtomIds = new Set(atomIds);
    doc.selectedBondIds = new Set(bondIds);
    this.refreshAnalysis(doc.id);
    this.notify();
  }

  public clearSelection(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.selectedAtomIds.clear();
    doc.selectedBondIds.clear();
    this.refreshAnalysis(doc.id);
    this.notify();
  }

  public selectAll(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.selectedAtomIds = new Set(doc.molecule.atoms.map(a => a.id));
    doc.selectedBondIds = new Set(doc.molecule.bonds.map(b => b.id));
    this.refreshAnalysis(doc.id);
    this.notify();
  }

  public setPanZoom(pan: [number, number], zoom: number, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (doc) {
      doc.pan = pan;
      doc.zoom = zoom;
      this.notify();
    }
  }

  public setHovered(atomId: number | null, bondId: number | null, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (doc) {
      doc.hoveredAtomId = atomId;
      doc.hoveredBondId = bondId;
    }
  }

  public createNewDocument(): string {
    this.untitledCounter++;
    const newName = `untitled-${this.untitledCounter}.cdxml`;
    const newId = `canvas_${Date.now()}`;
    const newDoc = this.createDefaultDoc(newId, newName);
    this.documents.set(newId, newDoc);
    this.activeDocId = newId;
    this.recordDocHistory(newId);
    this.notify();
    window.dispatchEvent(new CustomEvent('chemdraw-open-tab', { detail: { id: newId, title: newName } }));
    return newName;
  }

  public clearCanvas() {
    this.createNewDocument();
  }

  public hasSelection(): boolean {
    return this.selectedAtomIds.size > 0 || this.selectedBondIds.size > 0;
  }

  public async copyAs(format: string) {
    const atoms = Array.from(this.selectedAtomIds);
    const bonds = Array.from(this.selectedBondIds);
    const text = await copyAsFormat(
      this.molecule,
      format,
      atoms.length > 0 ? atoms : undefined,
      bonds.length > 0 ? bonds : undefined
    );
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    }
    return text;
  }

  public async cut() {
    if (!this.hasSelection()) return;
    await this.copyAs('cdxml');
    this.deleteSelected();
  }

  public async copy() {
    if (!this.hasSelection()) return;
    await this.copyAs('cdxml');
  }

  public async pasteSpecial(format: string, customText?: string) {
    let text = customText;
    if (!text && navigator?.clipboard?.readText) {
      text = await navigator.clipboard.readText();
    }
    if (!text || !text.trim()) return;

    const importedMol = await parseFormat(text.trim(), format, [320, 240]);
    if (importedMol && importedMol.atoms.length > 0) {
      const maxId = this.molecule.atoms.reduce((m, a) => Math.max(m, a.id), 0) + 1;
      const idMap = new Map<number, number>();
      const newAtoms = importedMol.atoms.map((a, i) => {
        const newId = maxId + i;
        idMap.set(a.id, newId);
        return { ...a, id: newId };
      });
      const maxBondId = this.molecule.bonds.reduce((m, b) => Math.max(m, b.id), 0) + 1;
      const newBonds = importedMol.bonds.map((b, i) => ({
        ...b,
        id: maxBondId + i,
        source: idMap.get(b.source) ?? b.source,
        target: idMap.get(b.target) ?? b.target,
      }));

      this.setMolecule(
        {
          atoms: [...this.molecule.atoms, ...newAtoms],
          bonds: [...this.molecule.bonds, ...newBonds],
        },
        true
      );
      this.setSelection(
        newAtoms.map(a => a.id),
        newBonds.map(b => b.id)
      );
    }
  }

  public async refreshAnalysis(docId?: string) {
    const targetDocId = docId || this.activeDocId;
    const doc = this.documents.get(targetDocId);
    if (!doc) return;

    try {
      this.isAnalyzing = true;
      const atoms = Array.from(doc.selectedAtomIds);
      const bonds = Array.from(doc.selectedBondIds);
      const statsPromise = calculateChemStats(doc.molecule, atoms, bonds);

      if (doc.molecule.atoms.length > 1500) {
        const [stats, report] = await Promise.all([
          statsPromise,
          analyzeMolecule(doc.molecule),
        ]);
        doc.chemStats = stats;
        doc.report = report;
        doc.nmr1H = null;
        doc.nmr13C = null;
        return;
      }

      const [stats, report, nmr1h, nmr13c] = await Promise.all([
        statsPromise,
        analyzeMolecule(doc.molecule),
        predict1HNmrSpectrum(doc.molecule),
        predict13CNmrSpectrum(doc.molecule),
      ]);
      doc.chemStats = stats;
      doc.report = report;
      doc.nmr1H = nmr1h;
      doc.nmr13C = nmr13c;
    } catch (e) {
      console.error('Error analyzing structure:', e);
    } finally {
      this.isAnalyzing = false;
      this.notify();
    }
  }

  public async cleanUp(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    try {
      const mol = await cleanupMolecule(doc.molecule);
      this.setMolecule(mol, true, doc.id);
    } catch (e) {
      console.error('Clean up failed:', e);
    }
  }

  public async loadPreset(name: string) {
    try {
      const mol = await apiLoadPreset(name);
      const current = this.activeDoc;
      if (current && !current.filePath && current.molecule.atoms.length === 0 && this.documents.size === 1) {
        current.fileName = `${name}.cdxml`;
        this.setMolecule(mol, true);
        window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
          detail: { id: current.id, title: current.fileName }
        }));
      } else {
        const newId = `canvas_${Date.now()}`;
        const newDoc = this.createDefaultDoc(newId, `${name}.cdxml`);
        newDoc.molecule = mol;
        newDoc.history = [mol];
        this.documents.set(newId, newDoc);
        this.activeDocId = newId;
        this.recordDocHistory(newId);
        this.refreshAnalysis(newId);
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-open-tab', {
          detail: { id: newId, title: newDoc.fileName }
        }));
      }
    } catch (e) {
      console.error('Failed to load preset:', e);
    }
  }

  public deleteSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || (doc.selectedAtomIds.size === 0 && doc.selectedBondIds.size === 0)) return;
    
    const newAtoms = doc.molecule.atoms.filter(a => !doc.selectedAtomIds.has(a.id));
    const newBonds = doc.molecule.bonds.filter(b => 
      !doc.selectedBondIds.has(b.id) &&
      !doc.selectedAtomIds.has(b.source) &&
      !doc.selectedAtomIds.has(b.target)
    );
    
    doc.selectedAtomIds.clear();
    doc.selectedBondIds.clear();
    this.setMolecule({ atoms: newAtoms, bonds: newBonds }, true, doc.id);
  }

  public addAtom(element: ElementSymbol, pos: [number, number]): number {
    const nextId = this.molecule.atoms.reduce((max, a) => Math.max(max, a.id), 0) + 1;
    const newAtom: Atom = {
      id: nextId,
      element,
      pos,
      charge: 0,
    };
    const newMol = {
      atoms: [...this.molecule.atoms, newAtom],
      bonds: [...this.molecule.bonds],
    };
    this.setMolecule(newMol, true);
    return nextId;
  }

  public addBond(source: number, target: number, bondType: BondType = 'Single'): number {
    const existing = this.molecule.bonds.find(
      b => (b.source === source && b.target === target) || (b.source === target && b.target === source)
    );
    if (existing) {
      const newBonds = this.molecule.bonds.map(b => {
        if (b.id === existing.id) {
          return { ...b, bond_type: bondType };
        }
        return b;
      });
      this.setMolecule({ atoms: this.molecule.atoms, bonds: newBonds }, true);
      return existing.id;
    }

    const nextId = this.molecule.bonds.reduce((max, b) => Math.max(max, b.id), 0) + 1;
    const newBond: Bond = {
      id: nextId,
      source,
      target,
      bond_type: bondType,
    };
    this.setMolecule({
      atoms: this.molecule.atoms,
      bonds: [...this.molecule.bonds, newBond],
    }, true);
    return nextId;
  }

  public addRing(center: [number, number], sides: number, aromatic = false, radius = 40.0, _ringType?: string) {
    const angleStep = (2 * Math.PI) / sides;
    const atomIds: number[] = [];
    const maxAtomId = this.molecule.atoms.reduce((max, a) => Math.max(max, a.id), 0);
    const newAtoms: Atom[] = [];

    for (let i = 0; i < sides; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = center[0] + radius * Math.cos(angle);
      const y = center[1] + radius * Math.sin(angle);
      const id = maxAtomId + 1 + i;
      atomIds.push(id);
      newAtoms.push({ id, element: 'C', pos: [x, y], charge: 0 });
    }

    const maxBondId = this.molecule.bonds.reduce((max, b) => Math.max(max, b.id), 0);
    const newBonds: Bond[] = [];

    for (let i = 0; i < sides; i++) {
      const source = atomIds[i];
      const target = atomIds[(i + 1) % sides];
      let bondType: BondType = 'Single';
      if (aromatic && i % 2 === 0) {
        bondType = 'Double';
      }
      newBonds.push({
        id: maxBondId + 1 + i,
        source,
        target,
        bond_type: bondType,
      });
    }

    this.setMolecule({
      atoms: [...this.molecule.atoms, ...newAtoms],
      bonds: [...this.molecule.bonds, ...newBonds],
    }, true);
  }

  public addArrow(start: [number, number], end: [number, number], arrowType: ReactionArrow['arrow_type']) {
    const nextId = (this.molecule.arrows || []).reduce((max, a) => Math.max(max, a.id), 0) + 1;
    const newArrow: ReactionArrow = {
      id: nextId,
      arrow_type: arrowType,
      start_pos: start,
      end_pos: end,
    };
    const newMol = {
      ...this.molecule,
      arrows: [...(this.molecule.arrows || []), newArrow],
    };
    this.setMolecule(newMol, true);
    return nextId;
  }

  public addBracket(start: [number, number], end: [number, number], bracketType: DrawingBracket['bracket_type'], label?: string) {
    const nextId = (this.molecule.brackets || []).reduce((max, b) => Math.max(max, b.id), 0) + 1;
    const newBracket: DrawingBracket = {
      id: nextId,
      bracket_type: bracketType,
      start_pos: start,
      end_pos: end,
      subscript: label,
    };
    const newMol = {
      ...this.molecule,
      brackets: [...(this.molecule.brackets || []), newBracket],
    };
    this.setMolecule(newMol, true);
    return nextId;
  }

  public rotateSelected(angleRad: number) {
    const ids = Array.from(this.selectedAtomIds);
    if (!ids.length) return;

    rotateMoleculeAtoms(this.molecule, ids, angleRad)
      .then(mol => this.setMolecule(mol, true))
      .catch(e => console.error('Rotate failed:', e));
  }

  public async alignSelected(mode: 'left' | 'right' | 'top' | 'bottom' | 'center_x' | 'center_y') {
    const ids = Array.from(this.selectedAtomIds);
    if (ids.length < 2) return;
    try {
      const mol = await alignMoleculeAtoms(this.molecule, ids, mode);
      this.setMolecule(mol, true);
    } catch (e) {
      console.error('Align failed:', e);
    }
  }

  public async distributeSelected(direction: 'horizontal' | 'vertical') {
    const ids = Array.from(this.selectedAtomIds);
    if (ids.length < 3) return;
    try {
      const mol = await distributeMoleculeAtoms(this.molecule, ids, direction);
      this.setMolecule(mol, true);
    } catch (e) {
      console.error('Distribute failed:', e);
    }
  }

  public async flipSelected(horizontal: boolean) {
    const ids = Array.from(this.selectedAtomIds);
    try {
      const mol = await flipMoleculeAtoms(this.molecule, ids.length ? ids : undefined, horizontal);
      this.setMolecule(mol, true);
    } catch (e) {
      console.error('Flip failed:', e);
    }
  }

  public async stampGroup(group: string, center?: [number, number]) {
    try {
      const mol = await stampFunctionalGroup(this.molecule, group, center || [300, 300]);
      this.setMolecule(mol, true);
    } catch (e) {
      console.error('Stamp failed:', e);
    }
  }

  public async loadBenchmark(name: string) {
    try {
      const mol = await loadBenchmarkDataset(name);
      if (mol && mol.atoms.length > 0) {
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const a of mol.atoms) {
          if (a.pos[0] < minX) minX = a.pos[0];
          if (a.pos[0] > maxX) maxX = a.pos[0];
          if (a.pos[1] < minY) minY = a.pos[1];
          if (a.pos[1] > maxY) maxY = a.pos[1];
        }
        const spanX = Math.max(maxX - minX, 100);
        const spanY = Math.max(maxY - minY, 100);
        const fitZoom = Math.max(0.04, Math.min(900 / spanX, 600 / spanY, 1.0));
        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;

        const current = this.activeDoc;
        if (current && !current.filePath && current.molecule.atoms.length === 0 && this.documents.size === 1) {
          current.fileName = `${name}_benchmark.cdxml`;
          current.pan = [500 - centerX * fitZoom, 350 - centerY * fitZoom];
          current.zoom = fitZoom;
          this.setMolecule(mol, true);
          window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
            detail: { id: current.id, title: current.fileName }
          }));
        } else {
          const newId = `canvas_${Date.now()}`;
          const newDoc = this.createDefaultDoc(newId, `${name}_benchmark.cdxml`);
          newDoc.molecule = mol;
          newDoc.history = [mol];
          newDoc.pan = [500 - centerX * fitZoom, 350 - centerY * fitZoom];
          newDoc.zoom = fitZoom;
          this.documents.set(newId, newDoc);
          this.activeDocId = newId;
          this.recordDocHistory(newId);
          this.refreshAnalysis(newId);
          this.notify();
          window.dispatchEvent(new CustomEvent('chemdraw-open-tab', {
            detail: { id: newId, title: newDoc.fileName }
          }));
        }
      }
    } catch (e) {
      console.error('Load benchmark failed:', e);
    }
  }

  public setCurrentColor(color: string) {
    this.currentColor = color;
    if (this.selectedAtomIds.size > 0 || this.selectedBondIds.size > 0) {
      const mol = { ...this.molecule };
      let changed = false;
      if (this.selectedAtomIds.size > 0) {
        mol.atoms = mol.atoms.map(a =>
          this.selectedAtomIds.has(a.id) ? { ...a, color } : a
        );
        changed = true;
      }
      if (this.selectedBondIds.size > 0) {
        mol.bonds = mol.bonds.map(b =>
          this.selectedBondIds.has(b.id) ? { ...b, color } : b
        );
        changed = true;
      }
      if (changed) {
        this.setMolecule(mol, true);
        return;
      }
    }
    this.notify();
  }

  public setCurrentFont(fontUpdate: Partial<FontSettings>) {
    this.currentFont = { ...this.currentFont, ...fontUpdate };
    if (this.selectedAtomIds.size > 0) {
      const mol = {
        ...this.molecule,
        atoms: this.molecule.atoms.map(a =>
          this.selectedAtomIds.has(a.id)
            ? {
                ...a,
                fontFamily: this.currentFont.family,
                fontSize: this.currentFont.size,
              }
            : a
        ),
      };
      this.setMolecule(mol, true);
      return;
    }
    this.notify();
  }

  public setColorManagerOpen(open: boolean) {
    this.isColorManagerOpen = open;
    this.notify();
  }

  public setFontManagerOpen(open: boolean) {
    this.isFontManagerOpen = open;
    this.notify();
  }

  public setSettingsOpen(open: boolean) {
    this.isSettingsOpen = open;
    this.notify();
  }

  private isDialogOpen = false;

  public async openFolderDialog(): Promise<void> {
    if (this.isDialogOpen) return;
    this.isDialogOpen = true;
    try {
      const selectedPath = await openFolderDialog();
      if (selectedPath) {
        await this.loadWorkspace(selectedPath);
      }
    } catch (err) {
      console.error('Failed to open folder:', err);
    } finally {
      this.isDialogOpen = false;
    }
  }

  public async loadWorkspace(dirPath: string): Promise<void> {
    try {
      const rootNode = await readWorkspaceDirectory(dirPath);
      this.workspaceNode = rootNode;
      const parts = dirPath.split(/[/\\]/);
      this.workspaceName = parts[parts.length - 1] || dirPath;
      window.dispatchEvent(new CustomEvent('chemdraw-workspace-loaded', { detail: rootNode }));
      this.notify();
    } catch (err) {
      console.error('Failed to load workspace directory:', err);
    }
  }

  public async openFileDialog(): Promise<void> {
    if (this.isDialogOpen) return;
    this.isDialogOpen = true;
    try {
      const path = await openFileDialog();
      if (path) {
        await this.loadChemicalFile(path);
      }
    } catch (err) {
      console.error('Failed to open file:', err);
    } finally {
      this.isDialogOpen = false;
    }
  }

  public async loadChemicalFile(filePath: string): Promise<DocumentItem | void> {
    try {
      // 1. Check if already open
      for (const doc of this.documents.values()) {
        if (doc.filePath === filePath) {
          this.setActiveDocument(doc.id);
          window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: doc.id }));
          return doc;
        }
      }

      // 2. Read file from disk
      const loaded = await readChemicalFile(filePath);

      // 3. If current document is empty, unsaved and sole document, replace it
      const current = this.activeDoc;
      if (current && !current.filePath && current.molecule.atoms.length === 0 && this.documents.size === 1) {
        current.fileName = loaded.file_name;
        current.filePath = loaded.file_path;
        current.molecule = loaded.molecule;
        current.history = [loaded.molecule];
        current.historyIndex = 0;
        current.isDirty = false;
        this.refreshAnalysis(current.id);
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
          detail: { id: current.id, title: loaded.file_name }
        }));
        return current;
      }

      // 4. Otherwise open in a new tab alongside existing tabs
      const newId = `canvas_${Date.now()}`;
      const newDoc: DocumentItem = {
        id: newId,
        fileName: loaded.file_name,
        filePath: loaded.file_path,
        molecule: loaded.molecule,
        history: [loaded.molecule],
        historyIndex: 0,
        selectedAtomIds: new Set(),
        selectedBondIds: new Set(),
        hoveredAtomId: null,
        hoveredBondId: null,
        pan: [0, 0],
        zoom: 1.0,
        isDirty: false,
        chemStats: {
          raw_formula: '',
          subscript_formula: '',
          molecular_weight: 0,
          formatted_mw: '0.00 g/mol',
          is_selection: false,
          atom_count: loaded.atom_count,
          bond_count: loaded.bond_count,
          element_counts: [],
          bond_type_counts: [],
        },
        report: null,
        nmr1H: null,
        nmr13C: null,
      };

      this.documents.set(newId, newDoc);
      this.activeDocId = newId;
      this.recordDocHistory(newId);
      this.refreshAnalysis(newId);
      this.notify();
      window.dispatchEvent(new CustomEvent('chemdraw-open-tab', {
        detail: { id: newId, title: newDoc.fileName }
      }));
      return newDoc;
    } catch (err) {
      console.error('Failed to read chemical file:', err);
    }
  }

  public openMoleculeAsDocument(fileName: string, mol: Molecule): DocumentItem {
    const newId = `canvas_${Date.now()}`;
    const newDoc = this.createDefaultDoc(newId, fileName);
    newDoc.molecule = mol;
    newDoc.history = [mol];
    this.documents.set(newId, newDoc);
    this.activeDocId = newId;
    this.recordDocHistory(newId);
    this.refreshAnalysis(newId);
    this.notify();
    window.dispatchEvent(
      new CustomEvent('chemdraw-open-tab', {
        detail: { id: newId, title: newDoc.fileName },
      })
    );
    return newDoc;
  }

  public async saveCurrentFile(): Promise<void> {
    if (!this.currentFilePath) {
      return await this.saveCurrentFileAs();
    }
    try {
      const ext = this.currentFileName.split('.').pop() || 'cdxml';
      await saveChemicalFile(this.currentFilePath, this.molecule, ext);
      if (this.activeDoc) this.activeDoc.isDirty = false;
      this.notify();
    } catch (err) {
      console.error('Failed to save file:', err);
    }
  }

  public async saveCurrentFileAs(format?: string): Promise<void> {
    try {
      const fmt = format || this.currentFileName.split('.').pop() || 'cdxml';
      const defaultName = this.currentFileName.includes('.')
        ? this.currentFileName
        : `${this.currentFileName}.${fmt}`;
      const chosenPath = await saveFileDialog(defaultName);
      if (chosenPath) {
        await saveChemicalFile(chosenPath, this.molecule, fmt);
        this.currentFilePath = chosenPath;
        const parts = chosenPath.split(/[/\\]/);
        this.currentFileName = parts[parts.length - 1] || defaultName;
        if (this.activeDoc) this.activeDoc.isDirty = false;
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
          detail: { id: this.activeDocId, title: this.currentFileName }
        }));
      }
    } catch (err) {
      console.error('Failed to save file as:', err);
    }
  }

  public async saveAll(): Promise<void> {
    for (const doc of this.documents.values()) {
      if (doc.filePath) {
        const ext = doc.fileName.split('.').pop() || 'cdxml';
        await saveChemicalFile(doc.filePath, doc.molecule, ext);
        doc.isDirty = false;
      }
    }
    this.notify();
  }

  public async exportAndSave(format: string): Promise<void> {
    try {
      const baseName = this.currentFileName.replace(/\.[^/.]+$/, '');
      const chosenPath = await saveFileDialog(`${baseName}.${format}`);
      if (chosenPath) {
        const ext = chosenPath.split('.').pop() || format;
        await saveChemicalFile(chosenPath, this.molecule, ext);
      }
    } catch (err) {
      console.error('Export failed:', err);
    }
  }

  public loadTemplate(type: string) {
    const current = this.activeDoc;
    let mol: Molecule = { atoms: [], bonds: [] };

    switch (type) {
      case 'acs':
      case 'nature':
      case 'rsc': {
        mol = JSON.parse(JSON.stringify(DEFAULT_BENZENE));
        break;
      }
      case 'reaction': {
        mol = {
          atoms: [
            { id: 1, element: 'C', pos: [180, 260], charge: 0 },
            { id: 2, element: 'O', pos: [220, 260], charge: 0 },
            { id: 3, element: 'C', pos: [380, 260], charge: 0 },
            { id: 4, element: 'O', pos: [420, 260], charge: 0 },
          ],
          bonds: [
            { id: 1, source: 1, target: 2, bond_type: 'Single' },
            { id: 2, source: 3, target: 4, bond_type: 'Double' },
          ],
          arrows: [
            { id: 1, arrow_type: 'reaction', start_pos: [260, 260], end_pos: [340, 260] }
          ]
        };
        break;
      }
    }

    if (current && !current.filePath && current.molecule.atoms.length === 0 && this.documents.size === 1) {
      current.fileName = `template_${type}.cdxml`;
      this.setMolecule(mol, true);
      window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
        detail: { id: current.id, title: current.fileName }
      }));
    } else {
      const newId = `canvas_${Date.now()}`;
      const newDoc = this.createDefaultDoc(newId, `template_${type}.cdxml`);
      newDoc.molecule = mol;
      newDoc.history = [mol];
      this.documents.set(newId, newDoc);
      this.activeDocId = newId;
      this.recordDocHistory(newId);
      this.refreshAnalysis(newId);
      this.notify();
      window.dispatchEvent(new CustomEvent('chemdraw-open-tab', {
        detail: { id: newId, title: newDoc.fileName }
      }));
    }
  }
}

export const moleculeStore = new MoleculeManager();

export function useMoleculeStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return moleculeStore.subscribe(() => {
      setTick(t => t + 1);
    });
  }, []);

  return moleculeStore;
}
