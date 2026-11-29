import { t } from '../i18n';
import { useState, useEffect } from 'react';
import { notificationService } from '../services/notificationService';
import type {
  Atom,
  Bond,
  ChemTool,
  Molecule,
  BondType,
  ElementSymbol,
  ReactionArrow,
  DrawingBracket,
  TextAnnotation,
  DrawingShape,
  FontSettings,
  CurveSettings,
  ChemicalStyle,
  JournalPreset,
  PageSetupConfig,
  DocumentMetadata,
} from '../types/chem';
import { DEFAULT_CHEMICAL_STYLE, DEFAULT_PAGE_SETUP } from '../types/chem';
import { TransactionHistory, type ChemOp, applyOp } from '@/core';
import {
  openFolderDialog,
  openFileDialog,
  saveFileDialog,
  readWorkspaceDirectory,
  readChemicalFile,
  saveChemicalFile,
  saveTextFile,
  type WorkspaceNode,
  exportBinaryFormat,
  importBinaryFormat,
  isTauri,
  dbSaveSessionDraft,
  dbListSessionDrafts,
  dbRemoveSessionDraft,
  dbClearRecentDocuments,
  dbListRecentDocuments,
  type DocumentIndexRecord,
  openStationeryDialog,
  scanStationeryDirectories,
  loadStationeryFile,
  openStationeryFolder,
  type StationerySummary,
  docOpen,
  docPromoteToCad,
  type DocumentCapability,
  docClose,
  docGet,
  docApplyOp,
  docSetMolecule,
  docUndoSession,
  docRedoSession,
  docSelectAtPoint,
  docSelectInRect,
  docSelectInPolygon,
  docTranslateSelection,
  docTransformSelection,
  docStampCdxmlTemplate,
  type SelectionResultDto,
  docCleanUp,
  docAlignSelected,
  docDistributeSelected,
  docCalculateProperties,
  docCalculatePhysicalProps,
  docValidateStructure,
  docGenerate3D,
  docExportSelectionClipboard,
  docCutSelected,
  docPasteText,
  docApplyRingTool,
  docGetStructurePreview,
  docApplyStructureTool,
  type RingTargetDto,
  type StructureTargetDto,
  type StructurePreviewDto,
  type StationeryFileResult,
  scanSampleFiles,
  openSamplesFolder,
  type SampleSummary,
  renderCdxmlNativeImage,
  renderMoleculeNativeImage,
} from '../api';
import { STATIONERY_OFFICIAL_PRESETS } from '../types/chem';
import { getChemicalSampleById, OFFICIAL_CHEMICAL_SAMPLES } from '../plugin/samples/chemicalSamples';
import { DEFAULT_MARKDOWN_TEMPLATE } from '../components/markdown';

export interface NativeCdxmlRenderState {
  imageBitmap: ImageBitmap;
  bounds: [number, number, number, number];
  pageBounds: [number, number, number, number];
}

export type TabLifecycleState = 'Resumed' | 'Paused' | 'Hibernated';

export interface DocumentItem {
  id: string;
  fileName: string;
  filePath: string | null;
  format: string;
  originalFormat?: string;
  capability?: DocumentCapability;
  surfaceKind?: 'canvas' | 'markdown';
  tabLifecycleState?: TabLifecycleState;
  cdxmlContent?: string;
  initialCdxmlContent?: string;
  nativeRenderResult?: NativeCdxmlRenderState;
  markdownContent?: string;
  markdownMode?: 'split' | 'edit' | 'preview';
  molecule: Molecule;
  initialMolecule?: Molecule;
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
  pluginData?: Record<string, unknown>;
  style: ChemicalStyle;
  pageSetup: PageSetupConfig;
  metadata: DocumentMetadata;
}

async function dispatchWasmAction(action: string): Promise<boolean> {
  try {
    const { executeWasmAction } = await import('../plugin/wasmDispatcher');
    return await executeWasmAction(action);
  } catch (err) {
    console.warn('dispatchWasmAction failed:', err);
    return false;
  }
}

export interface ActiveTemplateState {
  id?: string;
  molecule: Molecule;
  name: string;
  category?: string;
  cdxml?: string;
  previewSvg?: string;
  isFigure?: boolean;
}

/**
 * Pure 2D CAD Document & Workspace State Machine.
 * Generic CAD state (graph primitives, selection, viewport, history, multi-tab files).
 * Completely decoupled from domain-specific chemistry algorithms.
 */
export class DocumentManager {
  private listeners = new Set<() => void>();
  public revision = 0;

  // Multi-document tab state
  public documents: Map<string, DocumentItem> = new Map();
  public activeDocId: string = '';
  public untitledCounter = 0;

  public activeTool: ChemTool = 'marquee';
  public activeTemplate: ActiveTemplateState | null = null;

  // CAD Visual Styling & Modal State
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
  public systemFonts: string[] = [];
  public isSettingsOpen = false;
  public isShortcutsOpen = false;
  public isHelpOpen = false;
  public helpActiveTab: 'docs' | 'shortcuts' | 'about' = 'docs';
  public helpActiveDocId = 'getting-started';
  public isAboutOpen = false;
  public isDocumentSettingsOpen = false;
  public isDocumentPropertiesOpen = false;
  public isPageSetupOpen = false;

  // Recent documents
  public recentDocuments: DocumentIndexRecord[] = [];

  // Scanned stationery presets & custom disk templates
  public stationeryList: StationerySummary[] = [];
  public samplesList: SampleSummary[] = [];

  // CAD Constraint Parameters (-1 indicates OFF/free mode; > 0 indicates active multiplier/degrees)
  public fixed_length: number = 1.0;
  public fixed_angle: number = 30.0;

  // Workspace filesystem state
  public workspaceNode: WorkspaceNode | null = null;
  public workspaceName: string = '';

