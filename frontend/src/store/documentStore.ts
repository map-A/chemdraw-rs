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
  TextRun,
  DrawingShape,
  FontSettings,
  CurveSettings,
  ChemicalStyle,
  JournalPreset,
  PageSetupConfig,
  DocumentMetadata,
} from '../types/chem';
import { DEFAULT_CHEMICAL_STYLE, DEFAULT_PAGE_SETUP, getPageGeometryPt } from '../types/chem';
import type { ChemOp } from '@/core';
import {
  openFolderDialog,
  openFileDialog,
  saveFileDialog,
  readWorkspaceDirectory,
  readChemicalFile,
  saveChemicalFile,
  saveTextFile,
  previewWorkspaceFile,
  watchWorkspaceDirectory,
  unwatchWorkspaceDirectory,
  type WorkspaceNode,
  type WorkspaceFilePreview,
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
  docSetPageSetup,
  type DocumentCapability,
  type DocumentStateDto,
  type RenderSceneDto,
  type FragmentSceneCacheState,
  type HitIndexDto,
  type XcdxPropertiesDto,
  createEmptyFragmentSceneCache,
  applySceneDiffToCache,
  cmdOpen,
  cmdDispatch,
  cmdPreview,
  cmdUndo,
  cmdRedo,
  cmdRepeat,
  cmdCheckSaveFidelity,
  cmdSave,
  cmdRecoverDrafts,
  docClose,
  docGet,
  docApplyOp,
  docSetMolecule,
  docSelectAtPoint,
  docSelectInRect,
  docSelectInPolygon,
  docTransformSelection,
  docStampCdxmlTemplate,
  type SelectionResultDto,
  docExportSelectionClipboard,
  docCopySelected,
  docCopyAsFormat,
  docCutSelected,
  docPasteText,
  docPasteClipboard,
  docPasteSpecial,
  docApplyChemTool,
  docCenterOnPage,
  docClearDocument,
  docAddFrame,
  docFlattenEntities,
  type RingTargetDto,
  type StructureTargetDto,
  type StructurePreviewDto,
  type StationeryFileResult,
  scanSampleFiles,
  openSamplesFolder,
  type SampleSummary,
  docFitViewport,
  docDeleteSelection,
  docGroupSelection,
  docUngroupSelection,
  docReorderShapes,
  docJoinSelectedAtoms,
  docSproutOrConnectBond,
  docMergeMoleculeSubgraph,
  docApplyStylePatch,
  docApplyStructureAction,
  docStampOrbital,
  type StylePatchParams,
} from '../api';
import {
  extractFontFromTextAnnotation,
  formatChemicalFormulaRuns,
  toTextRunDto,
} from '../utils/richTextRuns';
import {
  STATIONERY_OFFICIAL_PRESETS,
  type ActiveBracketPreset,
  type ActiveShapePreset,
  type OrbitalPresetId,
} from '../types/chem';
import { getChemicalSampleById, OFFICIAL_CHEMICAL_SAMPLES } from '../plugin/samples/chemicalSamples';
import { DEFAULT_MARKDOWN_TEMPLATE } from '../components/markdown';

export type TabLifecycleState = 'Resumed' | 'Paused' | 'Hibernated';

