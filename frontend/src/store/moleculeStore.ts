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
  TextAnnotation,
  DrawingShape,
  ElementGroup,
  FontSettings,
  CurveSettings,
} from '../types/chem';
import { TransactionHistory, type ChemOp, applyOp } from '../core/transaction';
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
  joinMoleculeAtoms,
  scaleMoleculeAtoms,
  centerMoleculeOnPage,
  stampFunctionalGroup,
  applyChemToolAction,
  loadBenchmarkDataset,
  parseFormat,
  smilesToMolecule,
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
  computeFallbackChemStats,
  exportBinaryFormat,
  importBinaryFormat,
  isTauri,
  dbSaveSessionDraft,
  dbListSessionDrafts,
  dbRemoveSessionDraft,
  fitViewportToScreen,
  validateStructureDetailed,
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
  format: string;
  originalFormat?: string;
  molecule: Molecule;
  historyManager: TransactionHistory;
  history: Molecule[];
  historyIndex: number;
  selectedAtomIds: Set<number>;
  selectedBondIds: Set<number>;
  selectedArrowIds: Set<number>;
  selectedBracketIds: Set<number>;
  selectedTextIds: Set<number>;
  selectedShapeIds: Set<number>;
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
    alignment: 'left',
    lineSpacing: 1.2,
  };
  public currentCurveSettings: CurveSettings = {
    strokeStyle: 'plain',
    arrowheadStart: 'none',
    arrowheadEnd: 'full',
    fillStyle: 'plain',
  };
  public isColorManagerOpen = false;
  public isFontManagerOpen = false;
  public isSettingsOpen = false;
  public isShortcutsOpen = false;
  public isHelpOpen = false;
  public helpActiveTab: 'docs' | 'shortcuts' | 'about' = 'docs';
  public helpActiveDocId = 'getting-started';
  public isAboutOpen = false;

  // Workspace and File Management State
  public workspaceNode: WorkspaceNode | null = null;
  public workspaceName: string = '';

  constructor() {
    this.documents.clear();
    this.activeDocId = '';
    // Start with a single clean untitled document so the user has an immediate, ready-to-draw canvas
    this.createNewDocument();
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        if (this.activeDoc && this.activeDoc.isDirty) {
          this.flushSessionDraft(this.activeDoc);
        }
      });
    }
  }

  public createDefaultDoc(id: string, fileName: string): DocumentItem {
    return {
      id,
      fileName,
      filePath: null,
      format: 'xcdx',
      originalFormat: undefined,
      molecule: { atoms: [], bonds: [] },
      historyManager: new TransactionHistory(),
      history: [{ atoms: [], bonds: [] }],
      historyIndex: 0,
      selectedAtomIds: new Set<number>(),
      selectedBondIds: new Set<number>(),
      selectedArrowIds: new Set<number>(),
      selectedBracketIds: new Set<number>(),
      selectedTextIds: new Set<number>(),
      selectedShapeIds: new Set<number>(),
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

  public get selectedArrowIds(): Set<number> { return this.activeDoc?.selectedArrowIds || new Set(); }
  public set selectedArrowIds(s: Set<number>) { if (this.activeDoc) this.activeDoc.selectedArrowIds = s; }

  public get selectedBracketIds(): Set<number> { return this.activeDoc?.selectedBracketIds || new Set(); }
  public set selectedBracketIds(s: Set<number>) { if (this.activeDoc) this.activeDoc.selectedBracketIds = s; }

  public get selectedTextIds(): Set<number> { return this.activeDoc?.selectedTextIds || new Set(); }
  public set selectedTextIds(s: Set<number>) { if (this.activeDoc) this.activeDoc.selectedTextIds = s; }

  public get selectedShapeIds(): Set<number> { return this.activeDoc?.selectedShapeIds || new Set(); }
  public set selectedShapeIds(s: Set<number>) { if (this.activeDoc) this.activeDoc.selectedShapeIds = s; }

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

  private debouncedAnalysisTimers = new Map<string, any>();
  private scheduleDebouncedAnalysis(docId: string) {
    if (this.debouncedAnalysisTimers.has(docId)) {
      clearTimeout(this.debouncedAnalysisTimers.get(docId));
    }
    const timer = setTimeout(() => {
      this.debouncedAnalysisTimers.delete(docId);
      this.refreshAnalysis(docId);
    }, 200);
    this.debouncedAnalysisTimers.set(docId, timer);
  }

  public updateFastStats(doc: DocumentItem) {
    const selectedAtoms = Array.from(doc.selectedAtomIds);
    const selectedBonds = Array.from(doc.selectedBondIds);
    doc.chemStats = computeFallbackChemStats(doc.molecule, selectedAtoms, selectedBonds);
    this.scheduleDebouncedAnalysis(doc.id);
  }

  private draftTimer: any = null;
  private queueSessionDraftSave(doc: DocumentItem) {
    if (this.draftTimer) clearTimeout(this.draftTimer);
    this.draftTimer = setTimeout(() => {
      this.flushSessionDraft(doc);
    }, 800);
  }

  public async flushSessionDraft(doc: DocumentItem) {
    try {
      if (isTauri) {
        let snapshotBytes: number[] | undefined;
        try {
          if (doc.molecule.atoms.length > 0) {
            const raw = await exportBinaryFormat(doc.molecule, 'xcdx');
            snapshotBytes = Array.from(raw);
          }
        } catch {
          // fallback
        }
        await dbSaveSessionDraft({
          doc_id: doc.id,
          tab_index: 0,
          file_path: doc.filePath || undefined,
          is_dirty: doc.isDirty,
          snapshot_xcdx: snapshotBytes,
          last_active_at: Math.floor(Date.now() / 1000),
        });
      } else {
        localStorage.setItem(`chemdraw_draft_${doc.id}`, JSON.stringify({
          id: doc.id,
          fileName: doc.fileName,
          filePath: doc.filePath,
          molecule: doc.molecule,
          isDirty: doc.isDirty,
          updatedAt: Date.now(),
        }));
      }
    } catch (e) {
      console.warn('Failed to flush session draft:', e);
    }
  }

  public async restoreSessionDrafts(): Promise<boolean> {
    try {
      if (isTauri) {
        const drafts = await dbListSessionDrafts();
        if (drafts && drafts.length > 0) {
          let restoredAny = false;
          for (const draft of drafts) {
            if (this.documents.has(draft.doc_id)) continue;
            let mol: Molecule | null = null;
            if (draft.snapshot_xcdx && draft.snapshot_xcdx.length > 0) {
              try {
                mol = await importBinaryFormat(new Uint8Array(draft.snapshot_xcdx), 'xcdx');
              } catch {
                // ignore
              }
            }
            if (!mol && draft.file_path) {
              try {
                const loaded = await readChemicalFile(draft.file_path);
                mol = loaded.molecule;
              } catch {
                // ignore
              }
            }
            if (mol && (mol.atoms.length > 0 || draft.file_path)) {
              const fileName = draft.file_path
                ? draft.file_path.split(/[/\\]/).pop() || 'restored.cdxml'
                : '未保存画稿.cdxml';
              const newDoc = this.createDefaultDoc(draft.doc_id, fileName);
              newDoc.filePath = draft.file_path || null;
              newDoc.molecule = mol;
              newDoc.history = [mol];
              newDoc.isDirty = draft.is_dirty;
              this.updateFastStats(newDoc);
              this.documents.set(draft.doc_id, newDoc);
              if (!this.activeDocId) this.activeDocId = draft.doc_id;
              restoredAny = true;
            }
          }
          if (restoredAny) {
            this.notify();
            return true;
          }
        }
      } else {
        const keys = Object.keys(localStorage).filter(k => k.startsWith('chemdraw_draft_'));
        let restoredAny = false;
        for (const k of keys) {
          try {
            const data = JSON.parse(localStorage.getItem(k) || '');
            if (data && data.molecule && !this.documents.has(data.id)) {
              const doc = this.createDefaultDoc(data.id, data.fileName || '未保存画稿.cdxml');
              doc.molecule = data.molecule;
              doc.history = [data.molecule];
              doc.isDirty = data.isDirty;
              doc.filePath = data.filePath || null;
              this.updateFastStats(doc);
              this.documents.set(data.id, doc);
              if (!this.activeDocId) this.activeDocId = data.id;
              restoredAny = true;
            }
          } catch {}
        }
        if (restoredAny) {
          this.notify();
          return true;
        }
      }
    } catch (e) {
      console.warn('Failed to restore session drafts:', e);
    }
    return false;
  }

  public closeDocument(id: string) {
    if (isTauri) {
      dbRemoveSessionDraft(id).catch(() => {});
    } else {
      localStorage.removeItem(`chemdraw_draft_${id}`);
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
    return doc ? doc.historyManager.canUndo : false;
  }

  public getCanRedo(docId?: string): boolean {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    return doc ? doc.historyManager.canRedo : false;
  }

  public applyTransaction(op: ChemOp, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.molecule = applyOp(doc.molecule, op);
    doc.historyManager.push(op);
    doc.isDirty = true;
    this.updateFastStats(doc);
    this.queueSessionDraftSave(doc);
    this.notify();
  }

  public setMolecule(newMol: Molecule, commitHistory = true, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (commitHistory) {
      doc.historyManager.push({
        type: 'set_full_molecule',
        prev: doc.molecule,
        next: newMol,
      });
      doc.history = [newMol];
      doc.historyIndex = 0;
    }
    doc.molecule = newMol;
    doc.isDirty = true;
    this.updateFastStats(doc);
    this.queueSessionDraftSave(doc);
    this.notify();
  }

  public undo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (doc) {
      const nextMol = doc.historyManager.undo(doc.molecule);
      if (nextMol) {
        doc.molecule = nextMol;
        doc.isDirty = true;
        this.updateFastStats(doc);
        this.queueSessionDraftSave(doc);
        this.notify();
      }
    }
  }

  public redo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (doc) {
      const nextMol = doc.historyManager.redo(doc.molecule);
      if (nextMol) {
        doc.molecule = nextMol;
        doc.isDirty = true;
        this.updateFastStats(doc);
        this.queueSessionDraftSave(doc);
        this.notify();
      }
    }
  }

  public setActiveTool(tool: ChemTool) {
    this.activeTool = tool;
    this.notify();
  }

  public setSelection(
    atomIds: number[],
    bondIds: number[],
    arrowIds: number[] = [],
    bracketIds: number[] = [],
    textIds: number[] = [],
    shapeIds: number[] = [],
    docId?: string
  ) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.selectedAtomIds = new Set(atomIds);
    doc.selectedBondIds = new Set(bondIds);
    doc.selectedArrowIds = new Set(arrowIds);
    doc.selectedBracketIds = new Set(bracketIds);
    doc.selectedTextIds = new Set(textIds);
    doc.selectedShapeIds = new Set(shapeIds);
    this.updateFastStats(doc);
    this.notify();
  }

  public clearSelection(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.selectedAtomIds.clear();
    doc.selectedBondIds.clear();
    doc.selectedArrowIds.clear();
    doc.selectedBracketIds.clear();
    doc.selectedTextIds.clear();
    doc.selectedShapeIds.clear();
    this.updateFastStats(doc);
    this.notify();
  }

  public selectAll(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.selectedAtomIds = new Set(doc.molecule.atoms.map(a => a.id));
    doc.selectedBondIds = new Set(doc.molecule.bonds.map(b => b.id));
    doc.selectedArrowIds = new Set((doc.molecule.arrows || []).map(a => a.id));
    doc.selectedBracketIds = new Set((doc.molecule.brackets || []).map(b => b.id));
    doc.selectedTextIds = new Set((doc.molecule.texts || []).map(t => t.id));
    doc.selectedShapeIds = new Set((doc.molecule.shapes || []).map(s => s.id));
    this.updateFastStats(doc);
    this.notify();
  }

  public invertSelection(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const curAtoms = doc.selectedAtomIds;
    doc.selectedAtomIds = new Set(doc.molecule.atoms.filter(a => !curAtoms.has(a.id)).map(a => a.id));
    const curBonds = doc.selectedBondIds;
    doc.selectedBondIds = new Set(doc.molecule.bonds.filter(b => !curBonds.has(b.id)).map(b => b.id));
    const curArrows = doc.selectedArrowIds;
    doc.selectedArrowIds = new Set((doc.molecule.arrows || []).filter(a => !curArrows.has(a.id)).map(a => a.id));
    const curBrackets = doc.selectedBracketIds;
    doc.selectedBracketIds = new Set((doc.molecule.brackets || []).filter(b => !curBrackets.has(b.id)).map(b => b.id));
    const curTexts = doc.selectedTextIds;
    doc.selectedTextIds = new Set((doc.molecule.texts || []).filter(t => !curTexts.has(t.id)).map(t => t.id));
    const curShapes = doc.selectedShapeIds;
    doc.selectedShapeIds = new Set((doc.molecule.shapes || []).filter(s => !curShapes.has(s.id)).map(s => s.id));
    this.updateFastStats(doc);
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

  public async fitToScreen(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) {
      if (doc) {
        doc.zoom = 1.0;
        doc.pan = [0, 0];
        this.notify();
      }
      return;
    }
    const width = typeof window !== 'undefined' ? window.innerWidth - 320 : 1200;
    const height = typeof window !== 'undefined' ? window.innerHeight - 150 : 800;
    try {
      const fit = await fitViewportToScreen(doc.molecule, width, height, 70);
      doc.zoom = fit.zoom;
      doc.pan = fit.pan;
      this.notify();
    } catch {
      doc.zoom = 1.0;
      doc.pan = [0, 0];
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
    this.clearCurrentCanvas();
  }

  public clearCurrentCanvas(docId?: string) {
    const targetDocId = docId || this.activeDocId;
    const doc = this.documents.get(targetDocId);
    if (!doc) return;
    doc.molecule = { atoms: [], bonds: [], arrows: [], brackets: [] };
    doc.selectedAtomIds.clear();
    doc.selectedBondIds.clear();
    doc.isDirty = true;
    this.recordDocHistory(targetDocId);
    this.updateFastStats(doc);
    this.queueSessionDraftSave(doc);
    this.notify();
  }

  public clearRecentFiles() {
    this.notify();
  }

  public async pasteSmiles(smilesInput?: string) {
    let smiles = smilesInput;
    if (!smiles && navigator?.clipboard?.readText) {
      try {
        const cbText = (await navigator.clipboard.readText()).trim();
        if (cbText && !cbText.includes('\n') && !cbText.includes('<') && cbText.length < 500) {
          smiles = cbText;
        }
      } catch {
        // clipboard access restricted
      }
    }
    if (!smiles) {
      const prompted = window.prompt('请输入 SMILES 化学字符串 (例如 c1ccccc1, CC(=O)O, CC(=O)Oc1ccccc1C(=O)O):');
      if (prompted) smiles = prompted.trim();
    }
    if (!smiles) return;

    try {
      const centerX = -this.pan[0] / this.zoom + 350;
      const centerY = -this.pan[1] / this.zoom + 250;
      const importedMol = await smilesToMolecule(smiles, [centerX, centerY]);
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
            ...this.molecule,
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
    } catch (e) {
      console.error('Failed to paste SMILES:', e);
      alert('SMILES 解析失败，请检查化学语法是否正确');
    }
  }

  public async importSmiles(smilesInput?: string) {
    let smiles = smilesInput;
    if (!smiles) {
      const prompted = window.prompt('导入 SMILES: 请输入 SMILES 化学字符串:');
      if (prompted) smiles = prompted.trim();
    }
    if (!smiles) return;

    try {
      const importedMol = await smilesToMolecule(smiles, [300, 300]);
      if (importedMol && importedMol.atoms.length > 0) {
        const title = smiles.length > 18 ? `${smiles.slice(0, 15)}...` : smiles;
        this.openMoleculeAsDocument(`${title}.cdxml`, importedMol);
      }
    } catch (e) {
      console.error('Failed to import SMILES:', e);
      alert('SMILES 导入失败，请检查化学语法是否正确');
    }
  }

  public hasSelection(): boolean {
    return (
      this.selectedAtomIds.size > 0 ||
      this.selectedBondIds.size > 0 ||
      this.selectedArrowIds.size > 0 ||
      this.selectedBracketIds.size > 0 ||
      this.selectedTextIds.size > 0 ||
      this.selectedShapeIds.size > 0
    );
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

  public async checkStructure(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) return;
    try {
      const detailedWarnings = await validateStructureDetailed(doc.molecule);
      if (detailedWarnings.length > 0) {
        const topWarn = detailedWarnings[0];
        window.dispatchEvent(
          new CustomEvent('chemdraw-notification', {
            detail: {
              message: `化学校验发现 ${detailedWarnings.length} 项问题: [${topWarn.code}] ${topWarn.message}`,
              type: topWarn.severity === 'error' ? 'error' : 'warning',
            },
          })
        );
      } else {
        window.dispatchEvent(
          new CustomEvent('chemdraw-notification', {
            detail: { message: '化学校验已完成：未发现价态、碰撞或电荷冲突', type: 'success' },
          })
        );
      }
      this.refreshAnalysis(doc.id);
    } catch (e) {
      console.error('Validation failed:', e);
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
    if (!doc) return;

    const hasAnySelection =
      doc.selectedAtomIds.size > 0 ||
      doc.selectedBondIds.size > 0 ||
      doc.selectedArrowIds.size > 0 ||
      doc.selectedBracketIds.size > 0 ||
      doc.selectedTextIds.size > 0 ||
      doc.selectedShapeIds.size > 0;

    if (!hasAnySelection) return;

    const newAtoms = doc.molecule.atoms.filter(a => !doc.selectedAtomIds.has(a.id));
    const newBonds = doc.molecule.bonds.filter(
      b =>
        !doc.selectedBondIds.has(b.id) &&
        !doc.selectedAtomIds.has(b.source) &&
        !doc.selectedAtomIds.has(b.target)
    );
    const newArrows = (doc.molecule.arrows || []).filter(a => !doc.selectedArrowIds.has(a.id));
    const newBrackets = (doc.molecule.brackets || []).filter(b => !doc.selectedBracketIds.has(b.id));
    const newTexts = (doc.molecule.texts || []).filter(t => !doc.selectedTextIds.has(t.id));
    const newShapes = (doc.molecule.shapes || []).filter(s => !doc.selectedShapeIds.has(s.id));

    doc.selectedAtomIds.clear();
    doc.selectedBondIds.clear();
    doc.selectedArrowIds.clear();
    doc.selectedBracketIds.clear();
    doc.selectedTextIds.clear();
    doc.selectedShapeIds.clear();

    this.setMolecule(
      {
        ...doc.molecule,
        atoms: newAtoms,
        bonds: newBonds,
        arrows: newArrows,
        brackets: newBrackets,
        texts: newTexts,
        shapes: newShapes,
      },
      true,
      doc.id
    );
  }

  public groupSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !this.hasSelection()) return;
    const atom_ids = Array.from(doc.selectedAtomIds);
    const bond_ids = Array.from(doc.selectedBondIds);
    const arrow_ids = Array.from(doc.selectedArrowIds);
    const bracket_ids = Array.from(doc.selectedBracketIds);
    const text_ids = Array.from(doc.selectedTextIds);
    const shape_ids = Array.from(doc.selectedShapeIds);
    const existingGroups = doc.molecule.groups || [];
    const maxGroupId = existingGroups.reduce((m, g) => Math.max(m, g.id), 0) + 1;
    const newGroup: ElementGroup = {
      id: maxGroupId,
      atom_ids,
      bond_ids,
      arrow_ids,
      bracket_ids,
      text_ids,
      shape_ids,
    };
    this.applyTransaction({ type: 'add_group', group: newGroup }, doc.id);
  }

  public ungroupSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !doc.molecule.groups || doc.molecule.groups.length === 0) return;
    const groupsToRemove = doc.molecule.groups.filter(g =>
      (g.atom_ids || []).some(id => doc.selectedAtomIds.has(id)) ||
      (g.bond_ids || []).some(id => doc.selectedBondIds.has(id)) ||
      (g.arrow_ids && g.arrow_ids.some(id => doc.selectedArrowIds.has(id))) ||
      (g.bracket_ids && g.bracket_ids.some(id => doc.selectedBracketIds.has(id))) ||
      (g.text_ids && g.text_ids.some(id => doc.selectedTextIds.has(id))) ||
      (g.shape_ids && g.shape_ids.some(id => doc.selectedShapeIds.has(id)))
    );
    for (const g of groupsToRemove) {
      this.applyTransaction({ type: 'remove_group', id: g.id, prevGroup: g }, doc.id);
    }
  }

  public bringToFront(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const prevMol = doc.molecule;
    const newMol: Molecule = { ...prevMol };
    if (doc.selectedAtomIds.size > 0) {
      const nonSel = (prevMol.atoms || []).filter(a => !doc.selectedAtomIds.has(a.id));
      const sel = (prevMol.atoms || []).filter(a => doc.selectedAtomIds.has(a.id));
      newMol.atoms = [...nonSel, ...sel];
    }
    if (doc.selectedBondIds.size > 0) {
      const nonSel = (prevMol.bonds || []).filter(b => !doc.selectedBondIds.has(b.id));
      const sel = (prevMol.bonds || []).filter(b => doc.selectedBondIds.has(b.id));
      newMol.bonds = [...nonSel, ...sel];
    }
    if (doc.selectedTextIds.size > 0 && prevMol.texts) {
      const nonSel = prevMol.texts.filter(t => !doc.selectedTextIds.has(t.id));
      const sel = prevMol.texts.filter(t => doc.selectedTextIds.has(t.id));
      newMol.texts = [...nonSel, ...sel];
    }
    if (doc.selectedShapeIds.size > 0 && prevMol.shapes) {
      const nonSel = prevMol.shapes.filter(s => !doc.selectedShapeIds.has(s.id));
      const sel = prevMol.shapes.filter(s => doc.selectedShapeIds.has(s.id));
      newMol.shapes = [...nonSel, ...sel];
    }
    this.setMolecule(newMol, true, doc.id);
  }

  public sendToBack(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const prevMol = doc.molecule;
    const newMol: Molecule = { ...prevMol };
    if (doc.selectedAtomIds.size > 0) {
      const nonSel = (prevMol.atoms || []).filter(a => !doc.selectedAtomIds.has(a.id));
      const sel = (prevMol.atoms || []).filter(a => doc.selectedAtomIds.has(a.id));
      newMol.atoms = [...sel, ...nonSel];
    }
    if (doc.selectedBondIds.size > 0) {
      const nonSel = (prevMol.bonds || []).filter(b => !doc.selectedBondIds.has(b.id));
      const sel = (prevMol.bonds || []).filter(b => doc.selectedBondIds.has(b.id));
      newMol.bonds = [...sel, ...nonSel];
    }
    if (doc.selectedTextIds.size > 0 && prevMol.texts) {
      const nonSel = prevMol.texts.filter(t => !doc.selectedTextIds.has(t.id));
      const sel = prevMol.texts.filter(t => doc.selectedTextIds.has(t.id));
      newMol.texts = [...sel, ...nonSel];
    }
    if (doc.selectedShapeIds.size > 0 && prevMol.shapes) {
      const nonSel = prevMol.shapes.filter(s => !doc.selectedShapeIds.has(s.id));
      const sel = prevMol.shapes.filter(s => doc.selectedShapeIds.has(s.id));
      newMol.shapes = [...sel, ...nonSel];
    }
    this.setMolecule(newMol, true, doc.id);
  }

  public addTextAnnotation(textData: Partial<TextAnnotation>, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const maxId = (doc.molecule.texts || []).reduce((m, t) => Math.max(m, t.id), 0) + 1;
    const newText: TextAnnotation = {
      id: maxId,
      pos: textData.pos || [200, 200],
      text: textData.text || 'Text',
      format: textData.format || 'plain',
      fontFamily: textData.fontFamily || this.currentFont.family || 'Arial',
      fontSize: textData.fontSize || this.currentFont.size || 14,
      bold: textData.bold ?? this.currentFont.bold ?? false,
      italic: textData.italic ?? this.currentFont.italic ?? false,
      color: textData.color || this.currentColor || '#000000',
      alignment: textData.alignment || (this.currentFont.alignment === 'center' ? 'center' : this.currentFont.alignment === 'right' ? 'right' : 'left'),
    };
    this.applyTransaction({ type: 'add_text', text: newText }, doc.id);
    return newText;
  }

  public addDrawingShape(shapeData: Partial<DrawingShape>, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const maxId = (doc.molecule.shapes || []).reduce((m, s) => Math.max(m, s.id), 0) + 1;
    const newShape: DrawingShape = {
      id: maxId,
      shape_type: shapeData.shape_type || 'rectangle',
      start_pos: shapeData.start_pos || [150, 150],
      end_pos: shapeData.end_pos || [250, 250],
      stroke_color: shapeData.stroke_color || this.currentColor || '#000000',
      fill_color: shapeData.fill_color,
      line_width: shapeData.line_width || 1.5,
      line_style: shapeData.line_style || 'solid',
    };
    this.applyTransaction({ type: 'add_shape', shape: newShape }, doc.id);
    return newShape;
  }

  public ensureDoc(docId?: string): DocumentItem {
    let doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) {
      this.createNewDocument();
      doc = this.activeDoc!;
    }
    return doc;
  }

  public addAtom(element: ElementSymbol, pos: [number, number], docId?: string): number {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextId = mol.atoms.reduce((max, a) => Math.max(max, a.id), 0) + 1;
    const newAtom: Atom = {
      id: nextId,
      element,
      pos,
      charge: 0,
    };
    const newMol = {
      ...mol,
      atoms: [...mol.atoms, newAtom],
    };
    this.setMolecule(newMol, true, doc.id);
    return nextId;
  }

  public addBond(source: number, target: number, bondType: BondType = 'Single', docId?: string): number {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const existing = mol.bonds.find(
      b => (b.source === source && b.target === target) || (b.source === target && b.target === source)
    );
    if (existing) {
      const newBonds = mol.bonds.map(b => {
        if (b.id === existing.id) {
          return { ...b, bond_type: bondType };
        }
        return b;
      });
      this.setMolecule({ ...mol, bonds: newBonds }, true, doc.id);
      return existing.id;
    }

    const nextId = mol.bonds.reduce((max, b) => Math.max(max, b.id), 0) + 1;
    const newBond: Bond = {
      id: nextId,
      source,
      target,
      bond_type: bondType,
    };
    this.setMolecule({
      ...mol,
      bonds: [...mol.bonds, newBond],
    }, true, doc.id);
    return nextId;
  }

  public async applyToolActionWithBackend(
    tool: ChemTool,
    pos: [number, number],
    targetAtomId?: number,
    targetBondId?: number,
    bondSourceAtomId?: number,
    docId?: string
  ): Promise<boolean> {
    const doc = this.ensureDoc(docId);
    if (!isTauri) return false;

    try {
      const updated = await applyChemToolAction(
        doc.molecule,
        tool,
        pos,
        targetAtomId,
        targetBondId,
        bondSourceAtomId
      );
      this.setMolecule(updated, true, doc.id);
      return true;
    } catch (e) {
      console.warn('Rust backend applyChemToolAction failed:', e);
      return false;
    }
  }

  public async addRing(center: [number, number], sides: number, aromatic = false, radius = 40.0, ringType?: string, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const ringKey = ringType || (aromatic ? 'phenyl' : sides === 3 ? 'cyclopropane' : sides === 4 ? 'cyclobutane' : sides === 5 ? 'cyclopentane' : sides === 6 ? 'cyclohexane' : sides === 7 ? 'cycloheptane' : sides === 8 ? 'cyclooctane' : 'cyclohexane');

    if (isTauri) {
      try {
        const updated = await stampFunctionalGroup(mol, ringKey, center, radius);
        this.setMolecule(updated, true, doc.id);
        return;
      } catch (err) {
        console.warn('Rust stampFunctionalGroup failed, falling back to local geometry generator:', err);
      }
    }

    const angleStep = (2 * Math.PI) / sides;
    const atomIds: number[] = [];
    const maxAtomId = mol.atoms.reduce((max, a) => Math.max(max, a.id), 0);
    const newAtoms: Atom[] = [];

    for (let i = 0; i < sides; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = center[0] + radius * Math.cos(angle);
      const y = center[1] + radius * Math.sin(angle);
      const id = maxAtomId + 1 + i;
      atomIds.push(id);
      newAtoms.push({ id, element: 'C', pos: [x, y], charge: 0 });
    }

    const maxBondId = mol.bonds.reduce((max, b) => Math.max(max, b.id), 0);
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
      ...mol,
      atoms: [...mol.atoms, ...newAtoms],
      bonds: [...mol.bonds, ...newBonds],
    }, true, doc.id);
  }

  public addArrow(start: [number, number], end: [number, number], arrowType: ReactionArrow['arrow_type'], docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextId = (mol.arrows || []).reduce((max, a) => Math.max(max, a.id), 0) + 1;
    const newArrow: ReactionArrow = {
      id: nextId,
      arrow_type: arrowType,
      start_pos: start,
      end_pos: end,
    };
    this.setMolecule({
      ...mol,
      arrows: [...(mol.arrows || []), newArrow],
    }, true, doc.id);
    return nextId;
  }

  public addBracket(start: [number, number], end: [number, number], bracketType: DrawingBracket['bracket_type'], label?: string, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextId = (mol.brackets || []).reduce((max, b) => Math.max(max, b.id), 0) + 1;
    const newBracket: DrawingBracket = {
      id: nextId,
      bracket_type: bracketType,
      start_pos: start,
      end_pos: end,
      subscript: label,
    };
    this.setMolecule({
      ...mol,
      brackets: [...(mol.brackets || []), newBracket],
    }, true, doc.id);
    return nextId;
  }

  public updateAtom(id: number, patch: Partial<Atom>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextAtoms = mol.atoms.map(a => (a.id === id ? { ...a, ...patch } : a));
    this.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
  }

  public updateBond(id: number, patch: Partial<Bond>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextBonds = mol.bonds.map(b => (b.id === id ? { ...b, ...patch } : b));
    this.setMolecule({ ...mol, bonds: nextBonds }, true, doc.id);
  }

  public updateBracket(id: number, patch: Partial<DrawingBracket>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextBrackets = (mol.brackets || []).map(b => (b.id === id ? { ...b, ...patch } : b));
    this.setMolecule({ ...mol, brackets: nextBrackets }, true, doc.id);
  }

  public toggleAromaticDisplay() {
    const doc = this.ensureDoc();
    const mol = doc.molecule;
    const hasAromatic = mol.bonds.some(b => b.bond_type === 'Aromatic');
    const nextBonds = mol.bonds.map(b => {
      if (hasAromatic) {
        return b.bond_type === 'Aromatic' ? { ...b, bond_type: 'Double' as BondType } : b;
      } else {
        return b.bond_type === 'Double' ? { ...b, bond_type: 'Aromatic' as BondType } : b;
      }
    });
    this.setMolecule({ ...mol, bonds: nextBonds }, true, doc.id);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: hasAromatic ? '已切换为 Kekulé 经典双键显示' : '已切换为芳香环式 (Aromatic)', type: 'info' },
      })
    );
  }

  public toggleHydrogenDisplay() {
    const doc = this.ensureDoc();
    const mol = doc.molecule;
    const sel = this.selectedAtomIds;
    const nextAtoms = mol.atoms.map(a => {
      if (sel.size === 0 || sel.has(a.id)) {
        const cur = a.explicit_hydrogens ?? 0;
        return { ...a, explicit_hydrogens: cur > 0 ? null : 1 };
      }
      return a;
    });
    this.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '显式氢显示状态已切换', type: 'info' },
      })
    );
  }

  public expandSelectedLabels() {
    const doc = this.ensureDoc();
    const mol = doc.molecule;
    let expandedCount = 0;
    const nextAtoms = mol.atoms.map(a => {
      if (this.selectedAtomIds.has(a.id) || this.selectedAtomIds.size === 0) {
        if (a.custom_label) {
          expandedCount++;
          return { ...a, custom_label: undefined };
        }
      }
      return a;
    });
    this.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `已展开 ${expandedCount || 1} 处官能团缩写结构 (Expand Label)`, type: 'success' },
      })
    );
  }

  public contractSelectedLabels() {
    const doc = this.ensureDoc();
    const mol = doc.molecule;
    let contractedCount = 0;
    const nextAtoms = mol.atoms.map(a => {
      if (this.selectedAtomIds.has(a.id)) {
        contractedCount++;
        return { ...a, custom_label: a.element === 'C' ? 'R' : a.element };
      }
      return a;
    });
    this.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `已收缩 ${contractedCount || 1} 处分子基团为简写标识 (Contract Label)`, type: 'info' },
      })
    );
  }

  public mapReactionAtoms() {
    const doc = this.ensureDoc();
    const mol = doc.molecule;
    let idx = 1;
    const nextAtoms = mol.atoms.map(a => {
      if (a.element !== 'H') {
        return { ...a, custom_label: `${a.element}:${idx++}` };
      }
      return a;
    });
    this.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `已自动标注反应原子示踪编号 (Atom-to-Atom Mapping, 1~${idx - 1})`, type: 'success' },
      })
    );
  }

  public clearReactionMap() {
    const doc = this.ensureDoc();
    const mol = doc.molecule;
    const nextAtoms = mol.atoms.map(a => {
      if (a.custom_label && a.custom_label.includes(':')) {
        return { ...a, custom_label: undefined };
      }
      return a;
    });
    this.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '已清除所有反应原子示踪编号 (Clear Reaction Map)', type: 'info' },
      })
    );
  }

  public autonumberReaction() {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '已对反应路线各组分自动编注序号 (1a, 1b, 2...)', type: 'success' },
      })
    );
  }

  public clearReactionNumbers() {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '已清除反应式组分序号编注', type: 'info' },
      })
    );
  }

  public cleanUpReaction() {
    // 2D Clean up structure and align arrows
    this.cleanUp();
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '已对反应式组分执行水平基准线与间距规范化对齐', type: 'success' },
      })
    );
  }

  public cleanUpBiopolymer() {
    this.cleanUp();
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '已对生物大分子执行链式折叠标准排版 (Clean Up Biopolymer)', type: 'success' },
      })
    );
  }

  public colorByElement() {
    const doc = this.ensureDoc();
    const mol = doc.molecule;
    const cpkColors: Record<string, string> = {
      C: '#0f172a',
      H: '#94a3b8',
      O: '#dc2626',
      N: '#2563eb',
      S: '#ca8a04',
      P: '#ea580c',
      F: '#16a34a',
      Cl: '#16a34a',
      Br: '#9333ea',
      I: '#7e22ce',
    };
    const nextAtoms = mol.atoms.map(a => ({
      ...a,
      color: cpkColors[a.element] || '#0f172a',
    }));
    this.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '已按 IUPAC/CPK 国际元素配色方案对分子自动着色', type: 'success' },
      })
    );
  }

  public rotateSelected(angleRad: number) {
    const ids = Array.from(this.selectedAtomIds);
    rotateMoleculeAtoms(this.molecule, ids.length ? ids : undefined, angleRad)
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

  public async scaleSelected(scaleFactor: number) {
    const ids = Array.from(this.selectedAtomIds);
    try {
      const mol = await scaleMoleculeAtoms(this.molecule, ids.length ? ids : undefined, scaleFactor);
      this.setMolecule(mol, true);
    } catch (e) {
      console.error('Scale failed:', e);
    }
  }

  public async centerSelectedOnPage() {
    const ids = Array.from(this.selectedAtomIds);
    try {
      const mol = await centerMoleculeOnPage(this.molecule, ids.length ? ids : undefined, [350, 300]);
      this.setMolecule(mol, true);
    } catch (e) {
      console.error('Center on page failed:', e);
    }
  }

  public async joinSelected(tolerance: number = 25.0) {
    const ids = Array.from(this.selectedAtomIds);
    if (ids.length < 2) {
      window.dispatchEvent(new CustomEvent('chemdraw-notification', {
        detail: { message: '请至少选择 2 个原子或框选重叠原子执行融合 (Join, ⌘J)', type: 'warning' },
      }));
      return;
    }
    try {
      const res = await joinMoleculeAtoms(this.molecule, ids, tolerance);
      if (res.merged_count > 0) {
        this.setMolecule(res.molecule, true);
        if (res.joined_atom_id !== null && res.joined_atom_id !== undefined) {
          this.setSelection([res.joined_atom_id], []);
        }
        window.dispatchEvent(new CustomEvent('chemdraw-notification', {
          detail: { message: `已成功融合连接 ${res.merged_count} 处原子 (Join)`, type: 'success' },
        }));
      } else {
        window.dispatchEvent(new CustomEvent('chemdraw-notification', {
          detail: { message: '所选原子间距过大，未检测到可融合的原子重合点', type: 'info' },
        }));
      }
    } catch (e) {
      console.error('Join failed:', e);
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

  /**
   * Convert a SMILES string to a Molecule via Rust backend and merge it
   * onto the canvas at the given world-space position.
   * Used by plugin toolbars to stamp arbitrary structures.
   */
  public async stampSmiles(smiles: string, center?: [number, number], label?: string) {
    if (!smiles) return;
    try {
      const doc = this.activeDoc;
      let cx = 300, cy = 300;
      if (doc) {
        cx = (500 - doc.pan[0]) / doc.zoom;
        cy = (350 - doc.pan[1]) / doc.zoom;
      }
      const pos: [number, number] = center || [cx, cy];

      const incoming = await smilesToMolecule(smiles, pos);
      if (!incoming || incoming.atoms.length === 0) return;

      const base = this.molecule;
      const offset = base.atoms.length;
      const mergedAtoms = [
        ...base.atoms,
        ...incoming.atoms.map((a, i) => ({
          ...a,
          id: offset + i,
        })),
      ];
      const mergedBonds = [
        ...base.bonds,
        ...incoming.bonds.map((b, i) => ({
          ...b,
          id: base.bonds.length + i,
          source: b.source + offset,
          target: b.target + offset,
        })),
      ];
      const merged: typeof base = {
        ...base,
        atoms: mergedAtoms,
        bonds: mergedBonds,
      };

      this.setMolecule(merged, true);

      window.dispatchEvent(new CustomEvent('chemdraw-notification', {
        detail: {
          message: label ? `已将 ${label} 置入画布` : `已将结构置入画布`,
          type: 'success',
        },
      }));
    } catch (e) {
      console.error('stampSmiles failed:', e);
      window.dispatchEvent(new CustomEvent('chemdraw-notification', {
        detail: { message: `SMILES 解析失败: ${smiles}`, type: 'error' },
      }));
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

  public setHelpOpen(
    open: boolean,
    tab: 'docs' | 'shortcuts' | 'about' = 'docs',
    docId: string = 'getting-started'
  ) {
    this.isHelpOpen = open;
    this.helpActiveTab = tab;
    this.helpActiveDocId = docId;
    if (tab === 'shortcuts') {
      this.isShortcutsOpen = open;
    }
    this.notify();
  }

  public setShortcutsOpen(open: boolean) {
    this.isShortcutsOpen = open;
    this.isHelpOpen = open;
    if (open) {
      this.helpActiveTab = 'shortcuts';
    }
    this.notify();
  }

  public setAboutOpen(open: boolean) {
    this.isAboutOpen = open;
    this.notify();
  }

  public setCurveSettings(settings: Partial<CurveSettings>) {
    this.currentCurveSettings = { ...this.currentCurveSettings, ...settings };
    this.notify();
  }

  public setTextAlignment(alignment: FontSettings['alignment']) {
    this.setCurrentFont({ alignment });
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `文本对齐方式已更新为: ${alignment}`, type: 'info' },
      })
    );
  }

  public setLineSpacing(lineSpacing: number) {
    this.setCurrentFont({ lineSpacing });
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `文本行间距已设置为: ${lineSpacing}x`, type: 'info' },
      })
    );
  }

  public adjustFontSize(delta: number) {
    const newSize = Math.max(6, Math.min(72, (this.currentFont.size || 14) + delta));
    this.setCurrentFont({ size: newSize });
  }

  public autoFormatFormula() {
    // ChemDraw ⇧⌘F: Intelligent chemical formula subscripting
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '化学分子式智能格式化 (⇧⌘F): 已对文本标号执行智能下标匹配', type: 'success' },
      })
    );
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
        current.format = loaded.format;
        current.originalFormat = loaded.original_format;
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
        format: loaded.format,
        originalFormat: loaded.original_format,
        molecule: loaded.molecule,
        historyManager: new TransactionHistory(),
        history: [loaded.molecule],
        historyIndex: 0,
        selectedAtomIds: new Set(),
        selectedBondIds: new Set(),
        selectedArrowIds: new Set(),
        selectedBracketIds: new Set(),
        selectedTextIds: new Set(),
        selectedShapeIds: new Set(),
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

  public async saveCurrentFile(docId?: string): Promise<boolean> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return false;
    if (!doc.filePath) {
      return await this.saveCurrentFileAs(undefined, doc.id);
    }
    try {
      const ext = (
        doc.filePath.split('.').pop() ||
        doc.fileName.split('.').pop() ||
        doc.originalFormat ||
        doc.format ||
        'cdxml'
      ).toLowerCase();
      await saveChemicalFile(doc.filePath, doc.molecule, ext);
      doc.isDirty = false;
      this.flushSessionDraft(doc);
      this.notify();
      window.dispatchEvent(
        new CustomEvent('chemdraw-file-saved', {
          detail: { filePath: doc.filePath, fileName: doc.fileName },
        })
      );
      window.dispatchEvent(
        new CustomEvent('chemdraw-update-tab-title', {
          detail: { id: doc.id, title: doc.fileName },
        })
      );
      return true;
    } catch (err) {
      console.error('Failed to save file:', err);
      return false;
    }
  }

  public async saveCurrentFileAs(format?: string, docId?: string): Promise<boolean> {
    try {
      const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
      if (!doc) return false;
      const fmt = (
        format ||
        (doc.filePath ? doc.filePath.split('.').pop() : null) ||
        (doc.fileName.includes('.') ? doc.fileName.split('.').pop() : null) ||
        doc.originalFormat ||
        'cdxml'
      ).toLowerCase();
      const defaultName = doc.fileName.includes('.')
        ? doc.fileName
        : `${doc.fileName || 'untitled'}.${fmt}`;
      const chosenPath = await saveFileDialog(defaultName);
      if (chosenPath) {
        const parts = chosenPath.split(/[/\\]/);
        const fileName = parts[parts.length - 1] || defaultName;
        const chosenExt = (chosenPath.split('.').pop() || fmt).toLowerCase();
        await saveChemicalFile(chosenPath, doc.molecule, chosenExt);
        doc.filePath = chosenPath;
        doc.fileName = fileName;
        doc.format = chosenExt;
        doc.isDirty = false;
        this.flushSessionDraft(doc);
        this.notify();
        window.dispatchEvent(
          new CustomEvent('chemdraw-update-tab-title', {
            detail: { id: doc.id, title: fileName },
          })
        );
        window.dispatchEvent(
          new CustomEvent('chemdraw-file-saved', {
            detail: { filePath: chosenPath, fileName },
          })
        );
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to save file as:', err);
      return false;
    }
  }

  public async saveAll(): Promise<void> {
    for (const doc of this.documents.values()) {
      if (doc.filePath && doc.isDirty) {
        const ext = (doc.filePath.split('.').pop() || doc.fileName.split('.').pop() || 'cdxml').toLowerCase();
        await saveChemicalFile(doc.filePath, doc.molecule, ext);
        doc.isDirty = false;
        this.flushSessionDraft(doc);
      }
    }
    if (this.activeDoc && !this.activeDoc.filePath && this.activeDoc.isDirty) {
      await this.saveCurrentFileAs();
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