  constructor() {
    this.documents.clear();
    this.activeDocId = '';
    this.createNewDocument();
    this.refreshRecentDocuments();
    this.refreshStationery();
    this.refreshSamples();
    this.loadSystemFonts();
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        if (this.activeDoc && this.activeDoc.isDirty) {
          this.flushSessionDraft(this.activeDoc);
        }
      });
      window.addEventListener('chemdraw-doc-tab-selected', (e: Event) => {
        const id = (e as CustomEvent<string>).detail;
        if (id && this.documents.has(id) && this.activeDocId !== id) {
          this.setActiveDocument(id);
        }
      });
      window.addEventListener('chemdraw-tab-closed-from-ui', (e: Event) => {
        const id = (e as CustomEvent<string>).detail;
        if (id && this.documents.has(id)) {
          this.closeDocument(id);
        }
      });
    }
  }

  public createDefaultDoc(id: string, fileName: string): DocumentItem {
    const isMd = fileName.endsWith('.md') || fileName.endsWith('.markdown');
    return {
      id,
      fileName,
      filePath: null,
      format: isMd ? 'markdown' : 'xcdx',
      originalFormat: undefined,
      capability: 'CadFull',
      surfaceKind: isMd ? 'markdown' : 'canvas',
      markdownContent: isMd ? DEFAULT_MARKDOWN_TEMPLATE : undefined,
      markdownMode: 'split',
      molecule: { atoms: [], bonds: [] },
      initialMolecule: { atoms: [], bonds: [] },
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
      pluginData: {},
      style: { ...DEFAULT_CHEMICAL_STYLE },
      pageSetup: { ...DEFAULT_PAGE_SETUP },
      metadata: {
        title: fileName,
        author: 'ChemDraw-RS Author',
        organization: '',
        comments: '',
        keywords: [],
        created_at: Date.now(),
        updated_at: Date.now(),
        custom_properties: {},
      },
    };
  }

  public get activeDoc(): DocumentItem | null {
    if (!this.activeDocId) return null;
    return this.documents.get(this.activeDocId) || null;
  }

  public get molecule(): Molecule {
    return this.activeDoc?.molecule || { atoms: [], bonds: [] };
  }
  public set molecule(m: Molecule) {
    if (this.activeDoc) this.activeDoc.molecule = m;
  }

  public get currentFileName(): string {
    return this.activeDoc?.fileName || '';
  }
  public set currentFileName(n: string) {
    if (this.activeDoc) this.activeDoc.fileName = n;
  }

  public get currentFilePath(): string | null {
    return this.activeDoc?.filePath || null;
  }
  public set currentFilePath(p: string | null) {
    if (this.activeDoc) this.activeDoc.filePath = p;
  }

  public get selectedAtomIds(): Set<number> {
    return this.activeDoc?.selectedAtomIds || new Set();
  }
  public set selectedAtomIds(s: Set<number>) {
    if (this.activeDoc) this.activeDoc.selectedAtomIds = s;
  }

  public get selectedBondIds(): Set<number> {
    return this.activeDoc?.selectedBondIds || new Set();
  }
  public set selectedBondIds(s: Set<number>) {
    if (this.activeDoc) this.activeDoc.selectedBondIds = s;
  }

  public get selectedArrowIds(): Set<number> {
    return this.activeDoc?.selectedArrowIds || new Set();
  }
  public set selectedArrowIds(s: Set<number>) {
    if (this.activeDoc) this.activeDoc.selectedArrowIds = s;
  }

  public get selectedBracketIds(): Set<number> {
    return this.activeDoc?.selectedBracketIds || new Set();
  }
  public set selectedBracketIds(s: Set<number>) {
    if (this.activeDoc) this.activeDoc.selectedBracketIds = s;
  }

  public get selectedTextIds(): Set<number> {
    return this.activeDoc?.selectedTextIds || new Set();
  }
  public set selectedTextIds(s: Set<number>) {
    if (this.activeDoc) this.activeDoc.selectedTextIds = s;
  }

  public get selectedShapeIds(): Set<number> {
    return this.activeDoc?.selectedShapeIds || new Set();
  }
  public set selectedShapeIds(s: Set<number>) {
    if (this.activeDoc) this.activeDoc.selectedShapeIds = s;
  }

  public get hoveredAtomId(): number | null {
    return this.activeDoc?.hoveredAtomId || null;
  }
  public set hoveredAtomId(h: number | null) {
    if (this.activeDoc) this.activeDoc.hoveredAtomId = h;
  }

  public get hoveredBondId(): number | null {
    return this.activeDoc?.hoveredBondId || null;
  }
  public set hoveredBondId(h: number | null) {
    if (this.activeDoc) this.activeDoc.hoveredBondId = h;
  }

  public get pan(): [number, number] {
    return this.activeDoc?.pan || [0, 0];
  }
  public set pan(p: [number, number]) {
    if (this.activeDoc) this.activeDoc.pan = p;
  }

  public get zoom(): number {
    return this.activeDoc?.zoom ?? 1.0;
  }
  public set zoom(z: number) {
    if (this.activeDoc) this.activeDoc.zoom = z;
  }

  public get history(): Molecule[] {
    return this.activeDoc?.history || [];
  }
  public set history(h: Molecule[]) {
    if (this.activeDoc) this.activeDoc.history = h;
  }

  public get historyIndex(): number {
    return this.activeDoc?.historyIndex || 0;
  }
  public set historyIndex(i: number) {
    if (this.activeDoc) this.activeDoc.historyIndex = i;
  }

  public getAllDocuments(): DocumentItem[] {
    return Array.from(this.documents.values());
  }

  public getDocument(id: string): DocumentItem | undefined {
    return this.documents.get(id);
  }

  public docHistory: string[] = [];
  public docHistoryIndex = -1;

  private recordDocHistory(id: string) {
    if (this.docHistoryIndex < this.docHistory.length - 1) {
      this.docHistory = this.docHistory.slice(0, this.docHistoryIndex + 1);
    }
    this.docHistory.push(id);
    this.docHistoryIndex = this.docHistory.length - 1;
  }

  public canNavigateBack(): boolean {
    return this.docHistoryIndex > 0;
  }

  public canNavigateForward(): boolean {
    return this.docHistoryIndex < this.docHistory.length - 1;
  }

  public navigateBack(): void {
    if (this.canNavigateBack()) {
      this.docHistoryIndex--;
      const prevId = this.docHistory[this.docHistoryIndex];
      if (this.documents.has(prevId)) {
        this.activeDocId = prevId;
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: prevId }));
      }
    }
  }

  public navigateForward(): void {
    if (this.canNavigateForward()) {
      this.docHistoryIndex++;
      const nextId = this.docHistory[this.docHistoryIndex];
      if (this.documents.has(nextId)) {
        this.activeDocId = nextId;
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: nextId }));
      }
    }
  }

  public navigateDocBack() { this.navigateBack(); }
  public canNavigateDocBack() { return this.canNavigateBack(); }
  public navigateDocForward() { this.navigateForward(); }
  public canNavigateDocForward() { return this.canNavigateForward(); }

  public setActiveDocument(id: string) {
    if (this.documents.has(id)) {
      if (this.activeDocId !== id) {
        this.activeDocId = id;
        for (const [dId, doc] of this.documents) {
          doc.tabLifecycleState = dId === id ? 'Resumed' : 'Paused';
        }
        this.recordDocHistory(id);
        this.notify();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: id }));
          window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: id }));
        }
      } else if (this.docHistoryIndex === -1 || this.docHistory[this.docHistoryIndex] !== id) {
        this.recordDocHistory(id);
      }
    }
  }

  private draftTimer: ReturnType<typeof setTimeout> | null = null;
  private queueSessionDraftSave(doc: DocumentItem) {
    if (this.draftTimer) clearTimeout(this.draftTimer);
    this.draftTimer = setTimeout(() => {
      this.flushSessionDraft(doc);
    }, 800);
  }

  private rasterDebounceTimer: ReturnType<typeof setTimeout> | null = null;
  public async refreshNativeRaster(docId?: string, immediate = false): Promise<void> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    if (doc.surfaceKind === 'markdown') return;

    const doRender = async () => {
      try {
        const mol = doc.molecule;
        if (!mol) return;
        const hasElements = mol.atoms.length > 0 ||
          (mol.shapes && mol.shapes.length > 0) ||
          (mol.texts && mol.texts.length > 0) ||
          (mol.arrows && mol.arrows.length > 0) ||
          (mol.brackets && mol.brackets.length > 0);

        if (!hasElements) {
          doc.nativeRenderResult = undefined;
          this.notify();
          return;
        }

        let res: import('../api').CdxmlRenderOutput | null = null;
        if (isTauri) {
          const { docRenderRaster } = await import('../api/modules/documentSession');
          res = await docRenderRaster(doc.id, 144);
        }
        if (!res) {
          if (doc.format === 'cdxml' && doc.cdxmlContent && !doc.isDirty) {
            res = await renderCdxmlNativeImage(doc.cdxmlContent, 144);
          } else {
            res = await renderMoleculeNativeImage(mol, 144);
            if (res?.cdxml) {
              doc.cdxmlContent = res.cdxml;
            }
          }
        }

        if (res && typeof createImageBitmap !== 'undefined') {
          if (res.cdxml) {
            doc.cdxmlContent = res.cdxml;
          }
          const blob = new Blob([new Uint8Array(res.png_bytes)], { type: 'image/png' });
          const bmp = await createImageBitmap(blob);
          doc.nativeRenderResult = {
            imageBitmap: bmp,
            bounds: res.bounds,
            pageBounds: res.page_bounds,
          };
          this.notify();
        }
      } catch (err) {
        console.warn('refreshNativeRaster failed:', err);
      }
    };

    if (immediate) {
      if (this.rasterDebounceTimer) {
        clearTimeout(this.rasterDebounceTimer);
        this.rasterDebounceTimer = null;
      }
      await doRender();
    } else {
      if (this.rasterDebounceTimer) {
        clearTimeout(this.rasterDebounceTimer);
      }
      this.rasterDebounceTimer = setTimeout(() => {
        doRender();
      }, 50);
    }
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
                : 'Untitled.cdxml';
              const newDoc = this.createDefaultDoc(draft.doc_id, fileName);
              newDoc.filePath = draft.file_path || null;
              newDoc.molecule = mol;
              newDoc.history = [mol];
              newDoc.isDirty = draft.is_dirty;
              this.documents.set(draft.doc_id, newDoc);
              if (!this.activeDocId) this.activeDocId = draft.doc_id;
              this.refreshNativeRaster(draft.doc_id, true);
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
              const doc = this.createDefaultDoc(data.id, data.fileName || t('doc.untitled_doc', 'Untitled.cdxml'));
              doc.molecule = data.molecule;
              doc.history = [data.molecule];
              doc.isDirty = data.isDirty;
              doc.filePath = data.filePath || null;
              this.documents.set(data.id, doc);
              if (!this.activeDocId) this.activeDocId = data.id;
              this.refreshNativeRaster(data.id, true);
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
      docClose(id).catch(() => {});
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
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-close-tab', { detail: id }));
      if (this.activeDocId) {
        window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: this.activeDocId }));
        window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: this.activeDocId }));
      }
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public notify() {
    this.revision++;
    if (typeof window !== 'undefined' && this.activeDoc) {
      window.dispatchEvent(
        new CustomEvent('chemdraw-document-changed', { detail: this.activeDoc })
      );
    }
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
    if (isTauri) {
      docApplyOp(doc.id, op).catch(() => {});
    }
    this.queueSessionDraftSave(doc);
    this.refreshNativeRaster(doc.id, true);
    this.notify();
  }

  private preserveMoleculeMetadata(next: Molecule, prev?: Molecule): Molecule {
    if (!prev) return next;
    if (!next.cdxml_settings && prev.cdxml_settings) next.cdxml_settings = prev.cdxml_settings;
    if (!next.cdxml_style && prev.cdxml_style) next.cdxml_style = prev.cdxml_style;
    if ((!next.color_table || next.color_table.length === 0) && prev.color_table && prev.color_table.length > 0) {
      next.color_table = prev.color_table;
    }
    if ((!next.font_table || Object.keys(next.font_table).length === 0) && prev.font_table && Object.keys(prev.font_table).length > 0) {
      next.font_table = prev.font_table;
    }
    if (!next.page && prev.page) next.page = prev.page;
    if ((!next.arrows || next.arrows.length === 0) && prev.arrows && prev.arrows.length > 0) {
      next.arrows = prev.arrows;
    }
    if ((!next.brackets || next.brackets.length === 0) && prev.brackets && prev.brackets.length > 0) {
      next.brackets = prev.brackets;
    }
    if ((!next.texts || next.texts.length === 0) && prev.texts && prev.texts.length > 0) {
      next.texts = prev.texts;
    }
    if ((!next.shapes || next.shapes.length === 0) && prev.shapes && prev.shapes.length > 0) {
      next.shapes = prev.shapes;
    }
    if ((!next.groups || next.groups.length === 0) && prev.groups && prev.groups.length > 0) {
      next.groups = prev.groups;
    }
    if (!next.boundingBox && prev.boundingBox) next.boundingBox = prev.boundingBox;
    return next;
  }

  public setMolecule(newMol: Molecule, commitHistory = true, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (!doc.initialMolecule && doc.molecule) {
      doc.initialMolecule = structuredClone(doc.molecule);
    }
    this.preserveMoleculeMetadata(newMol, doc.molecule);
    if (commitHistory) {
      const prevClone = structuredClone(doc.molecule);
      const nextClone = structuredClone(newMol);
      doc.historyManager.push({
        type: 'set_full_molecule',
        prev: prevClone,
        next: nextClone,
      });
      if (isTauri) {
        docSetMolecule(doc.id, nextClone, true).catch(() => {});
      }
      doc.history = [nextClone];
      doc.historyIndex = 0;
    } else if (isTauri) {
      docSetMolecule(doc.id, newMol, false).catch(() => {});
    }
    doc.molecule = newMol;
    doc.isDirty = true;
    this.queueSessionDraftSave(doc);
    this.refreshNativeRaster(doc.id, commitHistory);
    this.notify();
  }

  public setTransientMolecule(newMol: Molecule, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    this.preserveMoleculeMetadata(newMol, doc.molecule);
    doc.molecule = newMol;
    this.notify();
  }

  public setMoleculeWithPrev(newMol: Molecule, prevMol: Molecule, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    this.preserveMoleculeMetadata(newMol, prevMol || doc.molecule);
    const prevClone = structuredClone(prevMol);
    const nextClone = structuredClone(newMol);
    doc.historyManager.push({
      type: 'set_full_molecule',
      prev: prevClone,
      next: nextClone,
    });
    if (isTauri) {
      docSetMolecule(doc.id, nextClone, true).catch(() => {});
    }
    doc.molecule = newMol;
    doc.isDirty = true;
    this.queueSessionDraftSave(doc);
    this.refreshNativeRaster(doc.id, true);
    this.notify();
  }

  public async undo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;

    if (isTauri) {
      try {
        const state = await docUndoSession(doc.id);
        if (state) {
          doc.molecule = this.preserveMoleculeMetadata(state.molecule, doc.molecule);
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          await this.refreshNativeRaster(doc.id, true);
          this.notify();
          return;
        }
      } catch (e) {
        console.warn('Backend docUndoSession failed, using local history engine:', e);
      }
    }

    const nextMol = doc.historyManager.undo(doc.molecule);
    if (nextMol) {
      doc.molecule = this.preserveMoleculeMetadata(nextMol, doc.molecule);
      doc.isDirty = true;
      this.queueSessionDraftSave(doc);
      await this.refreshNativeRaster(doc.id, true);
      this.notify();
    }
  }

  public async redo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;

    if (isTauri) {
      try {
        const state = await docRedoSession(doc.id);
        if (state) {
          doc.molecule = this.preserveMoleculeMetadata(state.molecule, doc.molecule);
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          await this.refreshNativeRaster(doc.id, true);
          this.notify();
          return;
        }
      } catch (e) {
        console.warn('Backend docRedoSession failed, using local history engine:', e);
      }
    }

    const nextMol = doc.historyManager.redo(doc.molecule);
    if (nextMol) {
      doc.molecule = this.preserveMoleculeMetadata(nextMol, doc.molecule);
      doc.isDirty = true;
      this.queueSessionDraftSave(doc);
      await this.refreshNativeRaster(doc.id, true);
      this.notify();
    }
  }

  public setActiveTool(tool: ChemTool) {
    if (
      this.activeDoc &&
      this.activeDoc.capability === 'MoleculeOnly' &&
      (tool.startsWith('arrow_') ||
        tool.startsWith('bracket') ||
        tool === 'pen_curve' ||
        tool === 'table' ||
        tool === 'tlc_plate' ||
        tool === 'text')
    ) {
      this.promoteActiveDocToCad(this.activeDoc.id).catch((e) => {
        console.warn('Failed to promote to CAD on tool activation:', e);
      });
    }

    this.activeTool = tool;
    if (tool !== 'template') {
      this.activeTemplate = null;
    }
    this.notify();
  }

  public async promoteActiveDocToCad(docId?: string): Promise<boolean> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return false;
    if (doc.capability === 'CadFull') return true;
    if (isTauri) {
      try {
        const res = await docPromoteToCad(doc.id);
        if (res && res.capability) {
          doc.capability = res.capability;
        } else {
          doc.capability = 'CadFull';
        }
      } catch (e) {
        console.warn('Failed to promote document to CAD:', e);
        doc.capability = 'CadFull';
      }
    } else {
      doc.capability = 'CadFull';
    }
    this.notify();
    window.dispatchEvent(
      new CustomEvent('chemdraw-doc-capability-changed', {
        detail: { id: doc.id, capability: doc.capability },
      })
    );
    return true;
  }

  public setActiveTemplate(
    molecule: Molecule | null,
    name?: string,
    category?: string,
    meta?: { id?: string; cdxml?: string; previewSvg?: string; isFigure?: boolean }
  ) {
    if (!molecule && !meta?.cdxml) {
      this.activeTemplate = null;
    } else {
      this.activeTemplate = {
        id: meta?.id,
        molecule: molecule || { atoms: [], bonds: [] },
        name: name || 'Custom Primitive',
        category,
        cdxml: meta?.cdxml,
        previewSvg: meta?.previewSvg,
        isFigure: meta?.isFigure,
      };
      this.activeTool = 'template';
    }
    this.notify();
  }

  public clearActiveTemplate() {
    this.activeTemplate = null;
    if (this.activeTool === 'template') {
      this.activeTool = 'marquee';
    }
    this.notify();
  }

  /**
   * Resets active tool back to default selection tool ('marquee')
   * and clears any active template or interactive stamp brush.
   * If already in selection mode with no active template, clears canvas selection.
   */
  public resetToSelectTool(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    const hasSelection = doc && (
      doc.selectedAtomIds.size > 0 ||
      doc.selectedBondIds.size > 0 ||
      doc.selectedArrowIds.size > 0 ||
      doc.selectedBracketIds.size > 0 ||
      doc.selectedTextIds.size > 0 ||
      doc.selectedShapeIds.size > 0
    );

    const hadTemplate = this.activeTemplate !== null;
    const hadNonSelectTool = this.activeTool !== 'marquee';

    this.activeTemplate = null;
    this.activeTool = 'marquee';

    if (!hadTemplate && !hadNonSelectTool && hasSelection) {
      this.clearSelection(docId);
    } else {
      this.notify();
    }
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
    const nextAtoms = new Set(atomIds);
    const nextBonds = new Set(bondIds);
    const nextArrows = new Set(arrowIds);
    const nextBrackets = new Set(bracketIds);
    const nextTexts = new Set(textIds);
    const nextShapes = new Set(shapeIds);

    // Auto-expand any cohesive ElementGroup whose member was selected
    const groups = doc.molecule?.groups;
    if (
      groups &&
      groups.length > 0 &&
      (nextAtoms.size > 0 ||
        nextBonds.size > 0 ||
        nextArrows.size > 0 ||
        nextBrackets.size > 0 ||
        nextTexts.size > 0 ||
        nextShapes.size > 0)
    ) {
      for (const g of groups) {
        const hit =
          (g.atom_ids || []).some(id => nextAtoms.has(id)) ||
          (g.bond_ids || []).some(id => nextBonds.has(id)) ||
          (g.arrow_ids || []).some(id => nextArrows.has(id)) ||
          (g.bracket_ids || []).some(id => nextBrackets.has(id)) ||
          (g.text_ids || []).some(id => nextTexts.has(id)) ||
          (g.shape_ids || []).some(id => nextShapes.has(id));
        if (hit) {
          (g.atom_ids || []).forEach(id => nextAtoms.add(id));
          (g.bond_ids || []).forEach(id => nextBonds.add(id));
          (g.arrow_ids || []).forEach(id => nextArrows.add(id));
          (g.bracket_ids || []).forEach(id => nextBrackets.add(id));
          (g.text_ids || []).forEach(id => nextTexts.add(id));
          (g.shape_ids || []).forEach(id => nextShapes.add(id));
        }
      }
    }

    doc.selectedAtomIds = nextAtoms;
    doc.selectedBondIds = nextBonds;
    doc.selectedArrowIds = nextArrows;
    doc.selectedBracketIds = nextBrackets;
    doc.selectedTextIds = nextTexts;
    doc.selectedShapeIds = nextShapes;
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
    this.notify();
  }

  public selectAll(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;
    doc.selectedAtomIds = new Set(mol.atoms.map(a => a.id));
    doc.selectedBondIds = new Set(mol.bonds.map(b => b.id));
    doc.selectedArrowIds = new Set((mol.arrows || []).map(a => a.id));
    doc.selectedBracketIds = new Set((mol.brackets || []).map(b => b.id));
    doc.selectedTextIds = new Set((mol.texts || []).map(t => t.id));
    doc.selectedShapeIds = new Set((mol.shapes || []).map(s => s.id));
    this.notify();
  }

  public invertSelection(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;
    const invAtoms = mol.atoms.filter(a => !doc.selectedAtomIds.has(a.id)).map(a => a.id);
    const invBonds = mol.bonds.filter(b => !doc.selectedBondIds.has(b.id)).map(b => b.id);
    const invArrows = (mol.arrows || []).filter(a => !doc.selectedArrowIds.has(a.id)).map(a => a.id);
    const invBrackets = (mol.brackets || []).filter(b => !doc.selectedBracketIds.has(b.id)).map(b => b.id);
    const invTexts = (mol.texts || []).filter(t => !doc.selectedTextIds.has(t.id)).map(t => t.id);
    const invShapes = (mol.shapes || []).filter(s => !doc.selectedShapeIds.has(s.id)).map(s => s.id);

    this.setSelection(invAtoms, invBonds, invArrows, invBrackets, invTexts, invShapes, doc.id);
  }

  public lastAction: { type: string; payload?: any } | null = null;

  public setLastAction(action: { type: string; payload?: any }) {
    this.lastAction = action;
  }

  public repeatLastAction(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (!this.lastAction) {
      notificationService.info(t('msg.no_prior_action', 'No prior action to repeat'), { source: 'Edit' });
      return;
    }
    notificationService.success(
      t('msg.repeated_action', 'Repeated last action: {type}', { type: this.lastAction.type }),
      { source: 'Edit' }
    );
  }

  public async copyPngToClipboard(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) {
      notificationService.warn(t('msg.canvas_empty_copy', 'Canvas is empty, cannot copy image'), { source: 'Clipboard' });
      return;
    }
    try {
      const bytes = await exportBinaryFormat(doc.molecule, 'png');
      const blob = new Blob([bytes as any], { type: 'image/png' });
      if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        notificationService.success(t('msg.copied_png_300dpi', 'Copied 300 DPI PNG image to clipboard'), { source: 'Clipboard' });
      } else {
        notificationService.warn(t('msg.clipboard_restricted', 'Binary clipboard access restricted by browser'), { source: 'Clipboard' });
      }
    } catch (err) {
      console.warn('Failed to copy PNG to clipboard:', err);
    }
  }

  public setPanZoom(pan: [number, number], zoom: number, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.pan = pan;
    doc.zoom = zoom;
    this.notify();
  }

  public async fitToScreen(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

    if (doc.nativeRenderResult) {
      const [bx0, by0, bx1, by1] = doc.nativeRenderResult.bounds;
      if (bx1 > bx0 && by1 > by0) {
        minX = Math.min(minX, bx0);
        maxX = Math.max(maxX, bx1);
        minY = Math.min(minY, by0);
        maxY = Math.max(maxY, by1);
      }
    } else if (mol.boundingBox) {
      const [bx0, by0, bx1, by1] = mol.boundingBox;
      if (bx1 > bx0 && by1 > by0) {
        minX = Math.min(minX, bx0);
        maxX = Math.max(maxX, bx1);
        minY = Math.min(minY, by0);
        maxY = Math.max(maxY, by1);
      }
    }

    if (mol.atoms && mol.atoms.length > 0) {
      for (const a of mol.atoms) {
        if (a.pos[0] < minX) minX = a.pos[0];
        if (a.pos[0] > maxX) maxX = a.pos[0];
        if (a.pos[1] < minY) minY = a.pos[1];
        if (a.pos[1] > maxY) maxY = a.pos[1];
      }
    }

    if (mol.arrows && mol.arrows.length > 0) {
      for (const arr of mol.arrows) {
        for (const pt of [arr.start_pos, arr.end_pos]) {
          if (pt[0] < minX) minX = pt[0];
          if (pt[0] > maxX) maxX = pt[0];
          if (pt[1] < minY) minY = pt[1];
          if (pt[1] > maxY) maxY = pt[1];
        }
      }
    }

    if (mol.shapes && mol.shapes.length > 0) {
      for (const s of mol.shapes) {
        for (const pt of [s.start_pos, s.end_pos]) {
          if (pt[0] < minX) minX = pt[0];
          if (pt[0] > maxX) maxX = pt[0];
          if (pt[1] < minY) minY = pt[1];
          if (pt[1] > maxY) maxY = pt[1];
        }
      }
    }

    if (mol.brackets && mol.brackets.length > 0) {
      for (const b of mol.brackets) {
        for (const pt of [b.start_pos, b.end_pos]) {
          if (pt[0] < minX) minX = pt[0];
          if (pt[0] > maxX) maxX = pt[0];
          if (pt[1] < minY) minY = pt[1];
          if (pt[1] > maxY) maxY = pt[1];
        }
      }
    }

    if (mol.texts && mol.texts.length > 0) {
      for (const t of mol.texts) {
        if (t.boundingBox) {
          const [bx1, by1, bx2, by2] = t.boundingBox;
          minX = Math.min(minX, Math.min(bx1, bx2));
          maxX = Math.max(maxX, Math.max(bx1, bx2));
          minY = Math.min(minY, Math.min(by1, by2));
          maxY = Math.max(maxY, Math.max(by1, by2));
        } else {
          const lines = t.text.split('\n');
          const maxLine = Math.max(...lines.map(l => l.length), 1);
          const fs = t.fontSize || 12;
          const approxW = Math.max(30, maxLine * fs * 0.6);
          const approxH = lines.length * fs * 1.3;
          const x1 = t.alignment === 'center' ? t.pos[0] - approxW / 2 : t.alignment === 'right' ? t.pos[0] - approxW : t.pos[0];
          minX = Math.min(minX, x1);
          maxX = Math.max(maxX, x1 + approxW);
          minY = Math.min(minY, t.pos[1]);
          maxY = Math.max(maxY, t.pos[1] + approxH);
        }
      }
    }

    if (!isFinite(minX) || !isFinite(maxX) || !isFinite(minY) || !isFinite(maxY)) {
      doc.pan = [0, 0];
      doc.zoom = 1.0;
      this.notify();
      return;
    }

    const spanX = Math.max(maxX - minX, 100);
    const spanY = Math.max(maxY - minY, 100);
    const fitZoom = Math.max(0.15, Math.min(850 / (spanX + 80), 550 / (spanY + 80), 2.0));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    doc.pan = [500 - centerX * fitZoom, 350 - centerY * fitZoom];
    doc.zoom = fitZoom;
    this.notify();
  }

  public setHovered(atomId: number | null, bondId: number | null, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.hoveredAtomId = atomId;
    doc.hoveredBondId = bondId;
    this.notify();
  }

  public createNewDocument(kind: 'canvas' | 'markdown' = 'canvas'): string {
    this.untitledCounter++;
    const id = `${kind}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const ext = kind === 'markdown' ? 'md' : 'cdxml';
    const newDoc = this.createDefaultDoc(id, `${t('doc.untitled_prefix', 'Untitled')}-${this.untitledCounter}.${ext}`);
    if (kind === 'markdown') {
      newDoc.surfaceKind = 'markdown';
      newDoc.format = 'markdown';
      newDoc.markdownContent = DEFAULT_MARKDOWN_TEMPLATE;
      newDoc.markdownMode = 'split';
    }
    this.documents.set(id, newDoc);
    if (isTauri) {
      docOpen(id, newDoc.molecule).catch((e) => {
        console.warn('Failed to initialize document session with backend:', e);
      });
    }
    this.activeDocId = id;
    for (const [dId, doc] of this.documents) {
      doc.tabLifecycleState = dId === id ? 'Resumed' : 'Paused';
    }
    this.recordDocHistory(id);
    this.notify();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('chemdraw-open-tab', { detail: { id, title: newDoc.fileName } })
      );
      window.dispatchEvent(
        new CustomEvent('chemdraw-focus-tab', { detail: id })
      );
    }
    return id;
  }

  public openMarkdownDocument(fileName: string, content?: string, filePath?: string): string {
    const id = `markdown_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const newDoc = this.createDefaultDoc(id, fileName);
    newDoc.surfaceKind = 'markdown';
    newDoc.format = 'markdown';
    newDoc.filePath = filePath || null;
    newDoc.markdownContent = content || DEFAULT_MARKDOWN_TEMPLATE;
    newDoc.markdownMode = 'split';
    this.documents.set(id, newDoc);
    if (isTauri) {
      docOpen(id, newDoc.molecule).catch((e) => {
        console.warn('Failed to initialize document session with backend:', e);
      });
    }
    this.activeDocId = id;
    for (const [dId, doc] of this.documents) {
      doc.tabLifecycleState = dId === id ? 'Resumed' : 'Paused';
    }
    this.recordDocHistory(id);
    this.notify();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('chemdraw-open-tab', { detail: { id, title: newDoc.fileName } })
      );
      window.dispatchEvent(
        new CustomEvent('chemdraw-focus-tab', { detail: id })
      );
    }
    return id;
  }

  public setMarkdownContent(docId: string, content: string) {
    const doc = this.documents.get(docId);
    if (!doc) return;
    doc.markdownContent = content;
    doc.isDirty = true;
    this.notify();
  }

  public setMarkdownMode(docId: string, mode: 'split' | 'edit' | 'preview') {
    const doc = this.documents.get(docId);
    if (!doc) return;
    doc.markdownMode = mode;
    this.notify();
  }

  public clearCanvas() {
    this.clearCurrentCanvas();
  }

  public clearCurrentCanvas(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    this.setMolecule(
      {
        atoms: [],
        bonds: [],
        arrows: [],
        brackets: [],
        texts: [],
        shapes: [],
      },
      true,
      doc.id
    );
    this.clearSelection(doc.id);
  }

  public clearRecentFiles() {
    window.dispatchEvent(new CustomEvent('chemdraw-clear-recent-files'));
  }

  public hasSelection(): boolean {
    const doc = this.activeDoc;
    if (!doc) return false;
    return (
      doc.selectedAtomIds.size > 0 ||
      doc.selectedBondIds.size > 0 ||
      doc.selectedArrowIds.size > 0 ||
      doc.selectedBracketIds.size > 0 ||
      doc.selectedTextIds.size > 0 ||
      doc.selectedShapeIds.size > 0
    );
  }

  public async copyAs(format: string) {
    if (!this.hasSelection()) {
      notificationService.warn(t('msg.no_selection_to_copy', 'No elements selected to copy'), {
        source: 'Clipboard',
      });
      return false;
    }
    try {
      const res = await dispatchWasmAction(`edit.copy_${format}`);
      return res;
    } catch (e) {
      console.warn('copyAs failed:', e);
      return false;
    }
  }

  public async cut(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !this.hasSelection()) {
      notificationService.warn(t('msg.no_selection_to_cut', 'No elements selected to cut'), {
        source: 'Clipboard',
      });
      return;
    }

    if (isTauri) {
      try {
        const atomIds = Array.from(doc.selectedAtomIds);
        const bondIds = Array.from(doc.selectedBondIds);
        const payload = await docCutSelected(doc.id, atomIds, bondIds);
        if (payload) {
          // Write to system clipboard
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(payload.cdxml || payload.smiles);
          }
          const syncState = await docGet(doc.id);
          if (syncState) {
            doc.molecule = this.preserveMoleculeMetadata(syncState.molecule, doc.molecule);
            doc.isDirty = true;
            this.queueSessionDraftSave(doc);
            await this.refreshNativeRaster(doc.id, true);
          }
          doc.selectedAtomIds.clear();
          doc.selectedBondIds.clear();
          doc.selectedArrowIds.clear();
          doc.selectedBracketIds.clear();
          doc.selectedTextIds.clear();
          doc.selectedShapeIds.clear();
          this.notify();
          return;
        }
      } catch (err) {
        console.error('Backend cut error:', err);
      }
    }

    // Fallback if not in Tauri
    await this.copy();
    this.deleteSelected(doc.id);
  }

  public async copy(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !this.hasSelection()) {
      notificationService.warn(t('msg.no_selection_to_copy', 'No elements selected to copy'), {
        source: 'Clipboard',
      });
      return;
    }

    if (isTauri) {
      try {
        const atomIds = Array.from(doc.selectedAtomIds);
        const bondIds = Array.from(doc.selectedBondIds);
        const payload = await docExportSelectionClipboard(doc.id, atomIds, bondIds);
        if (payload && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(payload.cdxml || payload.smiles);
          return;
        }
      } catch (err) {
        console.error('Backend copy error:', err);
      }
    }

    await this.copyAs('cdxml');
  }

  public async paste(docId?: string, targetPos?: [number, number]) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;

    let text = '';
    try {
      if (navigator.clipboard?.readText) {
        text = await navigator.clipboard.readText();
      }
    } catch (e) {
      console.warn('Failed to read clipboard text:', e);
    }

    if (!text || !text.trim()) {
      notificationService.warn(t('msg.clipboard_empty', 'Clipboard is empty, cannot paste'), {
        source: 'Clipboard',
      });
      return;
    }

    if (isTauri) {
      try {
        const res = await docPasteText(doc.id, text.trim(), targetPos);
        if (res && res.document_state) {
          doc.molecule = this.preserveMoleculeMetadata(res.document_state.molecule, doc.molecule);
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          await this.refreshNativeRaster(doc.id, true);
          // Set selection to the newly pasted items
          doc.selectedAtomIds.clear();
          doc.selectedBondIds.clear();
          res.added_atom_ids.forEach(id => doc.selectedAtomIds.add(id));
          res.added_bond_ids.forEach(id => doc.selectedBondIds.add(id));
          this.notify();
          return;
        }
      } catch (err: unknown) {
        notificationService.warn(
          t('msg.invalid_clipboard_chem', 'Clipboard content cannot be recognized as a valid chemical structure'),
          { source: 'Clipboard' }
        );
        return;
      }
    }

    // Fallback web paste via custom event
    window.dispatchEvent(new CustomEvent('chemdraw-smart-paste', { detail: text }));
  }

  public deleteSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;
    const atomIds = doc.selectedAtomIds;
    const bondIds = doc.selectedBondIds;
    const arrowIds = doc.selectedArrowIds;
    const bracketIds = doc.selectedBracketIds;
    const textIds = doc.selectedTextIds;
    const shapeIds = doc.selectedShapeIds;

    const remainingAtoms = mol.atoms.filter(a => !atomIds.has(a.id));
    const remainingBonds = mol.bonds.filter(
      b => !bondIds.has(b.id) && !atomIds.has(b.source) && !atomIds.has(b.target)
    );
    const remainingArrows = (mol.arrows || []).filter(a => !arrowIds.has(a.id));
    const remainingBrackets = (mol.brackets || []).filter(b => !bracketIds.has(b.id));
    const remainingTexts = (mol.texts || []).filter(t => !textIds.has(t.id));
    const remainingShapes = (mol.shapes || []).filter(s => !shapeIds.has(s.id));

    this.setMolecule(
      {
        ...mol,
        atoms: remainingAtoms,
        bonds: remainingBonds,
        arrows: remainingArrows,
        brackets: remainingBrackets,
        texts: remainingTexts,
        shapes: remainingShapes,
      },
      true,
      doc.id
    );
    this.clearSelection(doc.id);
  }

  public groupSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;
    const groupAtoms = Array.from(doc.selectedAtomIds);
    const groupBonds = Array.from(doc.selectedBondIds);
    const groupArrows = Array.from(doc.selectedArrowIds);
    const groupBrackets = Array.from(doc.selectedBracketIds);
    const groupTexts = Array.from(doc.selectedTextIds);
    const groupShapes = Array.from(doc.selectedShapeIds);
    const totalCount =
      groupAtoms.length +
      groupArrows.length +
      groupBrackets.length +
      groupTexts.length +
      groupShapes.length;
    if (totalCount === 0 && groupBonds.length === 0) return;

    const nextId = (mol.groups || []).reduce((max, g) => Math.max(max, g.id), 0) + 1;
    const newGroup = {
      id: nextId,
      atom_ids: groupAtoms,
      bond_ids: groupBonds,
      arrow_ids: groupArrows,
      bracket_ids: groupBrackets,
      text_ids: groupTexts,
      shape_ids: groupShapes,
    };
    this.setMolecule(
      {
        ...mol,
        groups: [...(mol.groups || []), newGroup],
      },
      true,
      doc.id
    );
  }

  public ungroupSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;
    const atomIds = doc.selectedAtomIds;
    const bondIds = doc.selectedBondIds;
    const arrowIds = doc.selectedArrowIds;
    const bracketIds = doc.selectedBracketIds;
    const textIds = doc.selectedTextIds;
    const shapeIds = doc.selectedShapeIds;
    const nextGroups = (mol.groups || []).filter(
      g =>
        !(g.atom_ids || []).some(id => atomIds.has(id)) &&
        !(g.bond_ids || []).some(id => bondIds.has(id)) &&
        !(g.arrow_ids || []).some(id => arrowIds.has(id)) &&
        !(g.bracket_ids || []).some(id => bracketIds.has(id)) &&
        !(g.text_ids || []).some(id => textIds.has(id)) &&
        !(g.shape_ids || []).some(id => shapeIds.has(id))
    );
    this.setMolecule(
      {
        ...mol,
        groups: nextGroups,
      },
      true,
      doc.id
    );
  }

  public bringToFront(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;
    const selShapes = doc.selectedShapeIds;
    if (selShapes.size === 0 || !mol.shapes) return;
    const activeShapes = mol.shapes.filter(s => selShapes.has(s.id));
    const restShapes = mol.shapes.filter(s => !selShapes.has(s.id));
    this.setMolecule({ ...mol, shapes: [...restShapes, ...activeShapes] }, true, doc.id);
  }

  public sendToBack(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const mol = doc.molecule;
    const selShapes = doc.selectedShapeIds;
    if (selShapes.size === 0 || !mol.shapes) return;
    const activeShapes = mol.shapes.filter(s => selShapes.has(s.id));
    const restShapes = mol.shapes.filter(s => !selShapes.has(s.id));
    this.setMolecule({ ...mol, shapes: [...activeShapes, ...restShapes] }, true, doc.id);
  }

  public addTextAnnotation(textData: Partial<TextAnnotation>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextId = (mol.texts || []).reduce((max, t) => Math.max(max, t.id), 0) + 1;
    const newText: TextAnnotation = {
      id: nextId,
      text: textData.text || 'Text',
      pos: textData.pos || [200, 200],
      fontFamily: textData.fontFamily || this.currentFont.family,
      fontSize: textData.fontSize || this.currentFont.size,
      color: textData.color || this.currentColor,
      bold: textData.bold ?? this.currentFont.bold,
      italic: textData.italic ?? this.currentFont.italic,
      alignment: (textData.alignment as 'left' | 'center' | 'right') || 'left',
    };
    this.setMolecule({ ...mol, texts: [...(mol.texts || []), newText] }, true, doc.id);
    return nextId;
  }

  public addDrawingShape(shapeData: Partial<DrawingShape>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextId = (mol.shapes || []).reduce((max, s) => Math.max(max, s.id), 0) + 1;
    const newShape: DrawingShape = {
      id: nextId,
      shape_type: shapeData.shape_type || 'rectangle',
      start_pos: shapeData.start_pos || [150, 150],
      end_pos: shapeData.end_pos || [250, 250],
      stroke_color: shapeData.stroke_color || this.currentColor,
      line_width: shapeData.line_width || 1.5,
      fill_color: shapeData.fill_color,
    };
    this.setMolecule({ ...mol, shapes: [...(mol.shapes || []), newShape] }, true, doc.id);
    return nextId;
  }

  public ensureDoc(docId?: string): DocumentItem {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) {
      const id = this.createNewDocument();
      return this.documents.get(id)!;
    }
    return doc;
  }

  public addAtomAndBond(
    element: ElementSymbol,
    pos: [number, number],
    sourceAtomId: number,
    bondType: BondType = 'Single',
    docId?: string
  ): { atomId: number; bondId: number } {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextAtomId = mol.atoms.reduce((max, a) => Math.max(max, a.id), 0) + 1;
    const nextBondId = mol.bonds.reduce((max, b) => Math.max(max, b.id), 0) + 1;

    const newAtom: Atom = {
      id: nextAtomId,
      element,
      pos,
      charge: 0,
    };
    const newBond: Bond = {
      id: nextBondId,
      source: sourceAtomId,
      target: nextAtomId,
      bond_type: bondType,
    };

    const newMol: Molecule = {
      ...mol,
      atoms: [...mol.atoms, newAtom],
      bonds: [...mol.bonds, newBond],
    };

    this.setMolecule(newMol, true, doc.id);
    return { atomId: nextAtomId, bondId: nextBondId };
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
      const newBonds = mol.bonds.map(b => (b.id === existing.id ? { ...b, bond_type: bondType } : b));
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

  private transformSvgPath(
  d: string,
  origStart: [number, number],
  origEnd: [number, number],
  transformCoord: (p: [number, number]) => [number, number]
): { transformedPath: string; newStart: [number, number]; newEnd: [number, number] } {
  if (!d) {
    return {
      transformedPath: d,
      newStart: transformCoord(origStart),
      newEnd: transformCoord(origEnd),
    };
  }

  const cmdRegex = /([a-df-z])([^a-df-z]*)/gi;
  let match: RegExpExecArray | null;
  const parsedCommands: { cmd: string; points: [number, number][] }[] = [];
  const allCanvasPoints: [number, number][] = [];
  const minOrigX = Math.min(origStart[0], origEnd[0]);
  const minOrigY = Math.min(origStart[1], origEnd[1]);

  while ((match = cmdRegex.exec(d)) !== null) {
    const cmd = match[1];
    const numStr = match[2].trim();
    const numbers: number[] = [];
    if (numStr) {
      const matches = numStr.match(/[-+]?(?:[0-9]*\.[0-9]+|[0-9]+)(?:[eE][-+]?[0-9]+)?/g);
      if (matches) {
        for (const p of matches) {
          const val = parseFloat(p);
          if (!isNaN(val)) {
            numbers.push(val);
          }
        }
      }
    }
    const pts: [number, number][] = [];
    for (let i = 0; i < numbers.length; i += 2) {
      if (i + 1 < numbers.length) {
        const localX = numbers[i];
        const localY = numbers[i + 1];
        const templateX = minOrigX + localX;
        const templateY = minOrigY + localY;
        const canvasPt = transformCoord([templateX, templateY]);
        pts.push(canvasPt);
        allCanvasPoints.push(canvasPt);
      }
    }
    parsedCommands.push({ cmd, points: pts });
  }

  if (allCanvasPoints.length === 0) {
    return {
      transformedPath: d,
      newStart: transformCoord(origStart),
      newEnd: transformCoord(origEnd),
    };
  }

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const pt of allCanvasPoints) {
    if (pt[0] < minX) minX = pt[0];
    if (pt[0] > maxX) maxX = pt[0];
    if (pt[1] < minY) minY = pt[1];
    if (pt[1] > maxY) maxY = pt[1];
  }

  const newTokens: string[] = [];
  for (const item of parsedCommands) {
    newTokens.push(item.cmd);
    for (let j = 0; j < item.points.length; j++) {
      const pt = item.points[j];
      const relX = (pt[0] - minX).toFixed(2);
      const relY = (pt[1] - minY).toFixed(2);
      newTokens.push(`${relX} ${relY}`);
    }
  }

  return {
    transformedPath: newTokens.join(' '),
    newStart: [Math.round(minX * 100) / 100, Math.round(minY * 100) / 100],
    newEnd: [Math.round(maxX * 100) / 100, Math.round(maxY * 100) / 100],
  };
}

  /**
   * Stamps a lossless CDXML template (figure or chemical structure) onto the active document session,
   * preserving 3D Shaded/FadePercent gradients, color_table, Z-order, and cohesive ElementGroup.
   */
  public async stampTemplateItem(
    item: {
      id?: string;
      name?: string;
      category?: string;
      cdxml?: string;
      previewSvg?: string;
      isFigure?: boolean;
      molecule: Molecule;
    },
    center?: [number, number],
    rotationAngle = 0,
    scale = 1.0,
    docId?: string
  ): Promise<void> {
    const doc = this.ensureDoc(docId);
    const cx = (500 - doc.pan[0]) / doc.zoom;
    const cy = (350 - doc.pan[1]) / doc.zoom;
    const pos: [number, number] = center || [Math.round(cx), Math.round(cy)];

    if (isTauri && item.cdxml && item.cdxml.trim().length > 0) {
      try {
        const res = await docStampCdxmlTemplate(
          doc.id,
          item.cdxml,
          pos,
          rotationAngle,
          scale,
          !item.isFigure,
          Boolean(item.isFigure)
        );
        if (res) {
          const st = res.document_state;
          if (st.raster && typeof createImageBitmap !== 'undefined') {
            const blob = new Blob([new Uint8Array(st.raster.png_bytes)], { type: 'image/png' });
            const bmp = await createImageBitmap(blob);
            doc.nativeRenderResult = {
              imageBitmap: bmp,
              bounds: st.raster.bounds,
              pageBounds: st.raster.page_bounds,
            };
          }
          if (st.capability) doc.capability = st.capability;
          doc.molecule = st.molecule;
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);

          const mol = doc.molecule;
          const arrowSet = new Set((mol.arrows || []).map(a => a.id));
          const bracketSet = new Set((mol.brackets || []).map(b => b.id));
          const addedArrows: number[] = [];
          const addedBrackets: number[] = [];
          const addedShapes: number[] = [];
          for (const gid of res.added_graphic_ids) {
            if (arrowSet.has(gid)) addedArrows.push(gid);
            else if (bracketSet.has(gid)) addedBrackets.push(gid);
            else addedShapes.push(gid);
          }
          this.setSelection(
            res.added_atom_ids,
            res.added_bond_ids,
            addedArrows,
            addedBrackets,
            res.added_text_ids,
            addedShapes,
            doc.id
          );
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
          }
          return;
        }
      } catch (e) {
        console.warn('docStampCdxmlTemplate failed, falling back to stampMolecule:', e);
      }
    }

    this.stampMolecule(item.molecule, pos, item.name, rotationAngle, scale, doc.id);
  }

  /**
   * Generic CAD graph stamper / merger with optional rotation angle (in radians) and scale factor
   */
  public stampMolecule(
    templateMol: Molecule,
    center?: [number, number],
    label?: string,
    rotationAngle = 0,
    scale = 1.0,
    docId?: string
  ) {
    if (!templateMol) return;
    const hasAtoms = Boolean(templateMol.atoms && templateMol.atoms.length > 0);
    const hasShapes = Boolean(templateMol.shapes && templateMol.shapes.length > 0);
    const hasTexts = Boolean(templateMol.texts && templateMol.texts.length > 0);
    if (!hasAtoms && !hasShapes && !hasTexts) return;

    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    let cx = 400, cy = 300;
    if (doc) {
      cx = (500 - doc.pan[0]) / doc.zoom;
      cy = (350 - doc.pan[1]) / doc.zoom;
    }
    const pos: [number, number] = center || [cx, cy];

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const a of (templateMol.atoms || [])) {
      if (a.pos[0] < minX) minX = a.pos[0];
      if (a.pos[0] > maxX) maxX = a.pos[0];
      if (a.pos[1] < minY) minY = a.pos[1];
      if (a.pos[1] > maxY) maxY = a.pos[1];
    }
    for (const s of (templateMol.shapes || [])) {
      minX = Math.min(minX, s.start_pos[0], s.end_pos[0]);
      maxX = Math.max(maxX, s.start_pos[0], s.end_pos[0]);
      minY = Math.min(minY, s.start_pos[1], s.end_pos[1]);
      maxY = Math.max(maxY, s.start_pos[1], s.end_pos[1]);
    }
    for (const t of (templateMol.texts || [])) {
      minX = Math.min(minX, t.pos[0]);
      maxX = Math.max(maxX, t.pos[0]);
      minY = Math.min(minY, t.pos[1]);
      maxY = Math.max(maxY, t.pos[1]);
    }
    const t_cx = isFinite(minX) && isFinite(maxX) ? (minX + maxX) / 2 : 0;
    const t_cy = isFinite(minY) && isFinite(maxY) ? (minY + maxY) / 2 : 0;

    const effScale = Math.max(0.05, scale);
    const cos = Math.cos(rotationAngle);
    const sin = Math.sin(rotationAngle);
    const transformCoord = (p: [number, number]): [number, number] => {
      // Normalize relative to center of template, scale, then rotate, then translate to target center
      const sx = (p[0] - t_cx) * effScale;
      const sy = (p[1] - t_cy) * effScale;
      if (rotationAngle === 0) {
        return [sx + pos[0], sy + pos[1]];
      }
      const rx = sx * cos - sy * sin;
      const ry = sx * sin + sy * cos;
      return [rx + pos[0], ry + pos[1]];
    };

    const base = doc?.molecule || this.molecule;
    const maxAtomId = base.atoms.reduce((m, a) => Math.max(m, a.id), 0);
    const maxBondId = base.bonds.reduce((m, b) => Math.max(m, b.id), 0);
    const maxShapeId = (base.shapes || []).reduce((m, s) => Math.max(m, s.id), 0);
    const maxTextId = (base.texts || []).reduce((m, t) => Math.max(m, t.id), 0);

    const idMap = new Map<number, number>();
    const newAtoms: Atom[] = hasAtoms ? templateMol.atoms.map((a, i) => {
      const newId = maxAtomId + 1 + i;
      idMap.set(a.id, newId);
      return {
        ...a,
        id: newId,
        pos: transformCoord(a.pos),
      };
    }) : [];

    const newBonds: Bond[] = hasAtoms ? templateMol.bonds
      .filter(b => idMap.has(b.source) && idMap.has(b.target))
      .map((b, i) => ({
        ...b,
        id: maxBondId + 1 + i,
        source: idMap.get(b.source)!,
        target: idMap.get(b.target)!,
      })) : [];

    const newShapes: DrawingShape[] = hasShapes ? templateMol.shapes!.map((s, i) => {
      let transformedPath = s.svg_path;
      let start_pos = transformCoord(s.start_pos);
      let end_pos = transformCoord(s.end_pos);

      if (s.svg_path) {
        const res = this.transformSvgPath(s.svg_path, s.start_pos, s.end_pos, transformCoord);
        transformedPath = res.transformedPath;
        start_pos = res.newStart;
        end_pos = res.newEnd;
      }

      return {
        ...s,
        id: maxShapeId + 1 + i,
        start_pos,
        end_pos,
        svg_path: transformedPath,
      };
    }) : [];

    const newTexts: TextAnnotation[] = hasTexts ? templateMol.texts!.map((t, i) => ({
      ...t,
      id: maxTextId + 1 + i,
      pos: transformCoord(t.pos),
    })) : [];

    const mergedColorTable = [...(base.color_table || [])];
    if (templateMol.color_table) {
      for (const col of templateMol.color_table) {
        if (!mergedColorTable.some(c => Math.abs(c[0] - col[0]) < 1e-3 && Math.abs(c[1] - col[1]) < 1e-3 && Math.abs(c[2] - col[2]) < 1e-3)) {
          mergedColorTable.push(col);
        }
      }
    }

    const merged: Molecule = {
      ...base,
      atoms: [...base.atoms, ...newAtoms],
      bonds: [...base.bonds, ...newBonds],
      shapes: [...(base.shapes || []), ...newShapes],
      texts: [...(base.texts || []), ...newTexts],
      color_table: mergedColorTable,
    };

    this.setMolecule(merged, true, doc?.id);

    if (doc) {
      doc.selectedAtomIds.clear();
      doc.selectedBondIds.clear();
      if (!doc.selectedShapeIds) doc.selectedShapeIds = new Set();
      doc.selectedShapeIds.clear();
      if (!doc.selectedTextIds) doc.selectedTextIds = new Set();
      doc.selectedTextIds.clear();

      newAtoms.forEach(a => doc.selectedAtomIds.add(a.id));
      newBonds.forEach(b => doc.selectedBondIds.add(b.id));
      newShapes.forEach(s => doc.selectedShapeIds.add(s.id));
      newTexts.forEach(t => doc.selectedTextIds.add(t.id));

      this.notify();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
      }
    }
  }

  /**
   * Directly pastes a SMILES or CDXML string onto the active canvas document.
   * If in Tauri, uses native Rust parser and transaction engine (docPasteText).
   * Otherwise falls back to smilesToMolecule & stampMolecule.
   */
  public async pasteSmiles(smiles: string, center?: [number, number], docId?: string): Promise<boolean> {
    if (!smiles || !smiles.trim()) return false;
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return false;

    let pos = center;
    if (!pos) {
      const cx = (500 - doc.pan[0]) / doc.zoom;
      const cy = (350 - doc.pan[1]) / doc.zoom;
      pos = [cx, cy];
    }

    if (isTauri) {
      try {
        const res = await docPasteText(doc.id, smiles.trim(), pos);
        if (res && res.document_state) {
          doc.molecule = this.preserveMoleculeMetadata(res.document_state.molecule, doc.molecule);
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          await this.refreshNativeRaster(doc.id, true);
          doc.selectedAtomIds.clear();
          doc.selectedBondIds.clear();
          res.added_atom_ids.forEach(id => doc.selectedAtomIds.add(id));
          res.added_bond_ids.forEach(id => doc.selectedBondIds.add(id));
          this.notify();
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
          }
          return true;
        }
      } catch (err: unknown) {
        console.warn('Native docPasteText failed in pasteSmiles:', err);
      }
    }

    // Fallback: use smilesToMolecule then stampMolecule
    try {
      const { smilesToMolecule } = await import('@/plugin/pluginSdk');
      const mol = await smilesToMolecule(smiles, pos);
      if (mol && (mol.atoms.length > 0 || (mol.shapes && mol.shapes.length > 0))) {
        this.stampMolecule(mol, pos, undefined, undefined, undefined, doc.id);
        return true;
      }
    } catch (e) {
      console.error('Failed to paste SMILES to canvas:', e);
    }
    return false;
  }

  public async getStructurePreview(
    toolId: string,
    target: StructureTargetDto,
    customRotation?: number,
    customScale?: number,
    docId?: string
  ): Promise<StructurePreviewDto | null> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return null;
    try {
      if (doc.molecule && doc.molecule.atoms.length > 0) {
        await docOpen(doc.id, doc.molecule);
      }
      return await docGetStructurePreview(doc.id, toolId, target, customRotation, customScale);
    } catch (e) {
      console.warn('docGetStructurePreview error:', e);
      return null;
    }
  }

  public async applyStructureTool(
    toolId: string,
    target: StructureTargetDto,
    customRotation?: number,
    customScale?: number,
    docId?: string
  ): Promise<boolean> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return false;

    if (isTauri) {
      try {
        if (doc.molecule && doc.molecule.atoms.length > 0) {
          await docOpen(doc.id, doc.molecule);
        }
        const res = await docApplyStructureTool(doc.id, toolId, target, customRotation, customScale);
        if (res && res.document_state) {
          if (doc.molecule.atoms.length > 0 && res.document_state.molecule.atoms.length < doc.molecule.atoms.length) {
            console.error('docApplyStructureTool dropped atoms unexpectedly; skipping destructive assignment');
            return false;
          }
          doc.molecule = this.preserveMoleculeMetadata(res.document_state.molecule, doc.molecule);
          doc.isDirty = true;
          // Clear selection so newly placed structure renders in its clean final shape without blue halo / wrapper
          doc.selectedAtomIds.clear();
          doc.selectedBondIds.clear();
          // Optimistically notify canvas immediately for 0ms visual commit
          this.notify();
          this.queueSessionDraftSave(doc);
          // Refresh publisher-grade Skia raster asynchronously with debouncing
          this.refreshNativeRaster(doc.id, false);
          return true;
        }
      } catch (err: unknown) {
        notificationService.warn(
          t('msg.structure_placement_failed', 'Failed to place structure: {err}', { err: String(err) }),
          { source: 'StructureTool' }
        );
        return false;
      }
    }

    return false;
  }

  public async applyRingTool(
    ringType: string,
    target: RingTargetDto,
    customRotation?: number,
    customScale?: number,
    docId?: string
  ): Promise<boolean> {
    return await this.applyStructureTool(ringType, target, customRotation, customScale, docId);
  }

  public async applyChemTool(
    payload: import('../api/modules/documentSession').ChemToolPayloadDto,
    docId?: string
  ): Promise<boolean> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return false;

    if (isTauri) {
      try {
        if (doc.molecule && doc.molecule.atoms.length > 0) {
          await docOpen(doc.id, doc.molecule);
        }
        const { docApplyChemTool } = await import('../api/modules/documentSession');
        const res = await docApplyChemTool(doc.id, payload);
        if (res && res.document_state) {
          if (doc.molecule.atoms.length > 0 && res.document_state.molecule.atoms.length < doc.molecule.atoms.length) {
            console.error('docApplyChemTool dropped atoms unexpectedly; skipping destructive assignment');
            return false;
          }
          doc.molecule = this.preserveMoleculeMetadata(res.document_state.molecule, doc.molecule);
          doc.isDirty = true;
          // Auto select newly generated atoms & bonds, or keep selection cleanly
          if (res.new_atom_ids.length > 0 || res.new_bond_ids.length > 0) {
            doc.selectedAtomIds.clear();
            doc.selectedBondIds.clear();
            doc.selectedTextIds.clear();
            res.new_atom_ids.forEach(id => doc.selectedAtomIds.add(id));
            res.new_bond_ids.forEach(id => doc.selectedBondIds.add(id));
          } else if (res.new_text_ids && res.new_text_ids.length > 0) {
            doc.selectedAtomIds.clear();
            doc.selectedBondIds.clear();
            doc.selectedTextIds.clear();
            res.new_text_ids.forEach(id => doc.selectedTextIds.add(id));
          }
          this.notify();
          this.queueSessionDraftSave(doc);
          this.refreshNativeRaster(doc.id, false);
          return true;
        }
      } catch (err: unknown) {
        notificationService.warn(
          t('msg.chem_tool_failed', 'Chemical operation failed: {err}', { err: String(err) }),
          { source: 'ChemTool' }
        );
        return false;
      }
    } else {
      // Local web/wasm fallback for TextOperation & chemical tools
      if (payload.action === 'TextOperation') {
        const op = payload.payload?.op;
        if (op?.type === 'InsertText') {
          const p = op.payload;
          const align = (p.alignment === 'center' || p.alignment === 'right') ? p.alignment : 'left';
          const nextId = this.addTextAnnotation(
            {
              pos: p.pos,
              text: p.text,
              fontFamily: p.font_family,
              fontSize: p.font_size,
              color: p.color,
              bold: p.bold,
              italic: p.italic,
              alignment: align,
            },
            doc.id
          );
          doc.selectedAtomIds.clear();
          doc.selectedBondIds.clear();
          doc.selectedTextIds.clear();
          doc.selectedTextIds.add(nextId);
          this.notify();
          return true;
        } else if (op?.type === 'UpdateText') {
          const p = op.payload;
          const mol = doc.molecule;
          const align = (p.alignment === 'center' || p.alignment === 'right') ? p.alignment : (p.alignment ? 'left' as const : undefined);
          const updatedTexts: TextAnnotation[] = (mol.texts || []).map(t => {
            if (t.id !== p.id) return t;
            return {
              ...t,
              text: p.text !== undefined ? p.text : t.text,
              fontFamily: p.font_family !== undefined ? p.font_family : t.fontFamily,
              fontSize: p.font_size !== undefined ? p.font_size : t.fontSize,
              bold: p.bold !== undefined ? p.bold : t.bold,
              italic: p.italic !== undefined ? p.italic : t.italic,
              color: p.color !== undefined ? p.color : t.color,
              alignment: align !== undefined ? align : t.alignment,
            };
          });
          this.setMolecule({ ...mol, texts: updatedTexts }, true, doc.id);
          return true;
        }
      }
    }

    return false;
  }

  public async applyToolActionWithBackend(
    tool: string,
    _pos?: [number, number],
    _hitAtomId?: number,
    _hitBondId?: number,
    _extra?: string | number,
    _docId?: string
  ): Promise<boolean> {
    try {
      const { executeWasmAction } = await import('../plugin/wasmDispatcher');
      return await executeWasmAction(tool);
    } catch {
      return false;
    }
  }

  // --- Object Constraints & Parameters ---
  public toggleFixedLengths() {
    if (this.fixed_length > 0) {
      this.fixed_length = -1;
    } else {
      this.fixed_length = 1.0;
    }
    this.notify();
    notificationService.info(
      this.fixed_length > 0
        ? t('msg.fixed_lengths_on', 'Fixed Lengths: {val}x', { val: this.fixed_length.toFixed(1) })
        : t('msg.fixed_lengths_off', 'Fixed Lengths: OFF'),
      { source: 'Object' }
    );
  }

  public setFixedLength(val: number) {
    this.fixed_length = val;
    this.notify();
  }

  public toggleFixedAngles() {
    if (this.fixed_angle > 0) {
      this.fixed_angle = -1;
    } else {
      this.fixed_angle = 30.0;
    }
    this.notify();
    notificationService.info(
      this.fixed_angle > 0
        ? t('msg.fixed_angles_on', 'Fixed Angles: {val}°', { val: this.fixed_angle.toFixed(0) })
        : t('msg.fixed_angles_off', 'Fixed Angles: OFF'),
      { source: 'Object' }
    );
  }

  public setFixedAngle(val: number) {
    this.fixed_angle = val;
    this.notify();
  }

  public toggleShowStereochemistry() {
    const doc = this.activeDoc;
    if (!doc) return;
    const nextVal = !doc.style.show_stereochemistry;
    doc.style.show_stereochemistry = nextVal;
    this.notify();
    notificationService.info(
      nextVal
        ? t('msg.stereo_shown', 'Show Stereochemistry: ON')
        : t('msg.stereo_hidden', 'Show Stereochemistry: OFF'),
      { source: 'Object' }
    );
  }

  public async addFrame(frameType: 'brackets' | 'parentheses' | 'braces' | 'rect' | 'round_rect' | 'rect_shadow' | 'round_rect_shadow') {
    await dispatchWasmAction(`obj.frame_${frameType}`);
  }

  public async rotate180(axis: 'horizontal' | 'vertical') {
    await dispatchWasmAction(axis === 'vertical' ? 'obj.rotate_180_v' : 'obj.rotate_180_h');
  }

  public async flattenObjects() {
    await dispatchWasmAction('obj.flatten');
  }

  // --- Geometric Transformations ---
  public async rotateSelected(angleRad?: number) {
    const doc = this.activeDoc;
    const angle = typeof angleRad === 'number' ? angleRad : Math.PI / 2;
    if (doc && isTauri) {
      const atomIds = Array.from(doc.selectedAtomIds);
      const bondIds = Array.from(doc.selectedBondIds);
      const graphicIds = [
        ...Array.from(doc.selectedShapeIds),
        ...Array.from(doc.selectedArrowIds),
        ...Array.from(doc.selectedBracketIds),
      ];
      const textIds = Array.from(doc.selectedTextIds);
      try {
        const state = await docTransformSelection(doc.id, atomIds, bondIds, graphicIds, textIds, angle, 1.0);
        if (state) {
          if (state.raster && typeof createImageBitmap !== 'undefined') {
            const blob = new Blob([new Uint8Array(state.raster.png_bytes)], { type: 'image/png' });
            const bmp = await createImageBitmap(blob);
            doc.nativeRenderResult = {
              imageBitmap: bmp,
              bounds: state.raster.bounds,
              pageBounds: state.raster.page_bounds,
            };
          }
          doc.molecule = this.preserveMoleculeMetadata(state.molecule, doc.molecule);
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          this.notify();
          return;
        }
      } catch (e) {
        console.warn('docTransformSelection (rotate) failed:', e);
      }
    }

    const ids = Array.from(this.selectedAtomIds);
    const targets = ids.length > 0
      ? this.molecule.atoms.filter(a => ids.includes(a.id))
      : this.molecule.atoms;
    if (targets.length === 0) return;

    const cx = targets.reduce((s, a) => s + a.pos[0], 0) / targets.length;
    const cy = targets.reduce((s, a) => s + a.pos[1], 0) / targets.length;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const targetSet = new Set(targets.map(a => a.id));

    const nextAtoms = this.molecule.atoms.map(a => {
      if (!targetSet.has(a.id)) return a;
      const dx = a.pos[0] - cx;
      const dy = a.pos[1] - cy;
      return {
        ...a,
        pos: [cx + dx * cos - dy * sin, cy + dx * sin + dy * cos] as [number, number],
      };
    });
    this.setMolecule({ ...this.molecule, atoms: nextAtoms }, true);
  }

  public async translateSelectionWithBackend(
    docId: string,
    atomIds: number[],
    bondIds: number[],
    graphicIds: number[],
    textIds: number[],
    dx: number,
    dy: number
  ): Promise<boolean> {
    const doc = this.documents.get(docId) || this.activeDoc;
    if (!doc || !isTauri) return false;

    try {
      const state = await docTranslateSelection(doc.id, atomIds, bondIds, graphicIds, textIds, dx, dy);
      if (state) {
        if (state.raster && typeof createImageBitmap !== 'undefined') {
          const blob = new Blob([new Uint8Array(state.raster.png_bytes)], { type: 'image/png' });
          const bmp = await createImageBitmap(blob);
          doc.nativeRenderResult = {
            imageBitmap: bmp,
            bounds: state.raster.bounds,
            pageBounds: state.raster.page_bounds,
          };
        }
        doc.molecule = this.preserveMoleculeMetadata(state.molecule, doc.molecule);
        doc.isDirty = true;
        this.queueSessionDraftSave(doc);
        this.notify();
        return true;
      }
    } catch (e) {
      console.warn('docTranslateSelection failed:', e);
    }
    return false;
  }

  public async selectAtPointWithBackend(
    docId: string,
    x: number,
    y: number,
    tolerance?: number
  ): Promise<SelectionResultDto | null> {
    if (!isTauri) return null;
    return await docSelectAtPoint(docId, x, y, tolerance);
  }

  public async selectInRectWithBackend(
    docId: string,
    rect: [number, number, number, number]
  ): Promise<SelectionResultDto | null> {
    if (!isTauri) return null;
    return await docSelectInRect(docId, rect);
  }

  public async selectInPolygonWithBackend(
    docId: string,
    polygon: [number, number][]
  ): Promise<SelectionResultDto | null> {
    if (!isTauri) return null;
    return await docSelectInPolygon(docId, polygon);
  }

  public async alignSelected(mode: 'left' | 'right' | 'top' | 'bottom' | 'center_x' | 'center_y') {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      try {
        const atomIds = Array.from(doc.selectedAtomIds);
        const state = await docAlignSelected(doc.id, mode, atomIds);
        if (state) {
          doc.molecule = state.molecule;
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          await this.refreshNativeRaster(doc.id, true);
          this.notify();
          notificationService.success(t('msg.aligned_objects', 'Objects aligned: {mode}', { mode }), { source: 'Object' });
          return;
        }
      } catch (err) {
        console.warn('Native align failed, fallback to wasm action:', err);
      }
    }
    await dispatchWasmAction(`obj.align_${mode}`);
  }

  public async distributeSelected(direction: 'horizontal' | 'vertical') {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      try {
        const atomIds = Array.from(doc.selectedAtomIds);
        const state = await docDistributeSelected(doc.id, direction, atomIds);
        if (state) {
          doc.molecule = state.molecule;
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          await this.refreshNativeRaster(doc.id, true);
          this.notify();
          notificationService.success(t('msg.distributed_objects', 'Objects distributed: {direction}', { direction }), { source: 'Object' });
          return;
        }
      } catch (err) {
        console.warn('Native distribute failed, fallback to wasm action:', err);
      }
    }
    await dispatchWasmAction(direction === 'vertical' ? 'obj.distribute_v' : 'obj.distribute_h');
  }

  public async cleanUpStructure(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (isTauri) {
      try {
        const state = await docCleanUp(doc.id);
        if (state) {
          doc.molecule = this.preserveMoleculeMetadata(state.molecule, doc.molecule);
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          await this.refreshNativeRaster(doc.id, true);
          this.notify();
          notificationService.success(t('msg.cleanup_success', 'Structure cleaned up by Rust engine'), { source: 'Structure' });
          return;
        }
      } catch (err) {
        console.warn('Native clean up failed:', err);
      }
    }
    await dispatchWasmAction('struct.cleanup');
  }

  public async flipSelected(horizontal: boolean) {
    await dispatchWasmAction(horizontal ? 'obj.flip_h' : 'obj.flip_v');
  }

  public async centerSelectedOnPage() {
    await dispatchWasmAction('obj.center_page');
  }

  public async scaleSelected(scaleFactor: number) {
    if (!isFinite(scaleFactor) || scaleFactor <= 0.01) return;
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const atomIds = Array.from(doc.selectedAtomIds);
      const bondIds = Array.from(doc.selectedBondIds);
      const graphicIds = [
        ...Array.from(doc.selectedShapeIds),
        ...Array.from(doc.selectedArrowIds),
        ...Array.from(doc.selectedBracketIds),
      ];
      const textIds = Array.from(doc.selectedTextIds);
      try {
        const state = await docTransformSelection(doc.id, atomIds, bondIds, graphicIds, textIds, 0.0, scaleFactor);
        if (state) {
          if (state.raster && typeof createImageBitmap !== 'undefined') {
            const blob = new Blob([new Uint8Array(state.raster.png_bytes)], { type: 'image/png' });
            const bmp = await createImageBitmap(blob);
            doc.nativeRenderResult = {
              imageBitmap: bmp,
              bounds: state.raster.bounds,
              pageBounds: state.raster.page_bounds,
            };
          }
          doc.molecule = this.preserveMoleculeMetadata(state.molecule, doc.molecule);
          doc.isDirty = true;
          this.queueSessionDraftSave(doc);
          this.notify();
          return;
        }
      } catch (e) {
        console.warn('docTransformSelection (scale) failed:', e);
      }
    }

    const ids = Array.from(this.selectedAtomIds);
    const targets = ids.length > 0
      ? this.molecule.atoms.filter(a => ids.includes(a.id))
      : this.molecule.atoms;
    if (targets.length === 0) return;
    const cx = targets.reduce((s, a) => s + a.pos[0], 0) / targets.length;
    const cy = targets.reduce((s, a) => s + a.pos[1], 0) / targets.length;
    const targetSet = new Set(targets.map(a => a.id));
    const nextAtoms = this.molecule.atoms.map(a => {
      if (!targetSet.has(a.id)) return a;
      return {
        ...a,
        pos: [cx + (a.pos[0] - cx) * scaleFactor, cy + (a.pos[1] - cy) * scaleFactor] as [number, number],
      };
    });
    this.setMolecule({ ...this.molecule, atoms: nextAtoms }, true);
  }

  public async joinSelected(tolerance: number = 25.0) {
    const ids = Array.from(this.selectedAtomIds);
    if (ids.length < 2) {
      notificationService.warn(
        t('msg.select_atoms_to_join', 'Please select at least 2 atoms to join (⌘J)'),
        { source: 'Object' }
      );
      return;
    }
    const targetAtoms = this.molecule.atoms.filter(a => ids.includes(a.id));
    let mergedCount = 0;
    const idMap = new Map<number, number>();
    const toRemove = new Set<number>();

    for (let i = 0; i < targetAtoms.length; i++) {
      const a1 = targetAtoms[i];
      if (toRemove.has(a1.id)) continue;
      for (let j = i + 1; j < targetAtoms.length; j++) {
        const a2 = targetAtoms[j];
        if (toRemove.has(a2.id)) continue;
        const dx = a1.pos[0] - a2.pos[0];
        const dy = a1.pos[1] - a2.pos[1];
        if (Math.hypot(dx, dy) <= tolerance) {
          idMap.set(a2.id, a1.id);
          toRemove.add(a2.id);
          mergedCount++;
        }
      }
    }

    if (mergedCount === 0) {
      notificationService.info(
        t('msg.atoms_too_far', 'Selected atoms are too far apart to join'),
        { source: 'Object' }
      );
      return;
    }

    const nextAtoms = this.molecule.atoms.filter(a => !toRemove.has(a.id));
    const nextBonds = this.molecule.bonds
      .map(b => ({
        ...b,
        source: idMap.get(b.source) ?? b.source,
        target: idMap.get(b.target) ?? b.target,
      }))
      .filter(b => b.source !== b.target);

    this.setMolecule({ atoms: nextAtoms, bonds: nextBonds }, true);
    notificationService.success(
      t('msg.joined_atoms', 'Joined {count} atom(s)', { count: mergedCount }),
      { source: 'Object' }
    );
  }

  // --- UI Modal Controls ---
  public setCurrentColor(color: string) {
    this.currentColor = color;
    const selAtomIds = this.selectedAtomIds;
    const selBondIds = this.selectedBondIds;
    const selTextIds = this.selectedTextIds;

    // Apply color to selected atoms, bonds, and text annotations
    if (selAtomIds.size > 0 || selBondIds.size > 0 || selTextIds.size > 0) {
      const mol = this.molecule;
      const nextAtoms = mol.atoms.map(a => (selAtomIds.has(a.id) ? { ...a, color } : a));
      const nextBonds = mol.bonds.map(b => (selBondIds.has(b.id) ? { ...b, color } : b));
      const nextTexts = (mol.texts || []).map(t => (selTextIds.has(t.id) ? { ...t, color } : t));
      this.setMolecule({ ...mol, atoms: nextAtoms, bonds: nextBonds, texts: nextTexts }, true);
    }
    this.notify();
  }

  public setCurrentFont(fontUpdate: Partial<FontSettings>) {
    this.currentFont = { ...this.currentFont, ...fontUpdate };
    const selTextIds = this.selectedTextIds;
    const selAtomIds = this.selectedAtomIds;
    const mol = this.molecule;
    const texts = mol.texts;

    let hasChange = false;
    let nextTexts = texts || [];
    let nextAtoms = mol.atoms;

    if (selTextIds.size > 0 && texts) {
      nextTexts = texts.map(t => {
        if (!selTextIds.has(t.id)) return t;
        hasChange = true;
        return {
          ...t,
          fontFamily: fontUpdate.family || t.fontFamily,
          fontSize: fontUpdate.size || t.fontSize,
          bold: fontUpdate.bold !== undefined ? fontUpdate.bold : t.bold,
          italic: fontUpdate.italic !== undefined ? fontUpdate.italic : t.italic,
          alignment:
            fontUpdate.alignment === 'left' ||
            fontUpdate.alignment === 'center' ||
            fontUpdate.alignment === 'right'
              ? fontUpdate.alignment
              : t.alignment,
        };
      });
    }

    if (selAtomIds.size > 0) {
      nextAtoms = mol.atoms.map(a => {
        if (!selAtomIds.has(a.id)) return a;
        hasChange = true;
        return {
          ...a,
          fontFamily: fontUpdate.family || a.fontFamily,
          fontSize: fontUpdate.size || a.fontSize,
        };
      });
    }

    if (hasChange) {
      this.setMolecule({ ...mol, texts: nextTexts, atoms: nextAtoms }, true);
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

  public async loadSystemFonts() {
    try {
      const { getSystemFonts } = await import('../api/modules/workspace');
      const fonts = await getSystemFonts();
      if (fonts && fonts.length > 0) {
        this.systemFonts = fonts;
        this.notify();
      }
    } catch (e) {
      console.warn('Failed to load system fonts:', e);
    }
  }

  public setSettingsOpen(open: boolean) {
    this.isSettingsOpen = open;
    this.notify();
  }

  public setHelpOpen(
    open: boolean,
    tab: 'docs' | 'shortcuts' | 'about' = 'docs',
    docId = 'getting-started'
  ) {
    this.isHelpOpen = open;
    this.helpActiveTab = tab;
    this.helpActiveDocId = docId;
    if (open) {
      this.isShortcutsOpen = false;
      this.isAboutOpen = false;
    }
    this.notify();
  }

  public setShortcutsOpen(open: boolean) {
    this.isShortcutsOpen = open;
    if (open) {
      this.isHelpOpen = false;
      this.isAboutOpen = false;
    }
    this.notify();
  }

  public setAboutOpen(open: boolean) {
    this.isAboutOpen = open;
    if (open) {
      this.isHelpOpen = false;
      this.isShortcutsOpen = false;
    }
    this.notify();
  }

  public setCurveSettings(settings: Partial<CurveSettings>) {
    this.currentCurveSettings = { ...this.currentCurveSettings, ...settings };
    this.notify();
  }

  public setTextAlignment(alignment: FontSettings['alignment']) {
    this.setCurrentFont({ alignment });
  }

  public setLineSpacing(lineSpacing: number) {
    this.setCurrentFont({ lineSpacing });
  }

  public adjustFontSize(delta: number) {
    const nextSize = Math.max(8, Math.min(72, (this.currentFont.size || 14) + delta));
    this.setCurrentFont({ size: nextSize });
  }

  // --- File Dialog & Persistence ---
  private isDialogOpen = false;

  public async openFolderDialog(): Promise<void> {
    if (this.isDialogOpen) return;
    this.isDialogOpen = true;
    try {
      const selected = await openFolderDialog();
      if (selected) {
        await this.loadWorkspace(selected);
      }
    } catch (err) {
      console.error('Failed to open workspace directory:', err);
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
      for (const doc of this.documents.values()) {
        if (doc.filePath === filePath) {
          this.setActiveDocument(doc.id);
          window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: doc.id }));
          return doc;
        }
      }

      const loaded = await readChemicalFile(filePath);
      const isMd = loaded.format === 'markdown' || loaded.file_name.endsWith('.md') || loaded.file_name.endsWith('.markdown');
      const isCdxml = loaded.format === 'cdxml' || loaded.file_name.endsWith('.cdxml');

      const molecule = loaded.molecule;
      let nativeRenderResult: NativeCdxmlRenderState | undefined;

      if (isCdxml && loaded.raw_content) {
        if (isTauri) {
          try {
            const res = await renderCdxmlNativeImage(loaded.raw_content, 144);
            if (res && typeof createImageBitmap !== 'undefined') {
              const blob = new Blob([new Uint8Array(res.png_bytes)], { type: 'image/png' });
              const bmp = await createImageBitmap(blob);
              nativeRenderResult = {
                imageBitmap: bmp,
                bounds: res.bounds,
                pageBounds: res.page_bounds,
              };
            }
          } catch (e) {
            console.warn('Native CDXML rasterization failed, falling back to molecule rasterizer:', e);
          }
        }
      }

      if (!nativeRenderResult && !isMd && isTauri && (molecule.atoms.length > 0 || (molecule.shapes && molecule.shapes.length > 0) || (molecule.texts && molecule.texts.length > 0))) {
        try {
          const res = await renderMoleculeNativeImage(molecule, 144);
          if (res && typeof createImageBitmap !== 'undefined') {
            const blob = new Blob([new Uint8Array(res.png_bytes)], { type: 'image/png' });
            const bmp = await createImageBitmap(blob);
            nativeRenderResult = {
              imageBitmap: bmp,
              bounds: res.bounds,
              pageBounds: res.page_bounds,
            };
          }
        } catch (e) {
          console.warn('Native molecule rasterization failed on file open:', e);
        }
      }

      const current = this.activeDoc;
      if (current && !current.filePath && current.molecule.atoms.length === 0 && this.documents.size === 1) {
        current.fileName = loaded.file_name;
        current.filePath = loaded.file_path;
        current.format = loaded.format;
        current.originalFormat = loaded.original_format;
        current.capability = loaded.capability || (loaded.format === 'mol' || loaded.format === 'smiles' ? 'MoleculeOnly' : 'CadFull');
        current.molecule = molecule;
        current.initialMolecule = JSON.parse(JSON.stringify(molecule));
        current.history = [molecule];
        current.historyIndex = 0;
        current.isDirty = false;
        if (isMd) {
          current.surfaceKind = 'markdown';
          current.markdownContent = loaded.raw_content || DEFAULT_MARKDOWN_TEMPLATE;
          current.markdownMode = 'split';
        } else {
          current.surfaceKind = 'canvas';
          current.cdxmlContent = isCdxml ? loaded.raw_content : undefined;
          current.initialCdxmlContent = isCdxml ? loaded.raw_content : undefined;
          current.nativeRenderResult = nativeRenderResult;
        }
        if (isTauri) {
          try {
            await docOpen(current.id, molecule, loaded.raw_content, loaded.format, current.capability);
          } catch (e) {
            console.warn('Failed to sync document session to backend:', e);
          }
        }
        this.addRecentFileRecord(loaded.file_path, loaded.file_name, loaded.format, current.molecule);
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
          detail: { id: current.id, title: loaded.file_name }
        }));
        if (nativeRenderResult || molecule.atoms.length > 0) {
          this.fitToScreen(current.id);
        }
        return current;
      }

      const prefix = isMd ? 'markdown' : 'canvas';
      const newId = `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const newDoc = this.createDefaultDoc(newId, loaded.file_name);
      newDoc.filePath = loaded.file_path;
      newDoc.format = loaded.format;
      newDoc.originalFormat = loaded.original_format;
      newDoc.capability = loaded.capability || (loaded.format === 'mol' || loaded.format === 'smiles' ? 'MoleculeOnly' : 'CadFull');
      newDoc.molecule = molecule;
      newDoc.initialMolecule = JSON.parse(JSON.stringify(molecule));
      newDoc.history = [molecule];
      newDoc.metadata.title = loaded.file_name;
      if (isMd) {
        newDoc.surfaceKind = 'markdown';
        newDoc.markdownContent = loaded.raw_content || DEFAULT_MARKDOWN_TEMPLATE;
        newDoc.markdownMode = 'split';
      } else {
        newDoc.surfaceKind = 'canvas';
        newDoc.cdxmlContent = isCdxml ? loaded.raw_content : undefined;
        newDoc.initialCdxmlContent = isCdxml ? loaded.raw_content : undefined;
        newDoc.nativeRenderResult = nativeRenderResult;
      }

      if (isTauri) {
        try {
          await docOpen(newId, molecule, loaded.raw_content, loaded.format, newDoc.capability);
        } catch (e) {
          console.warn('Failed to sync document session to backend:', e);
        }
      }

      this.documents.set(newId, newDoc);
      this.activeDocId = newId;
      this.recordDocHistory(newId);
      this.addRecentFileRecord(loaded.file_path, loaded.file_name, loaded.format, molecule);
      this.notify();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-open-tab', {
          detail: { id: newId, title: newDoc.fileName }
        }));
        window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', {
          detail: newId
        }));
      }
      if (nativeRenderResult || molecule.atoms.length > 0) {
        this.fitToScreen(newDoc.id);
      }
      return newDoc;
    } catch (err) {
      console.error('Failed to read file:', err);
    }
  }

  public openMoleculeAsDocument(fileName: string, mol: Molecule): DocumentItem {
    const newId = `canvas_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const newDoc = this.createDefaultDoc(newId, fileName);
    newDoc.molecule = mol;
    newDoc.history = [mol];
    this.documents.set(newId, newDoc);
    this.activeDocId = newId;
    for (const [dId, doc] of this.documents) {
      doc.tabLifecycleState = dId === newId ? 'Resumed' : 'Paused';
    }
    this.recordDocHistory(newId);
    this.notify();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('chemdraw-open-tab', {
          detail: { id: newId, title: newDoc.fileName },
        })
      );
      window.dispatchEvent(
        new CustomEvent('chemdraw-focus-tab', {
          detail: newId,
        })
      );
    }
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
      if (doc.surfaceKind === 'markdown' || ext === 'md' || ext === 'markdown') {
        await saveTextFile(doc.filePath, doc.markdownContent || '');
      } else {
        await saveChemicalFile(doc.filePath, doc.molecule, ext, doc.id);
      }
      doc.isDirty = false;
      this.flushSessionDraft(doc);
      this.addRecentFileRecord(doc.filePath, doc.fileName, ext, doc.molecule);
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
        if (doc.surfaceKind === 'markdown' || chosenExt === 'md' || chosenExt === 'markdown') {
          await saveTextFile(chosenPath, doc.markdownContent || '');
        } else {
          await saveChemicalFile(chosenPath, doc.molecule, chosenExt, doc.id);
        }
        doc.filePath = chosenPath;
        doc.fileName = fileName;
        doc.format = chosenExt;
        doc.isDirty = false;
        this.flushSessionDraft(doc);
        this.addRecentFileRecord(chosenPath, fileName, chosenExt, doc.molecule);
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
        await saveChemicalFile(doc.filePath, doc.molecule, ext, doc.id);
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
        await saveChemicalFile(chosenPath, this.molecule, ext, this.activeDoc?.id);
      }
    } catch (err) {
      console.error('Export failed:', err);
    }
  }

  public get currentStyle(): ChemicalStyle {
    return this.activeDoc?.style || DEFAULT_CHEMICAL_STYLE;
  }

  public get currentPageSetup(): PageSetupConfig {
    return this.activeDoc?.pageSetup || DEFAULT_PAGE_SETUP;
  }

  public get currentMetadata(): DocumentMetadata {
    return this.activeDoc?.metadata || {
      title: this.currentFileName,
      author: '',
      organization: '',
      comments: '',
      keywords: [],
      created_at: Date.now(),
      updated_at: Date.now(),
      custom_properties: {},
    };
  }

  public setDocumentSettingsOpen(open: boolean) {
    this.isDocumentSettingsOpen = open;
    this.notify();
  }

  public setDocumentPropertiesOpen(open: boolean) {
    this.isDocumentPropertiesOpen = open;
    this.notify();
  }

  public setPageSetupOpen(open: boolean) {
    this.isPageSetupOpen = open;
    this.notify();
  }

  public setDocumentStyle(styleUpdate: Partial<ChemicalStyle>, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.style = { ...doc.style, ...styleUpdate, preset: 'Custom' };
    this.notify();
    window.dispatchEvent(new CustomEvent('chemdraw-style-changed', { detail: { docId: doc.id, style: doc.style } }));
  }

  public applyJournalPreset(preset: JournalPreset, docId?: string, scaleCoordinates: boolean = false) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const oldBondLen = doc.style?.bond_length || 42.0;
    const style: ChemicalStyle = { ...doc.style, preset };

    // Standard preset metadata lookup from 21 ChemDraw official specifications
    const meta = STATIONERY_OFFICIAL_PRESETS.find(p => p.id === preset || (p.id === 'RSC2Col' && preset === 'RSC') || (p.id === 'NatureResearch' && preset === 'Nature') || (p.id === 'NewA4' && preset === 'A4') || (p.id === 'NewSlide' && preset === 'Slide'));
    if (meta) {
      style.bond_length = meta.bondLengthPx;
      style.bond_stroke_width = Math.round(meta.lineWidthPt * 3.0 * 10) / 10;
      style.bold_width = Math.round(meta.boldWidthPt * 2.7 * 10) / 10;
      style.atom_font_size = parseFloat(meta.atomFont) || 10.0;
      style.atom_font_family = meta.atomFont.split(' ')[0] || 'Arial';
      style.caption_font_family = meta.captionFont.includes('Roman') ? 'Times New Roman' : (meta.captionFont.split(' ')[0] || 'Arial');
      style.caption_font_size = parseFloat(meta.captionFont) || 10.0;
      style.show_terminal_carbons = meta.showTerminalCarbons;
      style.chain_angle_deg = 120.0;

      if (preset === 'DarkMode') {
        style.bg_color = '#1e293b';
        style.fg_color = '#f8fafc';
      } else {
        style.bg_color = '#ffffff';
        style.fg_color = '#0f172a';
      }

      // Page layout alignment
      if (meta.id === 'NewA4' || preset === 'A4') {
        doc.pageSetup = { ...doc.pageSetup, paper_size: 'A4', orientation: 'Portrait', show_page_boundary: true };
      } else if (meta.id === 'NewSlide' || preset === 'Slide') {
        doc.pageSetup = { ...doc.pageSetup, orientation: 'Landscape', show_page_boundary: true };
      } else if (meta.id === 'AdvSynthCatal') {
        doc.pageSetup = { ...doc.pageSetup, tiles_across: 1, tiles_down: 2, show_tile_grid: true, show_page_boundary: true };
      } else if (meta.id === 'RSC1Col' || meta.id === 'JMolMod1Col') {
        doc.pageSetup = { ...doc.pageSetup, paper_size: 'Custom', show_page_boundary: true };
      } else if (meta.id === 'VerlagHelvChimActa') {
        doc.pageSetup = { ...doc.pageSetup, tiles_across: 2, tiles_down: 2, show_tile_grid: true, show_page_boundary: true };
      }
    }

    doc.style = style;

    // Scale coordinates if requested
    if (scaleCoordinates && doc.molecule.atoms.length > 0 && Math.abs(style.bond_length - oldBondLen) > 0.5) {
      const ratio = style.bond_length / oldBondLen;
      let sumX = 0;
      let sumY = 0;
      const count = doc.molecule.atoms.length;
      for (const a of doc.molecule.atoms) {
        sumX += a.pos[0];
        sumY += a.pos[1];
      }
      const cx = sumX / count;
      const cy = sumY / count;
      for (const a of doc.molecule.atoms) {
        a.pos = [cx + (a.pos[0] - cx) * ratio, cy + (a.pos[1] - cy) * ratio];
      }
      if (doc.molecule.arrows) {
        for (const arr of doc.molecule.arrows) {
          arr.start_pos = [cx + (arr.start_pos[0] - cx) * ratio, cy + (arr.start_pos[1] - cy) * ratio];
          arr.end_pos = [cx + (arr.end_pos[0] - cx) * ratio, cy + (arr.end_pos[1] - cy) * ratio];
        }
      }
      if (doc.molecule.texts) {
        for (const txt of doc.molecule.texts) {
          txt.pos = [cx + (txt.pos[0] - cx) * ratio, cy + (txt.pos[1] - cy) * ratio];
        }
      }
      doc.isDirty = true;
      this.recordDocHistory(doc.id);
    }

    this.notify();
    window.dispatchEvent(new CustomEvent('chemdraw-style-changed', { detail: { docId: doc.id, style: doc.style } }));
  }

  public setPageSetup(setupUpdate: Partial<PageSetupConfig>, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.pageSetup = { ...doc.pageSetup, ...setupUpdate };
    this.notify();
  }

  public setDocumentMetadata(metaUpdate: Partial<DocumentMetadata>, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.metadata = { ...doc.metadata, ...metaUpdate, updated_at: Date.now() };
    this.notify();
  }

  public createNewDocumentFromPreset(preset: JournalPreset, templateName?: string, mol?: Molecule): string {
    this.untitledCounter++;
    const id = `canvas_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const baseName = templateName ? (templateName.endsWith('.cdxml') ? templateName : `${templateName}.cdxml`) : `${t('doc.untitled_prefix', 'Untitled')}-${this.untitledCounter}.cdxml`;
    const newDoc = this.createDefaultDoc(id, baseName);
    this.documents.set(id, newDoc);
    if (isTauri) {
      docOpen(id, newDoc.molecule).catch((e) => {
        console.warn('Failed to initialize document session with backend:', e);
      });
    }
    this.activeDocId = id;
    this.applyJournalPreset(preset, id);
    if (mol) {
      newDoc.molecule = JSON.parse(JSON.stringify(mol));
      newDoc.history = [JSON.parse(JSON.stringify(mol))];
    }
    this.recordDocHistory(id);
    this.notify();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('chemdraw-open-tab', { detail: { id, title: newDoc.fileName } })
      );
      window.dispatchEvent(
        new CustomEvent('chemdraw-focus-tab', { detail: id })
      );
      window.dispatchEvent(
        new CustomEvent('chemdraw-active-doc-changed', { detail: id })
      );
    }
    return id;
  }

  public async openSampleDocument(sampleId: string): Promise<string | null> {
    if (!sampleId) return null;

    // 1. If it's directly a file path on disk (.cdxml)
    if (sampleId.endsWith('.cdxml')) {
      const doc = await this.loadChemicalFile(sampleId);
      if (doc) {
        this.fitToScreen(doc.id);
        return doc.id;
      }
      return null;
    }

    // 2. Normalize ID (strip prefix file.sample_ or sample_)
    const norm = sampleId.trim().toLowerCase().replace(/^file\.sample_/, '').replace(/^sample_/, '');

    // 3. Search in scanned sample files list
    const foundScanned = this.samplesList.find(
      s => s.id === norm ||
           s.command_id === sampleId ||
           s.command_id === `file.sample_${norm}` ||
           s.file_name.toLowerCase() === norm ||
           s.file_name.toLowerCase() === `${norm}.cdxml`
    );

    if (foundScanned && foundScanned.file_path) {
      const doc = await this.loadChemicalFile(foundScanned.file_path);
      if (doc) {
        this.fitToScreen(doc.id);
        return doc.id;
      }
    }

    // 4. Fallback: match via official metadata catalog
    const meta = getChemicalSampleById(sampleId);
    if (meta) {
      const candidates = [
        `/Users/mm/Documents/chemdraw-rs/assets/samples/${meta.fileName}`,
        `assets/samples/${meta.fileName}`,
        `samples/${meta.fileName}`,
        `./samples/${meta.fileName}`,
        `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Samples/${meta.fileName}`,
      ];
      for (const p of candidates) {
        try {
          const doc = await this.loadChemicalFile(p);
          if (doc) {
            this.fitToScreen(doc.id);
            return doc.id;
          }
        } catch (_) {}
      }
    }

    console.warn(`[DocumentStore] Unable to locate official sample for id "${sampleId}"`);
    return null;
  }

  public async saveAllDocuments(): Promise<number> {
    let savedCount = 0;
    for (const doc of this.documents.values()) {
      if (doc.isDirty) {
        if (doc.filePath) {
          const ok = await this.saveCurrentFile(doc.id);
          if (ok) savedCount++;
        } else {
          this.setActiveDocument(doc.id);
          const ok = await this.saveCurrentFileAs(undefined, doc.id);
          if (ok) savedCount++;
        }
      }
    }
    if (savedCount > 0) {
      window.dispatchEvent(
        new CustomEvent('chemdraw-toast', { detail: { message: t('msg.saved_all_docs', 'Saved all {count} documents', { count: savedCount }) } })
      );
    }
    return savedCount;
  }

  public async revertToInitial(docId?: string): Promise<boolean> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return false;
    let reverted = false;
    if (doc.filePath) {
      try {
        const loaded = await readChemicalFile(doc.filePath);
        doc.molecule = loaded.molecule;
        doc.history = [loaded.molecule];
        doc.historyIndex = 0;
        doc.isDirty = false;
        if ((loaded.format === 'cdxml' || doc.filePath.endsWith('.cdxml')) && loaded.raw_content && isTauri) {
          try {
            const res = await renderCdxmlNativeImage(loaded.raw_content, 144);
            if (res && typeof createImageBitmap !== 'undefined') {
              const blob = new Blob([new Uint8Array(res.png_bytes)], { type: 'image/png' });
              const bmp = await createImageBitmap(blob);
              doc.nativeRenderResult = {
                imageBitmap: bmp,
                bounds: res.bounds,
                pageBounds: res.page_bounds,
              };
            }
          } catch {
            await this.refreshNativeRaster(doc.id, true);
          }
        } else {
          await this.refreshNativeRaster(doc.id, true);
        }
        reverted = true;
      } catch (e) {
        console.error('Failed to revert from file:', e);
      }
    }
    if (!reverted && doc.initialMolecule) {
      doc.molecule = JSON.parse(JSON.stringify(doc.initialMolecule));
      if (doc.initialCdxmlContent) {
        doc.cdxmlContent = doc.initialCdxmlContent;
      }
      doc.history = [doc.molecule];
      doc.historyIndex = 0;
      doc.isDirty = false;
      await this.refreshNativeRaster(doc.id, true);
      reverted = true;
    } else if (!reverted && doc.history.length > 0) {
      doc.molecule = JSON.parse(JSON.stringify(doc.history[0]));
      if (doc.initialCdxmlContent) {
        doc.cdxmlContent = doc.initialCdxmlContent;
      }
      doc.historyIndex = 0;
      doc.isDirty = false;
      await this.refreshNativeRaster(doc.id, true);
      reverted = true;
    }
    if (reverted) {
      if (isTauri) {
        try {
          await docOpen(doc.id, doc.molecule);
        } catch (e) {
          console.warn('Failed to sync reverted document session to backend:', e);
        }
      }
      doc.selectedAtomIds.clear();
      doc.selectedBondIds.clear();
      doc.selectedArrowIds.clear();
      doc.selectedBracketIds.clear();
      doc.selectedTextIds.clear();
      doc.selectedShapeIds.clear();
      this.notify();
      window.dispatchEvent(
        new CustomEvent('chemdraw-toast', { detail: { message: t('msg.reverted_saved', 'Reverted to saved version') } })
      );
      return true;
    }
    return false;
  }

  public clearAnnotations(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    doc.molecule.texts = [];
    doc.selectedTextIds.clear();
    doc.isDirty = true;
    this.recordDocHistory(doc.id);
    this.notify();
    window.dispatchEvent(
      new CustomEvent('chemdraw-toast', { detail: { message: t('msg.cleared_annotations', 'Cleared all annotations and text') } })
    );
  }

  public async refreshRecentDocuments(): Promise<DocumentIndexRecord[]> {
    try {
      let recs: DocumentIndexRecord[] = [];
      if (isTauri) {
        recs = await dbListRecentDocuments(15);
      }
      if (!recs || recs.length === 0) {
        const local = localStorage.getItem('chemdraw_recent_files');
        if (local) {
          try {
            recs = JSON.parse(local);
          } catch {}
        }
      }
      this.recentDocuments = recs || [];
      this.notify();
      window.dispatchEvent(new CustomEvent('chemdraw-recent-updated', { detail: this.recentDocuments }));
      return this.recentDocuments;
    } catch (err) {
      console.warn('Failed to refresh recent documents:', err);
      return this.recentDocuments;
    }
  }

  private addRecentFileRecord(filePath: string, fileName: string, format: string, mol: Molecule) {
    const rec: DocumentIndexRecord = {
      id: `doc_${filePath.replace(/[/\\ .]/g, '_')}`,
      file_path: filePath,
      file_name: fileName,
      file_format: format,
      file_hash: `${Date.now()}`,
      atom_count: mol.atoms.length,
      bond_count: mol.bonds.length,
      updated_at: Math.floor(Date.now() / 1000),
    };
    try {
      const local = localStorage.getItem('chemdraw_recent_files');
      let list: DocumentIndexRecord[] = local ? JSON.parse(local) : [];
      list = list.filter(item => item.file_path !== filePath);
      list.unshift(rec);
      if (list.length > 20) list = list.slice(0, 20);
      localStorage.setItem('chemdraw_recent_files', JSON.stringify(list));
    } catch {}
    this.refreshRecentDocuments();
  }

  public async clearRecentDocuments(): Promise<void> {
    try {
      await dbClearRecentDocuments();
    } catch (e) {
      console.warn('dbClearRecentDocuments failed:', e);
    }
    try {
      localStorage.removeItem('chemdraw_recent_files');
    } catch {}
    this.recentDocuments = [];
    this.notify();
    window.dispatchEvent(new CustomEvent('chemdraw-recent-cleared'));
  }

  public async openRecentDocument(filePath: string): Promise<DocumentItem | null> {
    const doc = await this.loadChemicalFile(filePath);
    return doc || null;
  }

  // ==========================================
  // Stationery (.cds / .cdxml / .json) Scanning & Loading
  // ==========================================

  public async refreshStationery(): Promise<StationerySummary[]> {
    try {
      const items = await scanStationeryDirectories();
      this.stationeryList = items || [];
      this.notify();
      window.dispatchEvent(new CustomEvent('chemdraw-stationery-updated', { detail: this.stationeryList }));
      return this.stationeryList;
    } catch (err) {
      console.warn('Failed to scan stationery directories:', err);
      return this.stationeryList;
    }
  }

  public async loadCustomStationery(filePath: string, asNewDoc: boolean = true): Promise<string | null> {
    try {
      const result = await loadStationeryFile(filePath);
      if (asNewDoc) {
        const docId = this.createNewDocumentFromPreset('Custom', result.name);
        const doc = this.documents.get(docId);
        if (doc) {
          doc.style = { ...result.style };
          if (result.page_setup) {
            doc.pageSetup = { ...doc.pageSetup, ...result.page_setup };
          }
          this.notify();
          window.dispatchEvent(new CustomEvent('chemdraw-style-changed', { detail: { docId, style: doc.style } }));
        }
        return docId;
      } else {
        const doc = this.activeDoc;
        if (!doc) return null;
        this.setDocumentStyle(result.style, doc.id);
        if (result.page_setup) {
          this.setPageSetup(result.page_setup, doc.id);
        }
        return doc.id;
      }
    } catch (err) {
      console.error('Failed to load stationery from disk:', err);
      alert(t('msg.failed_load_stationery', 'Failed to load stationery: {err}', { err: String(err) }));
      return null;
    }
  }

  public async browseStationeryFile(asNewDoc: boolean = true): Promise<string | null> {
    try {
      const path = await openStationeryDialog();
      if (!path) return null;
      return await this.loadCustomStationery(path, asNewDoc);
    } catch (err) {
      console.error('Failed to browse stationery file:', err);
      return null;
    }
  }

  public async openStationeryDirectory(): Promise<string> {
    return await openStationeryFolder();
  }

  // ==========================================
  // Official ChemDraw Samples (.cdxml) Scanning & Loading
  // ==========================================

  public async refreshSamples(): Promise<SampleSummary[]> {
    try {
      const items = await scanSampleFiles();
      if (items && items.length > 0) {
        this.samplesList = items;
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-samples-updated', { detail: this.samplesList }));
        return this.samplesList;
      }
    } catch (err) {
      console.warn('Failed to scan sample files via native IPC, using official fallback:', err);
    }

    // Fallback: build from OFFICIAL_CHEMICAL_SAMPLES
    this.samplesList = OFFICIAL_CHEMICAL_SAMPLES.map(meta => ({
      id: meta.id,
      command_id: meta.commandId,
      name: meta.name,
      en_name: meta.enName,
      file_name: meta.fileName,
      file_path: `samples/${meta.fileName}`,
      category: meta.category,
      description: meta.description,
      atom_count: meta.defaultAtoms,
      bond_count: meta.defaultBonds,
      file_size: 0,
    }));
    this.notify();
    window.dispatchEvent(new CustomEvent('chemdraw-samples-updated', { detail: this.samplesList }));
    return this.samplesList;
  }

  public async openSamplesDirectory(): Promise<string> {
    try {
      return await openSamplesFolder();
    } catch (err) {
      console.error('Failed to open samples directory:', err);
      return '';
    }
  }
}

export const documentStore = new DocumentManager();
if (typeof window !== 'undefined') {
  (window as any).__CHEMDRAW_DOCUMENT_STORE__ = documentStore;
}

export function useDocumentStore(): DocumentManager {
  const [, setRev] = useState(0);

  useEffect(() => {
    return documentStore.subscribe(() => {
      setRev(r => r + 1);
    });
  }, []);

  return documentStore;
}