export interface DocumentItem {
  id: string;
  fileName: string;
  filePath: string | null;
  format: string;
  originalFormat?: string;
  capability?: DocumentCapability;
  surfaceKind?: 'canvas' | 'markdown' | 'readonly_preview';
  isPreview?: boolean;
  isMissingOnDisk?: boolean;
  readonlyPreview?: WorkspaceFilePreview;
  tabLifecycleState?: TabLifecycleState;
  renderScene?: RenderSceneDto;
  sceneCache?: FragmentSceneCacheState;
  hitIndex?: HitIndexDto;
  properties?: XcdxPropertiesDto;
  markdownContent?: string;
  markdownMode?: 'split' | 'edit' | 'preview';
  molecule: Molecule;
  initialMolecule?: Molecule;
  canUndo: boolean;
  canRedo: boolean;
  undoLabel?: string;
  redoLabel?: string;
  canRepeat?: boolean;
  repeatLabel?: string;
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
    formula: false,
    alignment: 'left',
    lineSpacing: 1.2,
  };
  private inlineStyleInterceptor: ((patch: Partial<FontSettings>, color?: string) => boolean) | null = null;

  public registerInlineStyleInterceptor(
    fn: ((patch: Partial<FontSettings>, color?: string) => boolean) | null
  ): void {
    this.inlineStyleInterceptor = fn;
  }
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
  public workspacePath: string = '';
  public workspaceName: string = '';
  public recentWorkspaces: string[] = [];

  constructor() {
    this.documents.clear();
    this.activeDocId = '';
    this.createNewDocument();
    this.loadStoredRecentWorkspaces();
    this.refreshRecentDocuments();
    this.refreshStationery();
    this.refreshSamples();
    this.loadSystemFonts();
    if (typeof window !== 'undefined' && isTauri) {
      try {
        const lastWs = localStorage.getItem('chemdraw_last_workspace');
        if (lastWs) {
          let storedExpanded: string[] | undefined;
          try {
            const rawExp = localStorage.getItem(`chemdraw_ws_expanded:${lastWs}`);
            if (rawExp) {
              const parsed = JSON.parse(rawExp) as unknown;
              if (Array.isArray(parsed)) {
                storedExpanded = parsed.filter((x): x is string => typeof x === 'string');
              }
            }
          } catch {
            // ignore
          }
          const showHidden = localStorage.getItem('chemdraw_explorer_show_hidden') === 'true';
          void this.loadWorkspace(lastWs, {
            includeHidden: showHidden,
            expandedPaths: storedExpanded,
          });
        }
      } catch {
        // ignore
      }
    }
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
      sceneCache: createEmptyFragmentSceneCache(),
      markdownContent: isMd ? DEFAULT_MARKDOWN_TEMPLATE : undefined,
      markdownMode: 'split',
      molecule: { atoms: [], bonds: [] },
      initialMolecule: { atoms: [], bonds: [] },
      canUndo: false,
      canRedo: false,
      undoLabel: undefined,
      redoLabel: undefined,
      canRepeat: false,
      repeatLabel: undefined,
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

  private sceneSyncTimer: ReturnType<typeof setTimeout> | null = null;
  public async refreshNativeRaster(docId?: string, immediate = false): Promise<void> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    if (doc.surfaceKind === 'markdown') return;

    const doSync = async () => {
      try {
        const st = await docGet(doc.id);
        if (st) {
          await this.syncBackendState(doc.id, st, false);
        }
      } catch (err) {
        console.warn('refreshNativeRaster scene sync failed:', err);
      }
    };

    if (immediate) {
      if (this.sceneSyncTimer) {
        clearTimeout(this.sceneSyncTimer);
        this.sceneSyncTimer = null;
      }
      await doSync();
    } else {
      if (this.sceneSyncTimer) {
        clearTimeout(this.sceneSyncTimer);
      }
      this.sceneSyncTimer = setTimeout(() => {
        void doSync();
      }, 40);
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
        try {
          const recovered = await cmdRecoverDrafts();
          if (recovered && recovered.length > 0) {
            let restoredAny = false;
            for (const st of recovered) {
              const did = st.doc_id || `recovered_${Date.now()}`;
              if (this.documents.has(did)) continue;
              const fileName = st.title || t('doc.untitled_doc', 'Untitled.xcdx');
              const newDoc = this.createDefaultDoc(did, fileName);
              newDoc.format = st.format || 'xcdx';
              newDoc.capability = 'CadFull';
              newDoc.isDirty = st.is_dirty ?? true;
              this.documents.set(did, newDoc);
              await this.syncBackendState(did, st, newDoc.isDirty);
              if (!this.activeDocId) this.activeDocId = did;
              restoredAny = true;
            }
            if (restoredAny) {
              this.notify();
              return true;
            }
          }
        } catch (err) {
          console.warn('cmdRecoverDrafts fallback to metadata drafts:', err);
        }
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
              newDoc.isDirty = draft.is_dirty;
              this.documents.set(draft.doc_id, newDoc);
              if (isTauri) {
                void docOpen(draft.doc_id, mol).then((st) => {
                  if (st) void this.syncBackendState(draft.doc_id, st, false);
                });
              }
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

  private viewportListeners = new Set<() => void>();
  private hoverListeners = new Set<() => void>();

  public subscribeViewport(listener: () => void): () => void {
    this.viewportListeners.add(listener);
    return () => {
      this.viewportListeners.delete(listener);
    };
  }

  public subscribeHover(listener: () => void): () => void {
    this.hoverListeners.add(listener);
    return () => {
      this.hoverListeners.delete(listener);
    };
  }

  private notifyViewport() {
    for (const listener of this.viewportListeners) {
      listener();
    }
  }

  private notifyHover() {
    for (const listener of this.hoverListeners) {
      listener();
    }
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
    return doc ? doc.canUndo : false;
  }

  public getCanRedo(docId?: string): boolean {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    return doc ? doc.canRedo : false;
  }

  public async syncBackendState(
    docId: string,
    state: DocumentStateDto,
    markDirty = true
  ): Promise<void> {
    const doc = this.documents.get(docId);
    if (!doc) return;
    doc.molecule = this.preserveMoleculeMetadata(state.molecule, doc.molecule);
    doc.canUndo = state.can_undo;
    doc.canRedo = state.can_redo;
    doc.undoLabel = state.undo_label ?? undefined;
    doc.redoLabel = state.redo_label ?? undefined;
    doc.canRepeat = state.can_repeat ?? state.can_redo;
    doc.repeatLabel = state.repeat_label ?? state.redo_label ?? undefined;
    if (state.format) doc.format = state.format;
    if (state.properties) doc.properties = state.properties;
    doc.capability = 'CadFull';

    if (state.scene_diff) {
      if (!doc.sceneCache) {
        doc.sceneCache = createEmptyFragmentSceneCache();
      }
      doc.renderScene = applySceneDiffToCache(doc.sceneCache, state.scene_diff);
      doc.hitIndex = state.scene_diff.hit_index;
    } else if (state.scene) {
      doc.renderScene = state.scene;
    } else if (doc.molecule.atoms.length === 0 && (!doc.molecule.shapes || doc.molecule.shapes.length === 0)) {
      doc.renderScene = undefined;
      doc.sceneCache = createEmptyFragmentSceneCache();
    }

    if (markDirty) {
      doc.isDirty = state.is_dirty ?? true;
      if (doc.isDirty) {
        doc.isPreview = false;
      }
      this.queueSessionDraftSave(doc);
    } else if (typeof state.is_dirty === 'boolean') {
      doc.isDirty = state.is_dirty;
      if (doc.isDirty) {
        doc.isPreview = false;
      }
    }
    this.notify();
  }

  public applyTransaction(op: ChemOp, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    void docApplyOp(doc.id, op)
      .then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      })
      .catch((err) => {
        console.warn('Backend docApplyOp failed:', err);
      });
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
    return next;
  }

  public setMolecule(newMol: Molecule, commitHistory = true, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (!doc.initialMolecule && doc.molecule) {
      doc.initialMolecule = structuredClone(doc.molecule);
    }
    this.preserveMoleculeMetadata(newMol, doc.molecule);
    doc.molecule = newMol;
    doc.isDirty = true;
    if (isTauri) {
      void docSetMolecule(doc.id, newMol, commitHistory)
        .then((state) => {
          if (state) void this.syncBackendState(doc.id, state, commitHistory);
        })
        .catch(() => {});
    } else {
      this.notify();
    }
  }

  public setTransientMolecule(newMol: Molecule, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    this.preserveMoleculeMetadata(newMol, doc.molecule);
    doc.molecule = newMol;
    this.notify();
  }

  public setMoleculeWithPrev(newMol: Molecule, _prevMol: Molecule, docId?: string) {
    this.setMolecule(newMol, true, docId);
  }

  public async undo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    try {
      const state = await cmdUndo(doc.id);
      if (state) {
        await this.syncBackendState(doc.id, state, state.is_dirty ?? state.can_undo);
      }
    } catch (e) {
      console.warn('Backend cmdUndo failed:', e);
    }
  }

  public async redo(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    try {
      const state = await cmdRedo(doc.id);
      if (state) {
        await this.syncBackendState(doc.id, state, state.is_dirty ?? true);
      }
    } catch (e) {
      console.warn('Backend cmdRedo failed:', e);
    }
  }

  public setActiveTool(tool: ChemTool) {
    this.activeTool = tool;
    if (tool !== 'template') {
      this.activeTemplate = null;
    }
    this.notify();
  }

  public activeShapePreset: ActiveShapePreset = {
    shapeType: 'rectangle',
    filled: false,
    dashed: false,
  };

  public activeBracketPreset: ActiveBracketPreset = {
    bracketType: 'polymer',
    subscript: 'n',
  };

  public activeOrbitalPreset: OrbitalPresetId = 'p_orbital_v';

  public setActiveToolWithPreset(
    tool: ChemTool,
    preset?: {
      shape?: ActiveShapePreset;
      bracket?: ActiveBracketPreset;
      orbital?: OrbitalPresetId;
      arrowStroke?: 'plain' | 'dashed' | 'bold';
    }
  ) {
    if (preset?.shape) {
      this.activeShapePreset = { ...preset.shape };
    }
    if (preset?.bracket) {
      this.activeBracketPreset = { ...preset.bracket };
    }
    if (preset?.orbital) {
      this.activeOrbitalPreset = preset.orbital;
    }
    if (preset?.arrowStroke) {
      this.currentCurveSettings = {
        ...this.currentCurveSettings,
        strokeStyle: preset.arrowStroke,
      };
    }
    this.setActiveTool(tool);
  }

  public async stampOrbitalAt(
    orbitalType: OrbitalPresetId,
    atomId: number | null,
    pos: [number, number],
    docId?: string
  ) {
    const doc = this.ensureDoc(docId);
    if (!isTauri) return;
    try {
      const state = await docStampOrbital(doc.id, orbitalType, atomId, pos, this.currentColor);
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
    } catch (err) {
      console.warn('docStampOrbital failed:', err);
    }
  }

  public async promoteActiveDocToCad(docId?: string): Promise<boolean> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return false;
    doc.capability = 'CadFull';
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

    // Sync active toolbar font & color from selected TextBox (without IPC mutation)
    if (nextTexts.size > 0 && !this.inlineStyleInterceptor) {
      const firstId = Array.from(nextTexts)[0];
      const ann = (doc.molecule.texts || []).find(tx => tx.id === firstId);
      if (ann) {
        const extracted = extractFontFromTextAnnotation(ann, this.currentFont, this.currentColor);
        this.currentFont = { ...this.currentFont, ...extracted.font };
        if (extracted.color) {
          this.currentColor = extracted.color;
        }
      }
    } else if (nextTexts.size === 0 && nextAtoms.size === 1 && !this.inlineStyleInterceptor) {
      const atomId = Array.from(nextAtoms)[0];
      const atom = doc.molecule.atoms.find(a => a.id === atomId);
      if (atom) {
        const atomExt = atom as Atom & { font_family?: string; font_size?: number };
        if (typeof atom.color === 'string') {
          this.currentColor = atom.color;
        }
        if (atomExt.font_family || atomExt.font_size) {
          this.currentFont = {
            ...this.currentFont,
            family: atomExt.font_family || this.currentFont.family,
            size: atomExt.font_size || this.currentFont.size,
          };
        }
      }
    }

    this.notify();
    const totalSelected =
      nextAtoms.size +
      nextBonds.size +
      nextArrows.size +
      nextBrackets.size +
      nextTexts.size +
      nextShapes.size;
    if (totalSelected > 0 && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-selection-context-changed'));
    }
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

  public lastAction: { type: string; payload?: unknown } | null = null;

  public setLastAction(action: { type: string; payload?: unknown }) {
    this.lastAction = action;
  }

  public async repeatLastAction(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (isTauri) {
      try {
        const sel = this.collectSelectedIds(doc);
        const state = await cmdRepeat(
          doc.id,
          sel.atomIds,
          sel.bondIds,
          sel.graphicIds,
          sel.textIds
        );
        if (state) {
          await this.syncBackendState(doc.id, state, state.is_dirty ?? true);
          return;
        }
      } catch (err) {
        console.warn('Backend cmdRepeat failed:', err);
      }
    }
    notificationService.info(t('msg.no_prior_action', 'No prior action to repeat'), {
      source: 'Edit',
    });
  }

  public async copyPngToClipboard(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !this.hasCanvasEntities(doc)) {
      notificationService.warn(t('msg.canvas_empty_copy', 'Canvas is empty, cannot copy image'), {
        source: 'Clipboard',
      });
      return;
    }
    if (isTauri) {
      try {
        const sel = this.collectSelectedIds(doc);
        await docCopyAsFormat(
          doc.id,
          'png',
          sel.atomIds,
          sel.bondIds,
          sel.graphicIds,
          sel.textIds
        );
        notificationService.success(
          t('msg.copied_png_300dpi', 'Copied 300 DPI PNG image to clipboard'),
          { source: 'Clipboard' }
        );
        return;
      } catch (err) {
        console.warn('Native docCopyAsFormat(png) failed:', err);
      }
    }
    try {
      const bytes = await exportBinaryFormat(doc.molecule, 'png');
      const blob = new Blob([new Uint8Array(bytes)], { type: 'image/png' });
      if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        notificationService.success(
          t('msg.copied_png_300dpi', 'Copied 300 DPI PNG image to clipboard'),
          { source: 'Clipboard' }
        );
      } else {
        notificationService.warn(
          t('msg.clipboard_restricted', 'Binary clipboard access restricted by browser'),
          { source: 'Clipboard' }
        );
      }
    } catch (err) {
      console.warn('Failed to copy PNG to clipboard:', err);
    }
  }

  public setPanZoom(pan: [number, number], zoom: number, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const clampedZoom = Number.isFinite(zoom) ? Math.min(Math.max(zoom, 0.1), 8.0) : 1.0;
    const safePan: [number, number] = [
      Number.isFinite(pan[0]) ? pan[0] : 0,
      Number.isFinite(pan[1]) ? pan[1] : 0,
    ];
    if (
      Math.abs(doc.pan[0] - safePan[0]) < 1e-4 &&
      Math.abs(doc.pan[1] - safePan[1]) < 1e-4 &&
      Math.abs(doc.zoom - clampedZoom) < 1e-5
    ) {
      return;
    }
    doc.pan = safePan;
    doc.zoom = clampedZoom;
    this.notifyViewport();
  }

  // Active canvas viewport dimensions (updated by InfiniteCanvas ResizeObserver)
  public viewportSize: [number, number] = [1000, 700];

  public setViewportSize(width: number, height: number) {
    if (width > 50 && height > 50) {
      const wasDefault = this.viewportSize[0] === 1000 && this.viewportSize[1] === 700;
      this.viewportSize = [width, height];
      const doc = this.activeDoc;
      if (wasDefault && doc && doc.surfaceKind === 'canvas' && doc.pan[0] === 0 && doc.pan[1] === 0 && doc.zoom === 1.0) {
        this.centerBlankPage(doc.id);
      }
    }
  }

  public fitToPage(docId?: string, padding = 36) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const [vw, vh] = this.viewportSize;
    const { sheetRect } = getPageGeometryPt(doc.pageSetup);
    const [minX, minY, maxX, maxY] = sheetRect;
    const sheetW = Math.max(100, maxX - minX);
    const sheetH = Math.max(100, maxY - minY);
    const availW = Math.max(100, vw - padding * 2);
    const availH = Math.max(100, vh - padding * 2);
    const zoom = Math.min(2.5, Math.max(0.2, Math.min(availW / sheetW, availH / sheetH)));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    doc.zoom = zoom;
    doc.pan = [vw / 2 - centerX * zoom, vh / 2 - centerY * zoom];
    this.notifyViewport();
  }

  public centerBlankPage(docId?: string, topPadding = 32) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const [vw] = this.viewportSize;
    const { sheetRect } = getPageGeometryPt(doc.pageSetup);
    const [minX, minY, maxX] = sheetRect;
    const sheetW = Math.max(100, maxX - minX);
    const zoom = Math.min(1.0, Math.max(0.25, (vw - 64) / sheetW));
    const centerX = (minX + maxX) / 2;
    doc.zoom = zoom;
    doc.pan = [vw / 2 - centerX * zoom, topPadding - minY * zoom];
    this.notifyViewport();
  }

  public async fitToScreen(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const [vw, vh] = this.viewportSize;
    if (isTauri) {
      const res = await docFitViewport(doc.id, vw, vh, 56);
      if (res) {
        doc.pan = res.pan;
        doc.zoom = Math.max(0.1, Number.isFinite(res.zoom) ? res.zoom : 1.0);
        this.notifyViewport();
        return;
      }
    }
    this.fitToPage(doc.id);
  }

  public setHovered(atomId: number | null, bondId: number | null, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (doc.hoveredAtomId === atomId && doc.hoveredBondId === bondId) return;
    doc.hoveredAtomId = atomId;
    doc.hoveredBondId = bondId;
    this.notifyHover();
  }

  public createNewDocument(kind: 'canvas' | 'markdown' = 'canvas'): string {
    this.untitledCounter++;
    const id = `${kind}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const ext = kind === 'markdown' ? 'md' : 'xcdx';
    const newDoc = this.createDefaultDoc(id, `${t('doc.untitled_prefix', 'Untitled')}-${this.untitledCounter}.${ext}`);
    if (kind === 'markdown') {
      newDoc.surfaceKind = 'markdown';
      newDoc.format = 'markdown';
      newDoc.markdownContent = DEFAULT_MARKDOWN_TEMPLATE;
      newDoc.markdownMode = 'split';
    }
    this.documents.set(id, newDoc);
    if (kind === 'canvas') {
      this.centerBlankPage(id);
    }
    if (isTauri) {
      docOpen(id, newDoc.molecule)
        .then(() => {
          if (kind === 'canvas') {
            return loadStationeryFile('embedded://ACS Document 1996.cds').then((res) => {
              const target = this.documents.get(id);
              if (!res || !target || target.filePath) return;
              target.style = { ...res.style };
              if (res.page_setup) {
                target.pageSetup = { ...target.pageSetup, ...res.page_setup, show_page_boundary: true };
                void docSetPageSetup(id, target.pageSetup);
              }
              this.centerBlankPage(id);
              this.notify();
            });
          }
        })
        .catch((e) => {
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
    doc.isPreview = false;
    this.notify();
  }

  public pinDocument(docId: string) {
    const doc = this.documents.get(docId);
    if (!doc || !doc.isPreview) return;
    doc.isPreview = false;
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

  private collectSelectedIds(doc: DocumentItem) {
    const atomIds = Array.from(doc.selectedAtomIds);
    const bondIds = Array.from(doc.selectedBondIds);
    const arrowIds = Array.from(doc.selectedArrowIds);
    const bracketIds = Array.from(doc.selectedBracketIds);
    const shapeIds = Array.from(doc.selectedShapeIds);
    const textIds = Array.from(doc.selectedTextIds);
    return {
      atomIds,
      bondIds,
      arrowIds,
      bracketIds,
      shapeIds,
      textIds,
      graphicIds: [...shapeIds, ...arrowIds, ...bracketIds],
    };
  }

  private buildArrowEntityPayload(arrow: ReactionArrow): Record<string, unknown> {
    const typeMap: Record<string, string> = {
      equilibrium: 'Equilibrium',
      resonance: 'Resonance',
      retrosynthetic: 'Retrosynthetic',
      retro: 'Retrosynthetic',
      hollow: 'Hollow',
      half_left: 'HalfLeft',
      fishhook_left: 'HalfLeft',
      half_right: 'HalfRight',
      fishhook_right: 'HalfRight',
      no_head: 'NoHead',
      line: 'NoHead',
    };
    const rawType = arrow.arrow_type.toLowerCase();
    let arrowType = typeMap[rawType] ?? 'Full';
    if (!typeMap[rawType] && arrow.arrowhead_end) {
      const endMap: Record<string, string> = {
        full: 'Full',
        half_left: 'HalfLeft',
        half_right: 'HalfRight',
        none: 'NoHead',
      };
      arrowType = endMap[arrow.arrowhead_end] ?? 'Full';
    }
    if ((arrow.fill_style === 'closed' || arrow.fill_style === 'plain') && arrowType === 'Full') {
      arrowType = 'Hollow';
    }
    if (arrow.stroke_style === 'doubled' && arrowType === 'Full') {
      arrowType = 'Equilibrium';
    }
    return {
      Arrow: {
        id: arrow.id,
        start: arrow.start_pos,
        end: arrow.end_pos,
        arrow_type: arrowType,
        head_size: 1000.0,
        stroke_width: arrow.line_width ?? (arrow.stroke_style === 'bold' ? 2.2 : 1.0),
        dashed: arrow.stroke_style === 'dashed' || rawType === 'dashed',
        color_idx: 0,
        fill_color_idx: null,
        shaft_spacing: null,
        head_width: 250.0,
        head_center_size: 875.0,
        center: null,
        angular_size: null,
      },
    };
  }

  private buildBracketEntityPayload(bracket: DrawingBracket): Record<string, unknown> {
    const bType = bracket.bracket_type.toLowerCase();
    const bracketType =
      bType === 'round' || bType === 'curve' || bType === 'parenthesis' || bType === 'parentheses'
        ? 'Round'
        : bType === 'curly' || bType === 'brace' || bType === 'braces'
          ? 'Curly'
          : 'Square';
    const resolvedLabel =
      bracket.subscript !== undefined
        ? bracket.subscript || null
        : bType === 'polymer'
          ? 'n'
          : null;
    return {
      Bracket: {
        id: bracket.id,
        bounds: [
          Math.min(bracket.start_pos[0], bracket.end_pos[0]),
          Math.min(bracket.start_pos[1], bracket.end_pos[1]),
          Math.max(bracket.start_pos[0], bracket.end_pos[0]),
          Math.max(bracket.start_pos[1], bracket.end_pos[1]),
        ],
        bracket_type: bracketType,
        charge_label: resolvedLabel,
        color_idx: 0,
        lip_size: null,
        single_sided: false,
      },
    };
  }

  private buildShapeEntityPayload(shape: DrawingShape): Record<string, unknown> {
    const minX = Math.min(shape.start_pos[0], shape.end_pos[0]);
    const minY = Math.min(shape.start_pos[1], shape.end_pos[1]);
    const maxX = Math.max(shape.start_pos[0], shape.end_pos[0]);
    const maxY = Math.max(shape.start_pos[1], shape.end_pos[1]);
    const sw = Math.max(shape.line_width ?? 1.0, 0.8);
    const dashed = shape.line_style === 'dashed';
    const filled = Boolean(shape.fill_color && shape.fill_color !== 'none' && shape.fill_color !== 'transparent');
    const st = shape.shape_type.toLowerCase();
    if (st === 'line') {
      return { Line: { id: shape.id, start: shape.start_pos, end: shape.end_pos, stroke_width: sw, dashed, color_idx: 0 } };
    }
    if (st === 'circle') {
      return {
        Circle: {
          id: shape.id,
          center: [(minX + maxX) * 0.5, (minY + maxY) * 0.5],
          radius: Math.max(Math.hypot(maxX - minX, maxY - minY) * 0.5, 2.0),
          stroke_width: sw,
          filled,
          dashed,
          color_idx: 0,
          fill_color_idx: filled ? 0 : null,
        },
      };
    }
    if (st === 'oval' || st === 'ellipse') {
      return {
        Oval: {
          id: shape.id,
          center: [(minX + maxX) * 0.5, (minY + maxY) * 0.5],
          radius_x: Math.max((maxX - minX) * 0.5, 2.0),
          radius_y: Math.max((maxY - minY) * 0.5, 2.0),
          stroke_width: sw,
          filled,
          dashed,
          color_idx: 0,
          fill_color_idx: filled ? 0 : null,
          shaded: shape.fill_type === 'shaded',
          rotation: 0,
          basis_u: null,
          basis_v: null,
        },
      };
    }
    return {
      Rectangle: {
        id: shape.id,
        bounds: [minX, minY, maxX, maxY],
        stroke_width: sw,
        filled,
        dashed,
        color_idx: 0,
        fill_color_idx: filled ? 0 : null,
        corner_radius: shape.corner_radius ?? (st.includes('round') ? 6.0 : null),
        shaded: shape.fill_type === 'shaded',
        shadow_size: null,
        shadow_dir: null,
      },
    };
  }

  public async clearCurrentCanvas(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    this.clearSelection(doc.id);
    if (isTauri) {
      const state = await docClearDocument(doc.id);
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
    } else {
      doc.molecule = { atoms: [], bonds: [] };
      this.notify();
    }
  }

  public clearRecentFiles() {
    window.dispatchEvent(new CustomEvent('chemdraw-clear-recent-files'));
  }

  public hasSelection(targetDoc?: DocumentItem | null): boolean {
    const doc = targetDoc ?? this.activeDoc;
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

  public hasChemicalSelection(targetDoc?: DocumentItem | null): boolean {
    const doc = targetDoc ?? this.activeDoc;
    if (!doc) return false;
    return doc.selectedAtomIds.size > 0 || doc.selectedBondIds.size > 0;
  }

  public hasCanvasEntities(targetDoc?: DocumentItem | null): boolean {
    const doc = targetDoc ?? this.activeDoc;
    if (!doc) return false;
    return (
      doc.molecule.atoms.length > 0 ||
      doc.molecule.bonds.length > 0 ||
      (doc.molecule.shapes?.length ?? 0) > 0 ||
      (doc.molecule.arrows?.length ?? 0) > 0 ||
      (doc.molecule.brackets?.length ?? 0) > 0 ||
      (doc.molecule.texts?.length ?? 0) > 0 ||
      (doc.renderScene?.nodes.length ?? 0) > 0
    );
  }

  public isActiveCanvasEditable(): boolean {
    const doc = this.activeDoc;
    if (!doc) return false;
    return !doc.surfaceKind || doc.surfaceKind === 'canvas';
  }

  private applyPastedSelection(
    doc: DocumentItem,
    res: {
      added_atom_ids: number[];
      added_bond_ids: number[];
      added_graphic_ids?: number[];
      added_text_ids?: number[];
    }
  ) {
    doc.selectedAtomIds.clear();
    doc.selectedBondIds.clear();
    doc.selectedArrowIds.clear();
    doc.selectedBracketIds.clear();
    doc.selectedShapeIds.clear();
    doc.selectedTextIds.clear();
    res.added_atom_ids.forEach((id) => doc.selectedAtomIds.add(id));
    res.added_bond_ids.forEach((id) => doc.selectedBondIds.add(id));
    const arrowIds = new Set((doc.molecule.arrows || []).map((a) => a.id));
    const bracketIds = new Set((doc.molecule.brackets || []).map((b) => b.id));
    for (const gid of res.added_graphic_ids ?? []) {
      if (arrowIds.has(gid)) {
        doc.selectedArrowIds.add(gid);
      } else if (bracketIds.has(gid)) {
        doc.selectedBracketIds.add(gid);
      } else {
        doc.selectedShapeIds.add(gid);
      }
    }
    for (const tid of res.added_text_ids ?? []) {
      doc.selectedTextIds.add(tid);
    }
  }

  public async copyAs(format: string) {
    const doc = this.activeDoc;
    const fmt = format.toLowerCase();
    if (fmt === 'png') {
      await this.copyPngToClipboard(doc?.id);
      return true;
    }
    if (!doc || !this.hasSelection(doc)) {
      notificationService.warn(t('msg.no_selection_to_copy', 'No elements selected to copy'), {
        source: 'Clipboard',
      });
      return false;
    }
    if (isTauri) {
      try {
        const sel = this.collectSelectedIds(doc);
        const copied = await docCopyAsFormat(
          doc.id,
          fmt,
          sel.atomIds,
          sel.bondIds,
          sel.graphicIds,
          sel.textIds
        );
        if (copied) {
          const displayFmt =
            fmt === 'mol_v3000'
              ? 'MOL (V3000)'
              : fmt === 'mol'
                ? 'MOL (V2000)'
                : fmt === 'inchikey'
                  ? 'InChIKey'
                  : fmt === 'inchi'
                    ? 'InChI'
                    : fmt.toUpperCase();
          notificationService.success(
            t('msg.copied_as_format', 'Copied selection as {format}', { format: displayFmt }),
            { source: 'Clipboard' }
          );
          return true;
        }
      } catch (e) {
        const errMsg = String(e);
        if (errMsg.includes('NO_CHEMICAL_ATOMS')) {
          notificationService.warn(
            t('msg.no_chemical_atoms_copy', 'Selection contains no chemical atoms for {format}', {
              format: fmt.toUpperCase(),
            }),
            { source: 'Clipboard' }
          );
        } else {
          notificationService.warn(
            t('msg.copy_format_failed', 'Unable to export selection as {format}', {
              format: fmt.toUpperCase(),
            }),
            { source: 'Clipboard' }
          );
        }
      }
    }
    return false;
  }

  public async cut(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !this.hasSelection(doc)) {
      notificationService.warn(t('msg.no_selection_to_cut', 'No elements selected to cut'), {
        source: 'Clipboard',
      });
      return;
    }

    if (isTauri) {
      try {
        const sel = this.collectSelectedIds(doc);
        const payload = await docCutSelected(
          doc.id,
          sel.atomIds,
          sel.bondIds,
          sel.graphicIds,
          sel.textIds
        );
        if (payload) {
          const syncState = await docGet(doc.id);
          if (syncState) {
            await this.syncBackendState(doc.id, syncState, true);
          }
          this.clearSelection(doc.id);
          return;
        }
      } catch (err) {
        console.error('Backend cut error:', err);
      }
    }

    await this.copy(doc.id);
    this.deleteSelected(doc.id);
  }

  public async copy(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !this.hasSelection(doc)) {
      notificationService.warn(t('msg.no_selection_to_copy', 'No elements selected to copy'), {
        source: 'Clipboard',
      });
      return;
    }

    if (isTauri) {
      try {
        const sel = this.collectSelectedIds(doc);
        await docCopySelected(
          doc.id,
          sel.atomIds,
          sel.bondIds,
          sel.graphicIds,
          sel.textIds
        );
        return;
      } catch (err) {
        console.error('Backend copy error:', err);
      }
    }
  }

  public async paste(docId?: string, targetPos?: [number, number]) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;

    const pos: [number, number] = targetPos ?? [
      (500 - doc.pan[0]) / doc.zoom,
      (350 - doc.pan[1]) / doc.zoom,
    ];

    if (isTauri) {
      try {
        const res = await docPasteClipboard(doc.id, pos);
        if (res && res.document_state) {
          await this.syncBackendState(doc.id, res.document_state, true);
          this.applyPastedSelection(doc, res);
          this.notify();
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
          }
          return;
        }
      } catch (err: unknown) {
        const errText = String(err);
        if (errText.includes('EMPTY_CLIPBOARD')) {
          notificationService.warn(t('msg.clipboard_empty', 'Clipboard is empty, cannot paste'), {
            source: 'Clipboard',
          });
        } else {
          notificationService.warn(
            t(
              'msg.invalid_clipboard_chem',
              'Clipboard content cannot be recognized as a valid chemical structure'
            ),
            { source: 'Clipboard' }
          );
        }
        return;
      }
    }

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
    window.dispatchEvent(new CustomEvent('chemdraw-smart-paste', { detail: text }));
  }

  public async pasteSpecial(
    format: 'smiles' | 'name' | 'inchi' | 'mol_cdxml' | 'sequence',
    targetPos?: [number, number],
    docId?: string
  ): Promise<void> {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (doc.surfaceKind && doc.surfaceKind !== 'canvas') return;

    const pos: [number, number] = targetPos ?? [
      (500 - doc.pan[0]) / doc.zoom,
      (350 - doc.pan[1]) / doc.zoom,
    ];

    if (!isTauri) {
      if (format === 'name') {
        window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
      } else if (format === 'sequence') {
        window.dispatchEvent(new CustomEvent('chemdraw-open-helm-sequence-builder'));
      } else if (navigator.clipboard?.readText) {
        const txt = await navigator.clipboard.readText().catch(() => '');
        if (txt.trim()) {
          await this.pasteSmiles(txt.trim(), pos, doc.id);
        } else {
          notificationService.warn(t('msg.clipboard_empty', 'Clipboard is empty, cannot paste'), {
            source: 'Clipboard',
          });
        }
      }
      return;
    }

    try {
      const res = await docPasteSpecial(doc.id, format, pos);
      if (!res) return;
      if (res.status === 'pasted' && res.paste_result?.document_state) {
        await this.syncBackendState(doc.id, res.paste_result.document_state, true);
        this.applyPastedSelection(doc, res.paste_result);
        this.notify();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
        }
        return;
      }
      if (res.status === 'open_name_modal') {
        window.dispatchEvent(
          new CustomEvent('chemdraw-open-name-to-structure', {
            detail: { prefillText: res.prefill_text },
          })
        );
        return;
      }
      if (res.status === 'open_sequence_modal') {
        window.dispatchEvent(
          new CustomEvent('chemdraw-open-helm-sequence-builder', {
            detail: {
              prefillText: res.prefill_text,
              suggestedType: res.suggested_seq_type ?? undefined,
            },
          })
        );
        return;
      }
    } catch (err: unknown) {
      const msg = String(err);
      if (msg.includes('EMPTY_CLIPBOARD')) {
        notificationService.warn(t('msg.clipboard_empty', 'Clipboard is empty, cannot paste'), {
          source: 'Clipboard',
        });
      } else if (msg.includes('INVALID_INCHI')) {
        notificationService.warn(
          t('msg.invalid_clipboard_inchi', 'Clipboard does not contain a valid IUPAC InChI string (InChI=...)'),
          { source: 'Clipboard' }
        );
      } else if (msg.includes('INVALID_MOL_CDXML')) {
        notificationService.warn(
          t('msg.invalid_clipboard_mol_cdxml', 'Clipboard does not contain valid MDL Molfile or CDXML data'),
          { source: 'Clipboard' }
        );
      } else if (msg.includes('INVALID_SMILES')) {
        notificationService.warn(
          t('msg.invalid_clipboard_smiles', 'Clipboard text cannot be parsed as a valid SMILES structure'),
          { source: 'Clipboard' }
        );
      } else {
        notificationService.warn(
          t(
            'msg.invalid_clipboard_chem',
            'Clipboard content cannot be recognized as a valid chemical structure'
          ),
          { source: 'Clipboard' }
        );
      }
    }
  }

  public deleteEntities(
    entities: {
      atomIds?: number[];
      bondIds?: number[];
      arrowIds?: number[];
      bracketIds?: number[];
      textIds?: number[];
      shapeIds?: number[];
    },
    docId?: string
  ) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    const atomIds = entities.atomIds ?? [];
    const bondIds = entities.bondIds ?? [];
    const arrowIds = entities.arrowIds ?? [];
    const bracketIds = entities.bracketIds ?? [];
    const textIds = entities.textIds ?? [];
    const shapeIds = entities.shapeIds ?? [];
    if (
      atomIds.length === 0 &&
      bondIds.length === 0 &&
      arrowIds.length === 0 &&
      bracketIds.length === 0 &&
      textIds.length === 0 &&
      shapeIds.length === 0
    ) {
      return;
    }
    void docDeleteSelection(doc.id, atomIds, bondIds, arrowIds, bracketIds, textIds, shapeIds).then((state) => {
      if (state) void this.syncBackendState(doc.id, state);
    });
  }

  public deleteSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    const atomIds = Array.from(doc.selectedAtomIds);
    const bondIds = Array.from(doc.selectedBondIds);
    const arrowIds = Array.from(doc.selectedArrowIds);
    const bracketIds = Array.from(doc.selectedBracketIds);
    const textIds = Array.from(doc.selectedTextIds);
    const shapeIds = Array.from(doc.selectedShapeIds);
    this.clearSelection(doc.id);
    void docDeleteSelection(doc.id, atomIds, bondIds, arrowIds, bracketIds, textIds, shapeIds).then((state) => {
      if (state) void this.syncBackendState(doc.id, state);
    });
  }

  public groupSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    void docGroupSelection(
      doc.id,
      Array.from(doc.selectedAtomIds),
      Array.from(doc.selectedBondIds),
      Array.from(doc.selectedArrowIds),
      Array.from(doc.selectedBracketIds),
      Array.from(doc.selectedTextIds),
      Array.from(doc.selectedShapeIds)
    ).then((res) => {
      if (res?.[1]) void this.syncBackendState(doc.id, res[1]);
    });
  }

  public ungroupSelected(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    void docUngroupSelection(
      doc.id,
      Array.from(doc.selectedAtomIds),
      Array.from(doc.selectedBondIds),
      Array.from(doc.selectedArrowIds),
      Array.from(doc.selectedBracketIds),
      Array.from(doc.selectedTextIds),
      Array.from(doc.selectedShapeIds)
    ).then((state) => {
      if (state) void this.syncBackendState(doc.id, state);
    });
  }

  public bringToFront(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    const sel = this.collectSelectedIds(doc);
    const entityIds = [...sel.graphicIds, ...sel.textIds];
    if (entityIds.length === 0) return;
    void docReorderShapes(doc.id, entityIds, true).then((state) => {
      if (state) void this.syncBackendState(doc.id, state);
    });
  }

  public sendToBack(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc || !isTauri) return;
    const sel = this.collectSelectedIds(doc);
    const entityIds = [...sel.graphicIds, ...sel.textIds];
    if (entityIds.length === 0) return;
    void docReorderShapes(doc.id, entityIds, false).then((state) => {
      if (state) void this.syncBackendState(doc.id, state);
    });
  }

  public addTextAnnotation(textData: Partial<TextAnnotation>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const mol = doc.molecule;
    const nextId = (mol.texts || []).reduce((max, tx) => Math.max(max, tx.id), 0) + 1;
    const newText: TextAnnotation = {
      id: nextId,
      text: textData.text || 'Text',
      pos: textData.pos || [200, 200],
      fontFamily: textData.fontFamily || this.currentFont.family,
      fontSize: textData.fontSize || this.currentFont.size,
      color: textData.color || this.currentColor,
      bold: textData.bold ?? this.currentFont.bold,
      italic: textData.italic ?? this.currentFont.italic,
      alignment: textData.alignment || 'left',
      line_spacing: textData.line_spacing,
      max_width: textData.max_width,
      rotation_angle: textData.rotation_angle,
      runs: textData.runs,
    };
    if (isTauri) {
      void this.upsertTextBox(
        {
          pos: newText.pos,
          text: newText.text,
          fontFamily: newText.fontFamily,
          fontSize: newText.fontSize,
          bold: Boolean(newText.bold),
          italic: Boolean(newText.italic),
          underline: Boolean(this.currentFont.underline),
          subscript: Boolean(this.currentFont.subscript),
          superscript: Boolean(this.currentFont.superscript),
          formulaMode: Boolean(this.currentFont.formula),
          alignment: newText.alignment,
          lineHeightPt: newText.line_spacing ?? null,
          maxWidth: newText.max_width ?? null,
          rotationDeg: newText.rotation_angle ?? null,
          color: newText.color,
          runs: newText.runs,
        },
        doc.id
      );
      return nextId;
    }
    this.applyTransaction({ type: 'add_text', text: newText }, doc.id);
    return nextId;
  }

  public async upsertTextBox(
    params: {
      id?: number | null;
      pos: [number, number];
      text: string;
      fontFamily?: string;
      fontSize?: number;
      bold?: boolean;
      italic?: boolean;
      underline?: boolean;
      subscript?: boolean;
      superscript?: boolean;
      formulaMode?: boolean;
      alignment?: 'left' | 'center' | 'right' | 'justify';
      lineHeightPt?: number | null;
      maxWidth?: number | null;
      rotationDeg?: number | null;
      color?: string;
      runs?: TextRun[];
    },
    docId?: string
  ): Promise<DocumentStateDto | null> {
    const doc = this.ensureDoc(docId);
    const fontFamily = params.fontFamily || this.currentFont.family || 'Arial';
    const fontSize = params.fontSize ?? this.currentFont.size ?? 12;
    const color = params.color || this.currentColor;
    const formulaMode = params.formulaMode ?? Boolean(this.currentFont.formula);

    if (isTauri) {
      const state = await cmdDispatch(doc.id, {
        cmd: 'UpsertTextBox',
        args: {
          id: params.id ?? null,
          pos: params.pos,
          text: params.text,
          font_family: fontFamily,
          font_size: fontSize,
          bold: params.bold ?? Boolean(this.currentFont.bold),
          italic: params.italic ?? Boolean(this.currentFont.italic),
          underline: params.underline ?? Boolean(this.currentFont.underline),
          subscript: params.subscript ?? Boolean(this.currentFont.subscript),
          superscript: params.superscript ?? Boolean(this.currentFont.superscript),
          formula_mode: formulaMode,
          justification: params.alignment ?? (this.currentFont.alignment === 'center' || this.currentFont.alignment === 'right' || this.currentFont.alignment === 'justify' ? this.currentFont.alignment : 'left'),
          color,
          line_height_pt:
            params.lineHeightPt ??
            (typeof this.currentFont.lineSpacing === 'number' && this.currentFont.lineSpacing > 0
              ? fontSize * this.currentFont.lineSpacing
              : null),
          max_width: params.maxWidth ?? null,
          rotation_deg: params.rotationDeg ?? null,
          runs: params.runs && params.runs.length > 0 ? params.runs.map(toTextRunDto) : null,
        },
      });
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
      return state;
    }

    const effectiveRuns =
      params.runs && params.runs.length > 0
        ? params.runs
        : formulaMode
        ? formatChemicalFormulaRuns(
            params.text,
            { ...this.currentFont, family: fontFamily, size: fontSize },
            color
          )
        : undefined;

    if (params.id != null) {
      const existing = (doc.molecule.texts || []).find(t => t.id === params.id);
      if (existing) {
        existing.text = params.text;
        existing.pos = params.pos;
        existing.fontFamily = fontFamily;
        existing.fontSize = fontSize;
        existing.bold = params.bold ?? existing.bold;
        existing.italic = params.italic ?? existing.italic;
        existing.color = color;
        existing.alignment = params.alignment ?? existing.alignment;
        if (params.lineHeightPt !== undefined) existing.line_spacing = params.lineHeightPt ?? undefined;
        if (params.maxWidth !== undefined) existing.max_width = params.maxWidth ?? undefined;
        if (params.rotationDeg !== undefined) existing.rotation_angle = params.rotationDeg ?? undefined;
        if (effectiveRuns) existing.runs = effectiveRuns;
        existing.format = formulaMode ? 'formula' : 'plain';
        this.notify();
      }
      return null;
    }

    const nextId = (doc.molecule.texts || []).reduce((max, tx) => Math.max(max, tx.id), 0) + 1;
    const newText: TextAnnotation = {
      id: nextId,
      pos: params.pos,
      text: params.text,
      format: formulaMode ? 'formula' : 'plain',
      fontFamily,
      fontSize,
      bold: params.bold ?? Boolean(this.currentFont.bold),
      italic: params.italic ?? Boolean(this.currentFont.italic),
      color,
      alignment: params.alignment || 'left',
      line_spacing: params.lineHeightPt ?? undefined,
      max_width: params.maxWidth ?? undefined,
      rotation_angle: params.rotationDeg ?? undefined,
      runs: effectiveRuns,
    };
    this.applyTransaction({ type: 'add_text', text: newText }, doc.id);
    return null;
  }

  public async deleteTextBoxById(textId: number, docId?: string): Promise<void> {
    const doc = this.ensureDoc(docId);
    if (isTauri) {
      const state = await cmdDispatch(doc.id, {
        cmd: 'RemoveEntities',
        args: { text_ids: [textId] },
      });
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
      return;
    }
    doc.molecule.texts = (doc.molecule.texts || []).filter(t => t.id !== textId);
    doc.selectedTextIds.delete(textId);
    this.notify();
  }

  public async updateTextBoxProperties(
    textIds: number[],
    patch: Partial<Omit<StylePatchParams, 'atomIds' | 'bondIds' | 'shapeIds' | 'textIds'>>,
    docId?: string
  ): Promise<void> {
    if (textIds.length === 0) return;
    const doc = this.ensureDoc(docId);
    if (isTauri) {
      const state = await docApplyStylePatch(doc.id, {
        atomIds: [],
        bondIds: [],
        shapeIds: [],
        textIds,
        ...patch,
      });
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
      return;
    }
    for (const tid of textIds) {
      const tx = (doc.molecule.texts || []).find(item => item.id === tid);
      if (!tx) continue;
      if (patch.fontFamily !== undefined && patch.fontFamily !== null) tx.fontFamily = patch.fontFamily;
      if (patch.fontSize !== undefined && patch.fontSize !== null) tx.fontSize = patch.fontSize;
      if (patch.bold !== undefined && patch.bold !== null) tx.bold = patch.bold;
      if (patch.italic !== undefined && patch.italic !== null) tx.italic = patch.italic;
      if (patch.color !== undefined && patch.color !== null) tx.color = patch.color;
      if (patch.alignment !== undefined && patch.alignment !== null) {
        tx.alignment = patch.alignment.toLowerCase() as TextAnnotation['alignment'];
      }
      if (patch.lineHeightPt !== undefined) tx.line_spacing = patch.lineHeightPt ?? undefined;
      if (patch.maxWidth !== undefined) tx.max_width = patch.maxWidth ?? undefined;
      if (patch.rotationDeg !== undefined) tx.rotation_angle = patch.rotationDeg ?? undefined;
    }
    this.notify();
  }

  public setFormulaMode(active: boolean) {
    this.currentFont = { ...this.currentFont, formula: active };
    if (this.inlineStyleInterceptor && this.inlineStyleInterceptor({ formula: active })) {
      this.notify();
      return;
    }
    const doc = this.activeDoc;
    if (doc && active) {
      const textIds = Array.from(doc.selectedTextIds);
      const atomIds = Array.from(doc.selectedAtomIds);
      if (textIds.length > 0 || atomIds.length > 0) {
        void (async () => {
          for (const tid of textIds) {
            await this.applyChemTool(
              { action: 'TextOperation', payload: { op: { type: 'FormatFormula', payload: { text_id: tid } } } },
              doc.id
            );
          }
          for (const aid of atomIds) {
            await this.applyChemTool(
              { action: 'TextOperation', payload: { op: { type: 'FormatFormula', payload: { atom_id: aid } } } },
              doc.id
            );
          }
        })();
      }
    }
    this.notify();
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
      svg_path: shapeData.svg_path,
      corner_radius: shapeData.corner_radius,
      line_style: shapeData.line_style,
      fill_type: shapeData.fill_type,
    };
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'AddGraphic',
        args: {
          entity: this.buildShapeEntityPayload({ ...newShape, id: 0 }),
          stroke_color: newShape.stroke_color ?? null,
          fill_color: newShape.fill_color ?? null,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return nextId;
    }
    this.applyTransaction({ type: 'add_shape', shape: newShape }, doc.id);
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
    const srcAtom = doc.molecule.atoms.find((a) => a.id === sourceAtomId);
    const startPos: [number, number] = srcAtom ? srcAtom.pos : pos;
    void docSproutOrConnectBond(doc.id, sourceAtomId, startPos, pos, null, bondType, element).then((res) => {
      if (res?.document_state) void this.syncBackendState(doc.id, res.document_state);
    });
    return { atomId: sourceAtomId + 1, bondId: doc.molecule.bonds.length + 1 };
  }

  public addAtom(element: ElementSymbol, pos: [number, number], docId?: string): number {
    const doc = this.ensureDoc(docId);
    const nextId = doc.molecule.atoms.reduce((max, a) => Math.max(max, a.id), 0) + 1;
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'AddAtom',
        args: { element, pos, charge: 0 },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return nextId;
    }
    const newAtom: Atom = {
      id: nextId,
      element,
      pos,
      charge: 0,
    };
    this.applyTransaction({ type: 'add_atom', atom: newAtom }, doc.id);
    return nextId;
  }

  public addBond(source: number, target: number, bondType: BondType = 'Single', docId?: string): number {
    const doc = this.ensureDoc(docId);
    const srcAtom = doc.molecule.atoms.find((a) => a.id === source);
    const tgtAtom = doc.molecule.atoms.find((a) => a.id === target);
    const startPos: [number, number] = srcAtom ? srcAtom.pos : [0, 0];
    const endPos: [number, number] = tgtAtom ? tgtAtom.pos : [42, 0];
    void docSproutOrConnectBond(doc.id, source, startPos, endPos, target, bondType, 'C').then((res) => {
      if (res?.document_state) void this.syncBackendState(doc.id, res.document_state);
    });
    return doc.molecule.bonds.length + 1;
  }

  public addArrow(start: [number, number], end: [number, number], arrowType: ReactionArrow['arrow_type'], docId?: string) {
    const doc = this.ensureDoc(docId);
    const nextId = (doc.molecule.arrows || []).reduce((max, a) => Math.max(max, a.id), 0) + 1;
    const newArrow: ReactionArrow = {
      id: nextId,
      arrow_type: arrowType,
      start_pos: start,
      end_pos: end,
      stroke_style: this.currentCurveSettings.strokeStyle,
      arrowhead_end: this.currentCurveSettings.arrowheadEnd,
      fill_style: this.currentCurveSettings.fillStyle,
      color: this.currentColor,
    };
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'AddGraphic',
        args: {
          entity: this.buildArrowEntityPayload({ ...newArrow, id: 0 }),
          stroke_color: this.currentColor,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return nextId;
    }
    this.applyTransaction({ type: 'add_arrow', arrow: newArrow }, doc.id);
    return nextId;
  }

  public addBracket(start: [number, number], end: [number, number], bracketType: DrawingBracket['bracket_type'], label?: string, docId?: string) {
    const doc = this.ensureDoc(docId);
    const nextId = (doc.molecule.brackets || []).reduce((max, b) => Math.max(max, b.id), 0) + 1;
    const newBracket: DrawingBracket = {
      id: nextId,
      bracket_type: bracketType,
      start_pos: start,
      end_pos: end,
      subscript: label,
      color: this.currentColor,
    };
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'AddGraphic',
        args: {
          entity: this.buildBracketEntityPayload({ ...newBracket, id: 0 }),
          stroke_color: this.currentColor,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return nextId;
    }
    this.applyTransaction({ type: 'add_bracket', bracket: newBracket }, doc.id);
    return nextId;
  }

  public addShape(
    start: [number, number],
    end: [number, number],
    shapeType: DrawingShape['shape_type'],
    filled = false,
    dashed = false,
    docId?: string
  ) {
    const doc = this.ensureDoc(docId);
    const nextId = (doc.molecule.shapes || []).reduce((max, s) => Math.max(max, s.id), 0) + 1;
    const newShape: DrawingShape = {
      id: nextId,
      shape_type: shapeType,
      start_pos: start,
      end_pos: end,
      stroke_color: this.currentColor,
      fill_color: filled ? this.currentColor : undefined,
      line_width: doc.style.bond_stroke_width || 1.0,
      line_style: dashed ? 'dashed' : 'solid',
    };
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'AddGraphic',
        args: {
          entity: this.buildShapeEntityPayload({ ...newShape, id: 0 }),
          stroke_color: this.currentColor,
          fill_color: filled ? this.currentColor : null,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return nextId;
    }
    this.applyTransaction({ type: 'add_shape', shape: newShape }, doc.id);
    return nextId;
  }

  public updateAtom(id: number, patch: Partial<Atom>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const prev = doc.molecule.atoms.find((a) => a.id === id);
    if (!prev) return;
    if (isTauri) {
      const colorStr = typeof patch.color === 'string' ? patch.color : undefined;
      void cmdDispatch(doc.id, {
        cmd: 'SetAtomExtendedProps',
        args: {
          atom_id: id,
          element: patch.element,
          charge: patch.charge,
          isotope: 'isotope' in patch ? (patch.isotope ?? null) : undefined,
          radical: patch.has_radical,
          explicit_hydrogens:
            'explicit_hydrogens' in patch ? (patch.explicit_hydrogens ?? null) : undefined,
          custom_label: 'custom_label' in patch ? (patch.custom_label ?? null) : undefined,
          substituents: 'substituents' in patch ? (patch.substituents ?? null) : undefined,
          free_sites: 'free_sites' in patch ? (patch.free_sites ?? null) : undefined,
          ring_bond_count:
            'ring_bond_count' in patch ? (patch.ring_bond_count ?? null) : undefined,
          unsaturation: 'unsaturation' in patch ? (patch.unsaturation ?? null) : undefined,
          abnormal_valence: patch.abnormal_valence ?? undefined,
          enhanced_stereo:
            'enhanced_stereo' in patch ? (patch.enhanced_stereo ?? null) : undefined,
          stereo_group: 'stereo_group' in patch ? (patch.stereo_group ?? null) : undefined,
          reaction_change:
            'reaction_change' in patch ? (patch.reaction_change ?? null) : undefined,
          reaction_stereo:
            'reaction_stereo' in patch ? (patch.reaction_stereo ?? null) : undefined,
          isotopic_abundance:
            'isotopic_abundance' in patch ? (patch.isotopic_abundance ?? null) : undefined,
          color: colorStr,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return;
    }
    this.applyTransaction({ type: 'update_atom', prev, next: { ...prev, ...patch } }, doc.id);
  }

  public updateBond(id: number, patch: Partial<Bond>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const prev = doc.molecule.bonds.find((b) => b.id === id);
    if (!prev) return;
    if (isTauri) {
      const bondExt = patch as Partial<Bond> & { double_position?: string | null; line_width?: number };
      const colorStr = typeof patch.color === 'string' ? patch.color : undefined;
      void cmdDispatch(doc.id, {
        cmd: 'SetBondProps',
        args: {
          bond_id: id,
          bond_type: patch.bond_type,
          stereo: 'stereo' in patch ? (patch.stereo ?? null) : undefined,
          topology: 'topology' in patch ? (patch.topology ?? null) : undefined,
          reaction_center:
            'reaction_center' in patch ? (patch.reaction_center ?? null) : undefined,
          double_position:
            'position' in patch
              ? (patch.position ?? null)
              : 'double_position' in bondExt
              ? (bondExt.double_position ?? null)
              : undefined,
          line_width: bondExt.line_width,
          color: colorStr,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return;
    }
    this.applyTransaction({ type: 'update_bond', prev, next: { ...prev, ...patch } }, doc.id);
  }

  public updateBracket(id: number, patch: Partial<DrawingBracket>, docId?: string) {
    const doc = this.ensureDoc(docId);
    const prev = (doc.molecule.brackets || []).find((b) => b.id === id);
    if (!prev) return;
    const next = { ...prev, ...patch };
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'UpdateBracketProps',
        args: {
          id,
          bracket_type: patch.bracket_type,
          subscript: 'subscript' in patch ? (patch.subscript ?? null) : undefined,
          usage: patch.usage,
          repeat_pattern: patch.repeat_pattern ?? undefined,
          flip_type: patch.flip_type ?? undefined,
          color: patch.color,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return;
    }
    this.applyTransaction({ type: 'update_bracket', prev, next }, doc.id);
  }

  public updateArrow(
    id: number,
    patch: {
      arrow_type?: ReactionArrow['arrow_type'] | string;
      line_width?: number;
      dashed?: boolean;
      head_size?: number;
      head_width?: number;
      angular_size?: number | null;
      color?: string;
    },
    docId?: string
  ) {
    const doc = this.ensureDoc(docId);
    const prev = (doc.molecule.arrows || []).find((a) => a.id === id);
    if (!prev) return;
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'UpdateArrowProps',
        args: {
          id,
          arrow_type: patch.arrow_type,
          stroke_width: patch.line_width,
          dashed: patch.dashed,
          head_size: patch.head_size,
          head_width: patch.head_width,
          angular_size: patch.angular_size,
          color: patch.color,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return;
    }
    Object.assign(prev, patch);
    this.notify();
  }

  public updateShape(
    id: number,
    patch: {
      stroke_color?: string;
      fill_color?: string;
      line_width?: number;
      line_style?: DrawingShape['line_style'];
      corner_radius?: number | null;
    },
    docId?: string
  ) {
    const doc = this.ensureDoc(docId);
    const prev = (doc.molecule.shapes || []).find((s) => s.id === id);
    if (!prev) return;
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'UpdateShapeProps',
        args: {
          id,
          stroke_color: patch.stroke_color,
          fill_color: patch.fill_color,
          line_width: patch.line_width,
          dashed:
            patch.line_style !== undefined
              ? patch.line_style === 'dashed' || patch.line_style === 'dotted'
              : undefined,
          corner_radius: 'corner_radius' in patch ? (patch.corner_radius ?? null) : undefined,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
      return;
    }
    Object.assign(prev, patch);
    this.notify();
  }

  public async setDocumentExtra(
    key: string,
    value: unknown,
    docId?: string
  ): Promise<DocumentStateDto | null> {
    const doc = this.ensureDoc(docId);
    if (isTauri) {
      const state = await cmdDispatch(doc.id, {
        cmd: 'SetDocumentExtra',
        args: { key, value: value ?? null },
      });
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
      return state;
    }
    return null;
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
          this.clearSelection(doc.id);
          await this.syncBackendState(doc.id, res.document_state);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
          }
          return;
        }
      } catch (e) {
        console.warn('docStampCdxmlTemplate failed, delegating to docMergeMoleculeSubgraph:', e);
      }
    }

    await this.stampMolecule(item.molecule, pos, item.name, rotationAngle, scale, doc.id);
  }

  /**
   * Authoritative CAD graph stamper / merger delegated to Rust `docMergeMoleculeSubgraph`.
   */
  public async stampMolecule(
    templateMol: Molecule,
    center?: [number, number],
    _label?: string,
    rotationAngle = 0,
    scale = 1.0,
    docId?: string
  ): Promise<void> {
    if (!templateMol) return;
    const hasAtoms = Boolean(templateMol.atoms && templateMol.atoms.length > 0);
    const hasShapes = Boolean(templateMol.shapes && templateMol.shapes.length > 0);
    const hasTexts = Boolean(templateMol.texts && templateMol.texts.length > 0);
    const hasArrows = Boolean(templateMol.arrows && templateMol.arrows.length > 0);
    const hasBrackets = Boolean(templateMol.brackets && templateMol.brackets.length > 0);
    if (!hasAtoms && !hasShapes && !hasTexts && !hasArrows && !hasBrackets) return;

    const doc = this.ensureDoc(docId);
    const cx = (500 - doc.pan[0]) / doc.zoom;
    const cy = (350 - doc.pan[1]) / doc.zoom;
    const pos: [number, number] = center || [cx, cy];

    if (!isTauri) return;
    const res = await docMergeMoleculeSubgraph(doc.id, templateMol, pos, rotationAngle, scale);
    if (!res) return;

    this.clearSelection(doc.id);
    await this.syncBackendState(doc.id, res.document_state);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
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
          await this.syncBackendState(doc.id, res.document_state, true);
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
      return await cmdPreview(doc.id, {
        cmd: 'PlaceStructure',
        args: {
          tool_id: toolId,
          target,
          rotation_rad: customRotation ?? null,
          scale: customScale ?? null,
        },
      });
    } catch (e) {
      console.warn('cmdPreview error:', e);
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
        const state = await cmdDispatch(doc.id, {
          cmd: 'PlaceStructure',
          args: {
            tool_id: toolId,
            target,
            rotation_rad: customRotation ?? null,
            scale: customScale ?? null,
          },
        });
        if (state) {
          this.clearSelection(doc.id);
          await this.syncBackendState(doc.id, state);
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
        const res = await docApplyChemTool(doc.id, payload);
        if (res && res.document_state) {
          this.clearSelection(doc.id);
          await this.syncBackendState(doc.id, res.document_state);
          return true;
        }
      } catch (err: unknown) {
        notificationService.warn(
          t('msg.chem_tool_failed', 'Chemical operation failed: {err}', { err: String(err) }),
          { source: 'ChemTool' }
        );
        return false;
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
    doc.style = { ...doc.style, show_stereochemistry: nextVal };
    if (isTauri) {
      void cmdDispatch(doc.id, {
        cmd: 'ApplyStyle',
        args: { style: doc.style },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
    }
    this.notify();
    notificationService.info(
      nextVal
        ? t('msg.stereo_shown', 'Show Stereochemistry: ON')
        : t('msg.stereo_hidden', 'Show Stereochemistry: OFF'),
      { source: 'Object' }
    );
  }

  public async addFrame(frameType: 'brackets' | 'parentheses' | 'braces' | 'rect' | 'round_rect' | 'rect_shadow' | 'round_rect_shadow') {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      const state = await docAddFrame(
        doc.id,
        frameType,
        sel.atomIds,
        sel.bondIds,
        sel.graphicIds,
        sel.textIds,
        this.currentColor
      );
      if (state) {
        await this.syncBackendState(doc.id, state);
        notificationService.success(t('msg.frame_added', 'Added frame ({type})', { type: frameType }), { source: 'Object' });
      }
    }
  }

  public async rotate180(axis: 'horizontal' | 'vertical') {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      const state = await docTransformSelection(
        doc.id,
        sel.atomIds,
        sel.bondIds,
        sel.graphicIds,
        sel.textIds,
        Math.PI,
        1.0,
        undefined,
        axis === 'horizontal',
        axis === 'vertical'
      );
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
    }
  }

  public async flattenObjects() {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      const state = await docFlattenEntities(doc.id, sel.atomIds, sel.graphicIds, sel.textIds);
      if (state) {
        await this.syncBackendState(doc.id, state);
        notificationService.success(t('msg.flattened_objects', 'Flattened 3D perspective and groups'), { source: 'Object' });
      }
    }
  }

  // --- Geometric Transformations ---
  public async rotateSelected(angleRad?: number) {
    const doc = this.activeDoc;
    if (!doc || !isTauri) return;
    const angle = typeof angleRad === 'number' ? angleRad : Math.PI / 2;
    const sel = this.collectSelectedIds(doc);
    try {
      const state = await docTransformSelection(
        doc.id,
        sel.atomIds,
        sel.bondIds,
        sel.graphicIds,
        sel.textIds,
        angle,
        1.0
      );
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
    } catch (e) {
      console.warn('docTransformSelection (rotate) failed:', e);
    }
  }

  public getSelectionBounds(docId?: string): [number, number, number, number] | null {
    const doc = (docId ? this.documents.get(docId) : null) || this.activeDoc;
    if (!doc) return null;
    const mol = doc.molecule;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    const expand = (x0: number, y0: number, x1: number, y1: number) => {
      minX = Math.min(minX, x0, x1);
      minY = Math.min(minY, y0, y1);
      maxX = Math.max(maxX, x0, x1);
      maxY = Math.max(maxY, y0, y1);
    };

    const hitBoxMap = new Map<string, [number, number, number, number]>();
    for (const hb of doc.renderScene?.hit_boxes || []) {
      if (Array.isArray(hb.bounds) && hb.bounds.length >= 4) {
        hitBoxMap.set(`${hb.kind}:${hb.id}`, hb.bounds);
      }
    }

    const atomMap = new Map(mol.atoms.map((a) => [a.id, a]));
    for (const aid of doc.selectedAtomIds) {
      const hb = hitBoxMap.get(`Atom:${aid}`);
      const a = atomMap.get(aid);
      if (hb) {
        expand(hb[0], hb[1], hb[2], hb[3]);
      } else if (a) {
        if (a.label_bbox) {
          expand(a.label_bbox[0], a.label_bbox[1], a.label_bbox[2], a.label_bbox[3]);
        } else {
          expand(a.pos[0] - 6, a.pos[1] - 6, a.pos[0] + 6, a.pos[1] + 6);
        }
      }
    }
    for (const b of mol.bonds) {
      if (doc.selectedBondIds.has(b.id)) {
        const a1 = atomMap.get(b.source);
        const a2 = atomMap.get(b.target);
        if (a1 && a2) {
          expand(a1.pos[0] - 4, a1.pos[1] - 4, a2.pos[0] + 4, a2.pos[1] + 4);
        }
      }
    }
    const matchedGraphicIds = new Set<number>();
    for (const sid of doc.selectedShapeIds || []) {
      const hb = hitBoxMap.get(`Graphic:${sid}`);
      if (hb) {
        expand(hb[0], hb[1], hb[2], hb[3]);
        matchedGraphicIds.add(sid);
      }
    }
    for (const s of mol.shapes || []) {
      if (doc.selectedShapeIds?.has(s.id) && !matchedGraphicIds.has(s.id)) {
        expand(s.start_pos[0], s.start_pos[1], s.end_pos[0], s.end_pos[1]);
      }
    }
    for (const arr of mol.arrows || []) {
      if (doc.selectedArrowIds?.has(arr.id)) {
        const hb = hitBoxMap.get(`Graphic:${arr.id}`);
        if (hb) {
          expand(hb[0], hb[1], hb[2], hb[3]);
        } else {
          expand(arr.start_pos[0] - 4, arr.start_pos[1] - 4, arr.end_pos[0] + 4, arr.end_pos[1] + 4);
        }
      }
    }
    for (const br of mol.brackets || []) {
      if (doc.selectedBracketIds?.has(br.id)) {
        const hb = hitBoxMap.get(`Graphic:${br.id}`);
        if (hb) {
          expand(hb[0], hb[1], hb[2], hb[3]);
        } else {
          expand(br.start_pos[0], br.start_pos[1], br.end_pos[0], br.end_pos[1]);
        }
      }
    }
    for (const tid of doc.selectedTextIds || []) {
      const hb = hitBoxMap.get(`TextBox:${tid}`) || hitBoxMap.get(`Graphic:${tid}`);
      if (hb) {
        expand(hb[0], hb[1], hb[2], hb[3]);
      }
    }
    for (const tb of mol.texts || []) {
      if (doc.selectedTextIds?.has(tb.id) && !hitBoxMap.has(`TextBox:${tb.id}`)) {
        const [bx0, by0, bx1, by1] = tb.boundingBox || [tb.pos[0], tb.pos[1], tb.pos[0] + 36, tb.pos[1] + 16];
        expand(bx0, by0, bx1, by1);
      }
    }

    if (!Number.isFinite(minX) || !Number.isFinite(minY)) return null;
    return [minX, minY, maxX, maxY];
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
      const state = await cmdDispatch(doc.id, {
        cmd: 'TranslateEntities',
        args: {
          atom_ids: atomIds,
          bond_ids: bondIds,
          graphic_ids: graphicIds,
          text_ids: textIds,
          dx,
          dy,
        },
      });
      if (state) {
        await this.syncBackendState(doc.id, state);
        return true;
      }
    } catch (e) {
      console.warn('cmdDispatch TranslateEntities failed:', e);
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
      const sel = this.collectSelectedIds(doc);
      const aligned = await cmdDispatch(doc.id, {
        cmd: 'AlignEntities',
        args: {
          mode,
          atom_ids: sel.atomIds,
          graphic_ids: sel.graphicIds,
          text_ids: sel.textIds,
        },
      });
      if (aligned) {
        await this.syncBackendState(doc.id, aligned);
        notificationService.success(t('msg.aligned_objects', 'Objects aligned: {mode}', { mode }), { source: 'Object' });
      }
    }
  }

  public async distributeSelected(direction: 'horizontal' | 'vertical') {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      const state = await cmdDispatch(doc.id, {
        cmd: 'DistributeEntities',
        args: {
          mode: direction,
          atom_ids: sel.atomIds,
          graphic_ids: sel.graphicIds,
          text_ids: sel.textIds,
        },
      });
      if (state) {
        await this.syncBackendState(doc.id, state);
        notificationService.success(t('msg.distributed_objects', 'Objects distributed: {direction}', { direction }), { source: 'Object' });
      }
    }
  }

  public async cleanUpStructure(docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    if (isTauri) {
      try {
        const state = await cmdDispatch(doc.id, {
          cmd: 'CleanUp2D',
          args: { fragment_ids: null, target_bond_length: null },
        });
        if (state) {
          await this.syncBackendState(doc.id, state);
          notificationService.success(t('msg.cleanup_success', 'Structure cleaned up by Rust engine'), { source: 'Structure' });
        }
      } catch (err) {
        console.warn('Native clean up failed:', err);
      }
    }
  }

  public async flipSelected(horizontal: boolean) {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      const state = await docTransformSelection(
        doc.id,
        sel.atomIds,
        sel.bondIds,
        sel.graphicIds,
        sel.textIds,
        0.0,
        1.0,
        undefined,
        horizontal,
        !horizontal
      );
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
    }
  }

  public async centerSelectedOnPage() {
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      const state = await docCenterOnPage(
        doc.id,
        sel.atomIds,
        sel.bondIds,
        sel.graphicIds,
        sel.textIds
      );
      if (state) {
        await this.syncBackendState(doc.id, state);
        notificationService.success(t('msg.centered_page', 'Centered on page'), { source: 'Object' });
      }
    }
  }

  public async scaleSelected(scaleFactor: number) {
    if (!isFinite(scaleFactor) || scaleFactor <= 0.01) return;
    const doc = this.activeDoc;
    if (!doc || !isTauri) return;
    const sel = this.collectSelectedIds(doc);
    try {
      const state = await docTransformSelection(
        doc.id,
        sel.atomIds,
        sel.bondIds,
        sel.graphicIds,
        sel.textIds,
        0.0,
        scaleFactor
      );
      if (state) {
        await this.syncBackendState(doc.id, state);
      }
    } catch (e) {
      console.warn('docTransformSelection (scale) failed:', e);
    }
  }

  public async joinSelected(tolerance: number = 25.0) {
    const doc = this.activeDoc;
    if (!doc) return;
    const ids = Array.from(doc.selectedAtomIds);
    if (ids.length < 2) {
      notificationService.warn(
        t('msg.select_atoms_to_join', 'Please select at least 2 atoms to join (⌘J)'),
        { source: 'Object' }
      );
      return;
    }
    try {
      const res = await docJoinSelectedAtoms(doc.id, ids, tolerance);
      if (!res?.document_state) {
        notificationService.info(
          t('msg.atoms_too_far', 'Selected atoms are too far apart to join'),
          { source: 'Object' }
        );
        return;
      }
      await this.syncBackendState(doc.id, res.document_state);
      notificationService.success(
        t('msg.joined_atoms', 'Joined {count} atom(s)', { count: res.merged_count || 1 }),
        { source: 'Object' }
      );
    } catch {
      notificationService.info(
        t('msg.atoms_too_far', 'Selected atoms are too far apart to join'),
        { source: 'Object' }
      );
    }
  }

  // --- UI Modal Controls ---
  public setCurrentColor(color: string) {
    this.currentColor = color;
    if (this.inlineStyleInterceptor && this.inlineStyleInterceptor({}, color)) {
      this.notify();
      return;
    }
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      if (
        sel.atomIds.length > 0 ||
        sel.bondIds.length > 0 ||
        sel.graphicIds.length > 0 ||
        sel.textIds.length > 0
      ) {
        void docApplyStylePatch(doc.id, {
          atomIds: sel.atomIds,
          bondIds: sel.bondIds,
          shapeIds: sel.graphicIds,
          textIds: sel.textIds,
          color,
        }).then((state) => {
          if (state) void this.syncBackendState(doc.id, state);
        });
      }
    }
    this.notify();
  }

  public applyFillColor(fillColor: string) {
    const doc = this.activeDoc;
    if (fillColor !== 'none' && fillColor !== 'transparent') {
      this.currentColor = fillColor;
    }
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      if (
        sel.graphicIds.length > 0 ||
        sel.atomIds.length > 0 ||
        sel.bondIds.length > 0
      ) {
        void docApplyStylePatch(doc.id, {
          atomIds: sel.graphicIds.length === 0 ? sel.atomIds : [],
          bondIds: sel.graphicIds.length === 0 ? sel.bondIds : [],
          shapeIds: sel.graphicIds,
          textIds: [],
          color: sel.graphicIds.length === 0 && fillColor !== 'none' && fillColor !== 'transparent' ? fillColor : null,
          fillColor,
        }).then((state) => {
          if (state) void this.syncBackendState(doc.id, state);
        });
      }
    }
    this.notify();
  }

  public setCurrentFont(fontUpdate: Partial<FontSettings>) {
    this.currentFont = { ...this.currentFont, ...fontUpdate };
    if (this.inlineStyleInterceptor && this.inlineStyleInterceptor(fontUpdate)) {
      this.notify();
      return;
    }
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const sel = this.collectSelectedIds(doc);
      if (sel.atomIds.length > 0 || sel.textIds.length > 0) {
        void docApplyStylePatch(doc.id, {
          atomIds: sel.atomIds,
          bondIds: [],
          shapeIds: [],
          textIds: sel.textIds,
          fontFamily: fontUpdate.family ?? null,
          fontSize: fontUpdate.size ?? null,
          bold: fontUpdate.bold ?? null,
          italic: fontUpdate.italic ?? null,
          underline: fontUpdate.underline ?? null,
          subscript: fontUpdate.subscript ?? null,
          superscript: fontUpdate.superscript ?? null,
          alignment: fontUpdate.alignment ?? null,
          lineHeightPt:
            typeof fontUpdate.lineSpacing === 'number' && fontUpdate.lineSpacing > 0
              ? (this.currentFont.size || 12) * fontUpdate.lineSpacing
              : null,
        }).then((state) => {
          if (state) void this.syncBackendState(doc.id, state);
        });
      }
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
    const doc = this.activeDoc;
    if (doc && isTauri) {
      const targetGraphics = [
        ...Array.from(doc.selectedArrowIds),
        ...Array.from(doc.selectedShapeIds),
      ];
      if (targetGraphics.length > 0) {
        void docApplyStylePatch(doc.id, {
          atomIds: [],
          bondIds: [],
          shapeIds: targetGraphics,
          textIds: [],
          strokeStyle: settings.strokeStyle ?? null,
          arrowheadEnd: settings.arrowheadEnd ?? null,
          fillStyle: settings.fillStyle ?? null,
        }).then((state) => {
          if (state) void this.syncBackendState(doc.id, state);
        });
      }
    }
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

  private loadStoredRecentWorkspaces(): void {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem('chemdraw_recent_workspaces');
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          this.recentWorkspaces = parsed.filter((x): x is string => typeof x === 'string' && x.length > 0);
        }
      }
    } catch {
      // ignore
    }
  }

  private recordRecentWorkspace(dirPath: string): void {
    const normalized = dirPath.replace(/[\\/]+$/, '') || dirPath;
    this.recentWorkspaces = [
      normalized,
      ...this.recentWorkspaces.filter((p) => p !== normalized),
    ].slice(0, 10);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('chemdraw_recent_workspaces', JSON.stringify(this.recentWorkspaces));
        localStorage.setItem('chemdraw_last_workspace', normalized);
      } catch {
        // ignore
      }
    }
  }

  public removeRecentWorkspace(dirPath: string): void {
    this.recentWorkspaces = this.recentWorkspaces.filter((p) => p !== dirPath);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('chemdraw_recent_workspaces', JSON.stringify(this.recentWorkspaces));
        if (localStorage.getItem('chemdraw_last_workspace') === dirPath) {
          localStorage.removeItem('chemdraw_last_workspace');
        }
      } catch {
        // ignore
      }
    }
    this.notify();
  }

  public async closeWorkspace(): Promise<void> {
    this.workspaceNode = null;
    this.workspacePath = '';
    this.workspaceName = '';
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('chemdraw_last_workspace');
      } catch {
        // ignore
      }
      window.dispatchEvent(new CustomEvent('chemdraw-workspace-loaded', { detail: null }));
    }
    await unwatchWorkspaceDirectory();
    this.notify();
  }

  public async loadWorkspace(
    dirPath: string,
    options?: { includeHidden?: boolean; expandedPaths?: string[]; silent?: boolean }
  ): Promise<WorkspaceNode | null> {
    try {
      const normalized = dirPath.replace(/[\\/]+$/, '') || dirPath;
      const rootNode = await readWorkspaceDirectory(
        normalized,
        undefined,
        options?.includeHidden,
        options?.expandedPaths
      );
      this.workspaceNode = rootNode;
      this.workspacePath = normalized;
      const parts = normalized.split(/[/\\]/);
      this.workspaceName = parts[parts.length - 1] || normalized;
      this.recordRecentWorkspace(normalized);
      void watchWorkspaceDirectory(normalized);
      if (!options?.silent && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-workspace-loaded', { detail: rootNode }));
      }
      this.notify();
      return rootNode;
    } catch (err) {
      console.error('Failed to load workspace directory:', err);
      this.removeRecentWorkspace(dirPath);
      return null;
    }
  }

  public handleWorkspacePathRenamed(oldPath: string, newPath: string): void {
    const normOld = oldPath.replace(/[\\/]+$/, '');
    const normNew = newPath.replace(/[\\/]+$/, '');
    let changed = false;

    for (const doc of this.documents.values()) {
      if (!doc.filePath) continue;
      if (doc.filePath === normOld) {
        doc.filePath = normNew;
        const newName = normNew.split(/[/\\]/).pop() || doc.fileName;
        doc.fileName = newName;
        doc.metadata.title = newName;
        doc.isMissingOnDisk = false;
        changed = true;
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('chemdraw-update-tab-title', {
              detail: { id: doc.id, title: doc.fileName },
            })
          );
        }
      } else if (
        doc.filePath.startsWith(`${normOld}/`) ||
        doc.filePath.startsWith(`${normOld}\\`)
      ) {
        const suffix = doc.filePath.slice(normOld.length);
        doc.filePath = `${normNew}${suffix}`;
        doc.isMissingOnDisk = false;
        changed = true;
      }
    }

    if (changed) {
      this.notify();
    }
  }

  public handleWorkspacePathsDeleted(deletedPaths: string[]): string[] {
    const closedIds: string[] = [];
    let dirtyMarked = false;

    for (const rawDeleted of deletedPaths) {
      const normDel = rawDeleted.replace(/[\\/]+$/, '');
      for (const doc of Array.from(this.documents.values())) {
        if (!doc.filePath) continue;
        const isMatch =
          doc.filePath === normDel ||
          doc.filePath.startsWith(`${normDel}/`) ||
          doc.filePath.startsWith(`${normDel}\\`);
        if (!isMatch) continue;

        if (!doc.isDirty) {
          closedIds.push(doc.id);
        } else {
          doc.isMissingOnDisk = true;
          doc.isPreview = false;
          dirtyMarked = true;
        }
      }
    }

    for (const cid of closedIds) {
      this.closeDocument(cid);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-close-tab', { detail: cid }));
      }
    }

    if (dirtyMarked || closedIds.length > 0) {
      this.notify();
    }
    return closedIds;
  }

  private findReplaceablePreviewOrInitialTabId(previewMode: boolean): string | null {
    if (previewMode) {
      const active = this.activeDoc;
      if (active && active.isPreview && !active.isDirty) {
        return active.id;
      }
      for (const doc of this.documents.values()) {
        if (doc.isPreview && !doc.isDirty) {
          return doc.id;
        }
      }
    }
    if (this.documents.size === 1) {
      const only = this.activeDoc;
      if (
        only &&
        !only.filePath &&
        !only.isDirty &&
        only.surfaceKind === 'canvas' &&
        only.molecule.atoms.length === 0 &&
        (only.molecule.texts?.length ?? 0) === 0 &&
        (only.molecule.shapes?.length ?? 0) === 0
      ) {
        return only.id;
      }
    }
    return null;
  }

  public async openWorkspaceFile(
    filePath: string,
    options?: { preview?: boolean; forceReadonlyText?: boolean }
  ): Promise<DocumentItem | null> {
    const isPreview = Boolean(options?.preview);
    const forceReadonly = Boolean(options?.forceReadonlyText);

    for (const doc of this.documents.values()) {
      if (doc.filePath === filePath) {
        if (forceReadonly && doc.surfaceKind !== 'readonly_preview') {
          continue;
        }
        if (!forceReadonly && doc.surfaceKind === 'readonly_preview') {
          const extCheck = (filePath.split('.').pop() || '').toLowerCase();
          const isNative = [
            'xcdx',
            'cdxml',
            'cdx',
            'mol',
            'sdf',
            'smi',
            'smiles',
            'md',
            'markdown',
          ].includes(extCheck);
          if (isNative) continue;
        }
        if (!isPreview && doc.isPreview) {
          doc.isPreview = false;
        }
        this.setActiveDocument(doc.id);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: doc.id }));
        }
        this.notify();
        return doc;
      }
    }

    const fileName = filePath.split(/[/\\]/).pop() || 'untitled';
    const hasDot = fileName.includes('.') && !fileName.startsWith('.');
    const ext = hasDot ? (fileName.split('.').pop() || '').toLowerCase() : '';

    const isChem =
      !forceReadonly &&
      ['xcdx', 'cdxml', 'cdx', 'mol', 'sdf', 'smi', 'smiles'].includes(ext);
    const isMd = !forceReadonly && ['md', 'markdown'].includes(ext);

    if (ext === 'cds' && !forceReadonly) {
      try {
        const res = await loadStationeryFile(filePath);
        const active = this.activeDoc;
        if (res && active && active.surfaceKind === 'canvas') {
          active.style = { ...active.style, ...res.style };
          if (res.page_setup) {
            active.pageSetup = { ...active.pageSetup, ...res.page_setup, show_page_boundary: true };
            if (isTauri) {
              void docSetPageSetup(active.id, active.pageSetup);
            }
          }
          this.notify();
          return active;
        }
      } catch {
        // Fallback to readonly preview below
      }
    }

    const replaceDocId = this.findReplaceablePreviewOrInitialTabId(isPreview);

    const finalizeAndMountDoc = (newDoc: DocumentItem): DocumentItem => {
      newDoc.isPreview = isPreview;
      this.documents.set(newDoc.id, newDoc);
      this.activeDocId = newDoc.id;
      for (const [dId, d] of this.documents) {
        d.tabLifecycleState = dId === newDoc.id ? 'Resumed' : 'Paused';
      }
      this.recordDocHistory(newDoc.id);

      if (replaceDocId && replaceDocId !== newDoc.id && this.documents.has(replaceDocId)) {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('chemdraw-replace-tab', {
              detail: { oldId: replaceDocId, newId: newDoc.id },
            })
          );
        }
        if (isTauri) {
          docClose(replaceDocId).catch(() => {});
          dbRemoveSessionDraft(replaceDocId).catch(() => {});
        }
        this.documents.delete(replaceDocId);
        this.docHistory = this.docHistory.filter((hId) => hId !== replaceDocId);
      } else if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('chemdraw-open-tab', {
            detail: { id: newDoc.id, title: newDoc.fileName },
          })
        );
        window.dispatchEvent(
          new CustomEvent('chemdraw-focus-tab', {
            detail: newDoc.id,
          })
        );
      }

      this.notify();
      return newDoc;
    };

    if (isMd) {
      try {
        const loaded = await readChemicalFile(filePath);
        const newId = `markdown_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        const newDoc = this.createDefaultDoc(newId, fileName);
        newDoc.filePath = filePath;
        newDoc.format = 'markdown';
        newDoc.surfaceKind = 'markdown';
        newDoc.markdownContent = loaded.raw_content ?? '';
        newDoc.markdownMode = 'split';
        newDoc.metadata.title = fileName;
        return finalizeAndMountDoc(newDoc);
      } catch (err) {
        console.warn('Failed to open markdown file:', err);
        return null;
      }
    }

    if (isChem) {
      try {
        const candidateId = `canvas_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        if (isTauri) {
          const opened = await cmdOpen(candidateId, { filePath });
          const newId = opened?.doc_id || candidateId;
          const resolvedName = opened?.title || fileName;
          const newDoc = this.createDefaultDoc(newId, resolvedName);
          newDoc.filePath = filePath;
          newDoc.format = opened?.format || ext;
          newDoc.originalFormat = opened?.format || ext;
          newDoc.capability = 'CadFull';
          newDoc.surfaceKind = 'canvas';
          newDoc.molecule = opened?.molecule ?? { atoms: [], bonds: [] };
          newDoc.initialMolecule = structuredClone(newDoc.molecule);
          newDoc.metadata.title = resolvedName;
          newDoc.sceneCache = createEmptyFragmentSceneCache();
          if (opened?.style) {
            newDoc.style = { ...newDoc.style, ...opened.style };
          }
          if (opened?.page_setup) {
            newDoc.pageSetup = {
              ...newDoc.pageSetup,
              ...opened.page_setup,
              show_page_boundary: true,
            };
          }
          if (opened) {
            if (opened.scene_diff) {
              newDoc.renderScene = applySceneDiffToCache(newDoc.sceneCache, opened.scene_diff);
              newDoc.hitIndex = opened.scene_diff.hit_index;
            } else {
              newDoc.renderScene = opened.scene;
            }
            if (opened.properties) newDoc.properties = opened.properties;
            const pBounds = opened.page_bounds || opened.raster?.page_bounds;
            if (!opened.page_setup && pBounds) {
              const [bx0, by0, bx1, by1] = pBounds;
              const bw = Math.abs(bx1 - bx0);
              const bh = Math.abs(by1 - by0);
              if (bw >= 100 && bh >= 100) {
                newDoc.pageSetup = {
                  ...newDoc.pageSetup,
                  content_width_pt: bw,
                  content_height_pt: bh,
                  show_page_boundary: true,
                };
              }
            }
          }
          const mounted = finalizeAndMountDoc(newDoc);
          this.addRecentFileRecord(filePath, resolvedName, mounted.format, mounted.molecule);
          this.fitToPage(mounted.id);
          return mounted;
        } else {
          const loaded = await readChemicalFile(filePath);
          const newDoc = this.createDefaultDoc(candidateId, fileName);
          newDoc.filePath = filePath;
          newDoc.format = loaded.format;
          newDoc.originalFormat = loaded.original_format;
          newDoc.surfaceKind = 'canvas';
          newDoc.molecule = loaded.molecule;
          newDoc.initialMolecule = structuredClone(loaded.molecule);
          return finalizeAndMountDoc(newDoc);
        }
      } catch (err) {
        console.warn('Chemical parse failed, falling back to readonly preview:', err);
      }
    }

    try {
      const preview = await previewWorkspaceFile(filePath);
      const newId = `preview_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const newDoc = this.createDefaultDoc(newId, fileName);
      newDoc.filePath = filePath;
      newDoc.format = ext || 'plain';
      newDoc.surfaceKind = 'readonly_preview';
      newDoc.readonlyPreview = preview;
      newDoc.metadata.title = fileName;
      return finalizeAndMountDoc(newDoc);
    } catch (err) {
      console.error('Failed to preview workspace file:', err);
      return null;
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

      const lowerPath = filePath.toLowerCase();
      const isMdPath = lowerPath.endsWith('.md') || lowerPath.endsWith('.markdown');
      const fileName = filePath.split(/[/\\]/).pop() || 'untitled.cdxml';

      // Fast single-parse path via Rust CommandCenter for chemical files in Tauri
      let isMd = isMdPath;
      let loadedFormat = lowerPath.split('.').pop() || 'cdxml';
      let originalFormat: string | undefined;
      let rawContent: string | undefined;
      let loadedStyle: ChemicalStyle | undefined;
      let loadedPageSetup: PageSetupConfig | undefined;
      let molecule: Molecule = { atoms: [], bonds: [] };
      let preOpenedState: DocumentStateDto | null = null;

      if (isTauri && !isMdPath) {
        const reusedId =
          this.activeDoc && !this.activeDoc.filePath && this.activeDoc.molecule.atoms.length === 0 && this.documents.size === 1
            ? this.activeDoc.id
            : `canvas_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        const opened = await cmdOpen(reusedId, { filePath });
        if (opened) {
          preOpenedState = opened;
          molecule = opened.molecule;
          loadedFormat = opened.format || loadedFormat;
          originalFormat = opened.format;
          loadedStyle = opened.style;
          loadedPageSetup = opened.page_setup;
        }
      } else {
        const loaded = await readChemicalFile(filePath);
        isMd = loaded.format === 'markdown' || loaded.file_name.endsWith('.md') || loaded.file_name.endsWith('.markdown');
        molecule = loaded.molecule;
        loadedFormat = loaded.format;
        originalFormat = loaded.original_format;
        rawContent = loaded.raw_content;
        loadedStyle = loaded.style;
        loadedPageSetup = loaded.page_setup;
      }

      const current = this.activeDoc;
      if (current && !current.filePath && current.molecule.atoms.length === 0 && this.documents.size === 1) {
        current.fileName = preOpenedState?.title || fileName;
        current.filePath = filePath;
        current.format = loadedFormat;
        current.originalFormat = originalFormat;
        current.capability = 'CadFull';
        current.molecule = molecule;
        current.initialMolecule = structuredClone(molecule);
        current.canUndo = false;
        current.canRedo = false;
        current.isDirty = false;
        if (isMd) {
          current.surfaceKind = 'markdown';
          current.markdownContent = rawContent || DEFAULT_MARKDOWN_TEMPLATE;
          current.markdownMode = 'split';
        } else {
          current.surfaceKind = 'canvas';
          current.sceneCache = createEmptyFragmentSceneCache();
          if (loadedStyle) {
            current.style = { ...current.style, ...loadedStyle };
          }
          if (loadedPageSetup) {
            current.pageSetup = { ...current.pageSetup, ...loadedPageSetup, show_page_boundary: true };
          }
        }
        if (isTauri) {
          try {
            const opened =
              preOpenedState ??
              (await cmdOpen(current.id, {
                filePath,
                formatHint: loadedFormat,
                initialMol: molecule,
              }));
            if (opened) {
              await this.syncBackendState(current.id, opened, false);
              const pBounds = opened.page_bounds || opened.raster?.page_bounds;
              if (!loadedPageSetup && pBounds) {
                const [bx0, by0, bx1, by1] = pBounds;
                const bw = Math.abs(bx1 - bx0);
                const bh = Math.abs(by1 - by0);
                if (bw >= 100 && bh >= 100) {
                  current.pageSetup = {
                    ...current.pageSetup,
                    content_width_pt: bw,
                    content_height_pt: bh,
                    show_page_boundary: true,
                  };
                }
              }
            }
          } catch (e) {
            console.warn('Failed to sync document session to backend:', e);
          }
        }
        this.addRecentFileRecord(filePath, current.fileName, loadedFormat, current.molecule);
        this.notify();
        window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
          detail: { id: current.id, title: current.fileName }
        }));
        if (!isMd) {
          this.fitToPage(current.id);
        }
        return current;
      }

      const prefix = isMd ? 'markdown' : 'canvas';
      const newId = preOpenedState?.doc_id || `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const resolvedFileName = preOpenedState?.title || fileName;
      const newDoc = this.createDefaultDoc(newId, resolvedFileName);
      newDoc.filePath = filePath;
      newDoc.format = loadedFormat;
      newDoc.originalFormat = originalFormat;
      newDoc.capability = 'CadFull';
      newDoc.molecule = molecule;
      newDoc.initialMolecule = structuredClone(molecule);
      newDoc.metadata.title = resolvedFileName;
      if (isMd) {
        newDoc.surfaceKind = 'markdown';
        newDoc.markdownContent = rawContent || DEFAULT_MARKDOWN_TEMPLATE;
        newDoc.markdownMode = 'split';
      } else {
        newDoc.surfaceKind = 'canvas';
        newDoc.sceneCache = createEmptyFragmentSceneCache();
        if (loadedStyle) {
          newDoc.style = { ...newDoc.style, ...loadedStyle };
        }
        if (loadedPageSetup) {
          newDoc.pageSetup = { ...newDoc.pageSetup, ...loadedPageSetup, show_page_boundary: true };
        }
      }

      if (isTauri) {
        try {
          const opened =
            preOpenedState ??
            (await cmdOpen(newId, {
              filePath,
              formatHint: loadedFormat,
              initialMol: molecule,
            }));
          if (opened) {
            if (opened.scene_diff) {
              newDoc.sceneCache = createEmptyFragmentSceneCache();
              newDoc.renderScene = applySceneDiffToCache(newDoc.sceneCache, opened.scene_diff);
              newDoc.hitIndex = opened.scene_diff.hit_index;
            } else {
              newDoc.renderScene = opened.scene;
            }
            if (opened.properties) newDoc.properties = opened.properties;
            const pBounds = opened.page_bounds || opened.raster?.page_bounds;
            if (!loadedPageSetup && pBounds) {
              const [bx0, by0, bx1, by1] = pBounds;
              const bw = Math.abs(bx1 - bx0);
              const bh = Math.abs(by1 - by0);
              if (bw >= 100 && bh >= 100) {
                newDoc.pageSetup = {
                  ...newDoc.pageSetup,
                  content_width_pt: bw,
                  content_height_pt: bh,
                  show_page_boundary: true,
                };
              }
            }
          }
        } catch (e) {
          console.warn('Failed to sync document session to backend:', e);
        }
      }

      this.documents.set(newId, newDoc);
      this.activeDocId = newId;
      this.recordDocHistory(newId);
      this.addRecentFileRecord(filePath, resolvedFileName, loadedFormat, molecule);
      this.notify();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-open-tab', {
          detail: { id: newId, title: newDoc.fileName }
        }));
        window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', {
          detail: newId
        }));
      }
      if (!isMd) {
        this.fitToPage(newDoc.id);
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
    this.documents.set(newId, newDoc);
    if (isTauri) {
      void docOpen(newId, mol).then((st) => {
        const target = this.documents.get(newId);
        if (target && st?.scene) {
          target.renderScene = st.scene;
          this.notify();
        }
      });
    }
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
      } else if (isTauri) {
        const fidelity = await cmdCheckSaveFidelity(doc.id, ext).catch(() => null);
        if (fidelity && !fidelity.is_lossless && fidelity.warnings.length > 0) {
          notificationService.warn(
            `${fidelity.warnings[0].message} (.${fidelity.recommended_format})`,
            { source: 'SaveFidelity' }
          );
        }
        const saved = await cmdSave(doc.id, doc.filePath, ext).catch(() => null);
        if (!saved) {
          await saveChemicalFile(doc.filePath, doc.molecule, ext, doc.id);
        }
      } else {
        await saveChemicalFile(doc.filePath, doc.molecule, ext, doc.id);
      }
      doc.isDirty = false;
      doc.isPreview = false;
      doc.isMissingOnDisk = false;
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
      const isMdDoc = doc.surfaceKind === 'markdown' || doc.format === 'markdown';
      const fmt = (
        format ||
        (isMdDoc ? 'md' : 'xcdx')
      ).toLowerCase();
      const stem = doc.fileName.includes('.')
        ? doc.fileName.replace(/\.[^.]+$/, '')
        : (doc.fileName || 'untitled');
      const defaultName = `${stem}.${fmt}`;
      const chosenPath = await saveFileDialog(defaultName);
      if (chosenPath) {
        const parts = chosenPath.split(/[/\\]/);
        const fileName = parts[parts.length - 1] || defaultName;
        const chosenExt = (chosenPath.split('.').pop() || fmt).toLowerCase();
        if (doc.surfaceKind === 'markdown' || chosenExt === 'md' || chosenExt === 'markdown') {
          await saveTextFile(chosenPath, doc.markdownContent || '');
        } else if (isTauri) {
          const fidelity = await cmdCheckSaveFidelity(doc.id, chosenExt).catch(() => null);
          if (fidelity && !fidelity.is_lossless && fidelity.warnings.length > 0) {
            notificationService.warn(
              `${fidelity.warnings[0].message} (.${fidelity.recommended_format})`,
              { source: 'SaveFidelity' }
            );
          }
          const saved = await cmdSave(doc.id, chosenPath, chosenExt).catch(() => null);
          if (!saved) {
            await saveChemicalFile(chosenPath, doc.molecule, chosenExt, doc.id);
          }
        } else {
          await saveChemicalFile(chosenPath, doc.molecule, chosenExt, doc.id);
        }
        doc.filePath = chosenPath;
        doc.fileName = fileName;
        doc.format = chosenExt;
        doc.isDirty = false;
        doc.isPreview = false;
        doc.isMissingOnDisk = false;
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

    // Scale coordinates authoritatively via Rust CommandCenter if requested
    if (scaleCoordinates && doc.molecule.atoms.length > 0 && Math.abs(style.bond_length - oldBondLen) > 0.5 && isTauri) {
      const ratio = style.bond_length / oldBondLen;
      void cmdDispatch(doc.id, {
        cmd: 'TransformEntities',
        args: {
          atom_ids: doc.molecule.atoms.map((a) => a.id),
          angle_rad: 0,
          scale: ratio,
        },
      }).then((state) => {
        if (state) void this.syncBackendState(doc.id, state);
      });
    }

    this.notify();
    window.dispatchEvent(new CustomEvent('chemdraw-style-changed', { detail: { docId: doc.id, style: doc.style } }));
  }

  public setPageSetup(setupUpdate: Partial<PageSetupConfig>, docId?: string) {
    const doc = docId && this.documents.has(docId) ? this.documents.get(docId)! : this.activeDoc;
    if (!doc) return;
    const next: PageSetupConfig = { ...doc.pageSetup, ...setupUpdate };
    const layoutDimensionChanged =
      ('paper_size' in setupUpdate ||
        'orientation' in setupUpdate ||
        'margins' in setupUpdate ||
        'tiles_across' in setupUpdate ||
        'tiles_down' in setupUpdate) &&
      !('content_width_pt' in setupUpdate) &&
      !('content_height_pt' in setupUpdate);
    if (layoutDimensionChanged) {
      next.content_width_pt = null;
      next.content_height_pt = null;
      if ('margins' in setupUpdate && !('print_margins_pt' in setupUpdate)) {
        next.print_margins_pt = null;
      }
    }
    doc.pageSetup = next;
    if (isTauri) {
      void docSetPageSetup(doc.id, doc.pageSetup);
    }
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
    if (mol) {
      newDoc.molecule = structuredClone(mol);
    }
    this.documents.set(id, newDoc);
    this.activeDocId = id;
    this.applyJournalPreset(preset, id);
    if (isTauri) {
      docOpen(id, newDoc.molecule).catch((e) => {
        console.warn('Failed to initialize document session with backend:', e);
      });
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
      if (isTauri) {
        try {
          const opened = await cmdOpen(doc.id, {
            filePath: doc.filePath,
            formatHint: doc.format,
          });
          if (opened) {
            await this.syncBackendState(doc.id, opened, false);
            doc.canUndo = false;
            doc.canRedo = false;
            doc.isDirty = false;
            reverted = true;
          }
        } catch (e) {
          console.error('Failed to revert from file:', e);
        }
      } else {
        try {
          const loaded = await readChemicalFile(doc.filePath);
          doc.molecule = loaded.molecule;
          doc.canUndo = false;
          doc.canRedo = false;
          doc.isDirty = false;
          reverted = true;
        } catch (e) {
          console.error('Failed to revert from file:', e);
        }
      }
    }
    if (!reverted && doc.initialMolecule) {
      doc.molecule = structuredClone(doc.initialMolecule);
      doc.canUndo = false;
      doc.canRedo = false;
      doc.isDirty = false;
      reverted = true;
      if (isTauri) {
        try {
          const opened = await cmdOpen(doc.id, {
            filePath: doc.filePath || undefined,
            formatHint: doc.format,
            initialMol: doc.molecule,
          });
          if (opened) {
            await this.syncBackendState(doc.id, opened, false);
          }
        } catch (e) {
          console.warn('Failed to sync reverted document session to backend:', e);
        }
      }
    }
    if (reverted) {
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
    if (!doc || !isTauri) return;
    doc.selectedTextIds.clear();
    void docApplyStructureAction(doc.id, 'clear_annotations', [], [], null).then((res) => {
      if (res?.document_state) void this.syncBackendState(doc.id, res.document_state);
      window.dispatchEvent(
        new CustomEvent('chemdraw-toast', { detail: { message: t('msg.cleared_annotations', 'Cleared all annotations and text') } })
      );
    });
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
        this.untitledCounter++;
        const id = `canvas_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        const baseName = result.name
          ? (result.name.endsWith('.xcdx') || result.name.endsWith('.cdxml') ? result.name : `${result.name}.xcdx`)
          : `${t('doc.untitled_prefix', 'Untitled')}-${this.untitledCounter}.xcdx`;
        const newDoc = this.createDefaultDoc(id, baseName);
        newDoc.style = { ...result.style };
        if (result.page_setup) {
          newDoc.pageSetup = { ...newDoc.pageSetup, ...result.page_setup, show_page_boundary: true };
        }
        this.documents.set(id, newDoc);
        this.activeDocId = id;
        for (const [dId, d] of this.documents) {
          d.tabLifecycleState = dId === id ? 'Resumed' : 'Paused';
        }
        if (isTauri) {
          void docOpen(id, newDoc.molecule).then(() => docSetPageSetup(id, newDoc.pageSetup));
        }
        this.centerBlankPage(id);
        this.recordDocHistory(id);
        this.notify();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('chemdraw-open-tab', { detail: { id, title: newDoc.fileName } }));
          window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: id }));
          window.dispatchEvent(new CustomEvent('chemdraw-active-doc-changed', { detail: id }));
          window.dispatchEvent(new CustomEvent('chemdraw-style-changed', { detail: { docId: id, style: newDoc.style } }));
        }
        return id;
      } else {
        const doc = this.activeDoc;
        if (!doc) return null;
        this.setDocumentStyle(result.style, doc.id);
        if (result.page_setup) {
          this.setPageSetup({ ...result.page_setup, show_page_boundary: true }, doc.id);
        }
        return doc.id;
      }
    } catch (err) {
      console.error('Failed to load stationery from disk:', err);
      notificationService.error(t('msg.failed_load_stationery', 'Failed to load stationery: {err}', { err: String(err) }), {
        source: 'Stationery',
      });
      return null;
    }
  }

  public async openOrApplyStationeryPreset(presetId: string, asNewDoc: boolean = true): Promise<string | null> {
    const meta = STATIONERY_OFFICIAL_PRESETS.find((p) => p.id === presetId);
    if (isTauri && meta?.cdsFileName) {
      return await this.loadCustomStationery(`embedded://${meta.cdsFileName}`, asNewDoc);
    }
    if (asNewDoc) {
      const id = this.createNewDocumentFromPreset(presetId as JournalPreset);
      this.centerBlankPage(id);
      return id;
    }
    this.applyJournalPreset(presetId as JournalPreset, undefined, true);
    return this.activeDocId;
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
  (window as unknown as Record<string, unknown>).__CHEMDRAW_DOCUMENT_STORE__ = documentStore;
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