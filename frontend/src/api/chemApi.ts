import { invoke } from '@tauri-apps/api/core';
import type { ChemicalPropertyReport, Molecule, NmrSpectrumResult } from '../types/chem';

export const isTauri = typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

import {
  PERIODIC_TABLE,
  getAtomicWeight,
  getMonoisotopicMass,
  getStandardValence,
  type ElementData,
} from '../constants/periodicTable';

export async function getPeriodicTable(): Promise<ElementData[]> {
  if (isTauri) {
    try {
      return await invoke<ElementData[]>('get_periodic_table');
    } catch {
      // Fallback
    }
  }
  return PERIODIC_TABLE;
}

export async function analyzeMolecule(mol: Molecule): Promise<ChemicalPropertyReport> {
  if (isTauri) {
    return await invoke<ChemicalPropertyReport>('analyze_molecule', { mol });
  }
  return computeFallbackAnalysis(mol);
}

export interface ChemicalCalculationResult {
  raw_formula: string;
  subscript_formula: string;
  molecular_weight: number;
  formatted_mw: string;
  is_selection: boolean;
  atom_count: number;
  bond_count: number;
  element_counts: [string, number][];
  bond_type_counts: [string, number][];
}

export async function calculateChemStats(
  mol: Molecule,
  selectedAtoms?: number[],
  selectedBonds?: number[]
): Promise<ChemicalCalculationResult> {
  if (isTauri) {
    return await invoke<ChemicalCalculationResult>('calculate_chem_stats', {
      mol,
      selectedAtoms: selectedAtoms ?? [],
      selectedBonds: selectedBonds ?? [],
    });
  }
  return computeFallbackChemStats(mol, selectedAtoms, selectedBonds);
}

export function computeFallbackChemStats(
  mol: Molecule,
  selectedAtoms?: number[],
  _selectedBonds?: number[]
): ChemicalCalculationResult {
  const isSelection = (selectedAtoms?.length ?? 0) > 0;
  const targetAtoms = isSelection
    ? mol.atoms.filter(a => selectedAtoms!.includes(a.id))
    : mol.atoms;
  const targetAtomIds = new Set(targetAtoms.map(a => a.id));
  const targetBonds = isSelection
    ? mol.bonds.filter(b => targetAtomIds.has(b.source) && targetAtomIds.has(b.target))
    : mol.bonds;

  if (targetAtoms.length === 0) {
    return {
      raw_formula: '—',
      subscript_formula: '—',
      molecular_weight: 0.0,
      formatted_mw: '—',
      is_selection: isSelection,
      atom_count: 0,
      bond_count: 0,
      element_counts: [],
      bond_type_counts: [],
    };
  }

  // Count valence used per atom
  const valenceMap = new Map<number, number>();
  for (const b of targetBonds) {
    const order =
      b.bond_type === 'Double'
        ? 2
        : b.bond_type === 'Triple'
        ? 3
        : b.bond_type === 'Quadruple'
        ? 4
        : 1;
    valenceMap.set(b.source, (valenceMap.get(b.source) || 0) + order);
    valenceMap.set(b.target, (valenceMap.get(b.target) || 0) + order);
  }

  const counts = new Map<string, number>();
  let totalImplicitH = 0;
  let mw = 0.0;

  for (const a of targetAtoms) {
    counts.set(a.element, (counts.get(a.element) || 0) + 1);
    mw += getAtomicWeight(a.element);

    if (a.explicit_hydrogens !== undefined && a.explicit_hydrogens !== null) {
      totalImplicitH += a.explicit_hydrogens;
    } else if (a.element !== 'H') {
      const used = valenceMap.get(a.id) || 0;
      const stdVal = getStandardValence(a.element);
      const imp = Math.max(0, stdVal - used);
      totalImplicitH += imp;
    }
  }

  if (totalImplicitH > 0) {
    counts.set('H', (counts.get('H') || 0) + totalImplicitH);
    mw += totalImplicitH * getAtomicWeight('H');
  }

  // Hill notation: C first, then H, then alphabetical
  let rawFormula = '';
  if (counts.has('C')) {
    const cCount = counts.get('C')!;
    rawFormula += 'C' + (cCount > 1 ? cCount : '');
    if (counts.has('H')) {
      const hCount = counts.get('H')!;
      rawFormula += 'H' + (hCount > 1 ? hCount : '');
    }
  } else if (counts.has('H')) {
    const hCount = counts.get('H')!;
    rawFormula += 'H' + (hCount > 1 ? hCount : '');
  }

  const otherElements = Array.from(counts.keys())
    .filter(k => k !== 'C' && (k !== 'H' || !counts.has('C')))
    .sort();

  for (const sym of otherElements) {
    if (sym === 'H' && !counts.has('C')) continue;
    const cnt = counts.get(sym)!;
    rawFormula += sym + (cnt > 1 ? cnt : '');
  }

  // Subscript formula
  const subMap: Record<string, string> = {
    '0': '₀',
    '1': '₁',
    '2': '₂',
    '3': '₃',
    '4': '₄',
    '5': '₅',
    '6': '₆',
    '7': '₇',
    '8': '₈',
    '9': '₉',
  };
  const subscriptFormula = rawFormula.replace(/\d/g, d => subMap[d] || d);

  // Element counts sorted: C, H, then alphabetical
  const elementCounts: [string, number][] = Array.from(counts.entries()).sort((a, b) => {
    if (a[0] === 'C') return -1;
    if (b[0] === 'C') return 1;
    if (a[0] === 'H') return -1;
    if (b[0] === 'H') return 1;
    return a[0].localeCompare(b[0]);
  });

  // Bond type counts
  const bondTypeMap = new Map<string, number>();
  for (const b of targetBonds) {
    bondTypeMap.set(b.bond_type, (bondTypeMap.get(b.bond_type) || 0) + 1);
  }
  const bondTypeCounts: [string, number][] = Array.from(bondTypeMap.entries()).sort(
    (a, b) => b[1] - a[1]
  );

  return {
    raw_formula: rawFormula,
    subscript_formula: subscriptFormula,
    molecular_weight: mw,
    formatted_mw: `${mw.toFixed(3)} g/mol`,
    is_selection: isSelection,
    atom_count: targetAtoms.length,
    bond_count: targetBonds.length,
    element_counts: elementCounts,
    bond_type_counts: bondTypeCounts,
  };
}

function computeFallbackAnalysis(mol: Molecule): ChemicalPropertyReport {
  const stats = computeFallbackChemStats(mol);
  let exactMass = 0.0;
  for (const [elem, count] of stats.element_counts) {
    exactMass += count * getMonoisotopicMass(elem);
  }

  const elementalAnalysis: [string, number][] = stats.element_counts.map(([elem, count]) => {
    const weight = count * getAtomicWeight(elem);
    const pct = stats.molecular_weight > 0 ? (weight / stats.molecular_weight) * 100 : 0;
    return [elem, Number(pct.toFixed(2))];
  });

  return {
    formula: stats.raw_formula,
    molecular_weight: stats.molecular_weight,
    exact_mass: exactMass,
    elemental_analysis: elementalAnalysis,
    valence_warnings: [],
  };
}

export async function cleanupMolecule(mol: Molecule, bondLength: number = 40.0): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('cleanup_molecule', { mol, bondLength });
  }
  return mol;
}

export async function predict1HNmrSpectrum(mol: Molecule): Promise<NmrSpectrumResult> {
  if (isTauri) {
    return await invoke<NmrSpectrumResult>('predict_1h_nmr_spectrum', { mol });
  }
  return {
    nucleus: '1H',
    frequency_mhz: 400.0,
    peaks: [
      { shift_ppm: 7.27, intensity: 6.0, splitting: 's', assignment: 'Aromatic C-H' },
    ],
    summary: 'Predicted 1H NMR at 400 MHz',
  };
}

export async function predict13CNmrSpectrum(mol: Molecule): Promise<NmrSpectrumResult> {
  if (isTauri) {
    return await invoke<NmrSpectrumResult>('predict_13c_nmr_spectrum', { mol });
  }
  return {
    nucleus: '13C',
    frequency_mhz: 100.0,
    peaks: [
      { shift_ppm: 128.4, intensity: 6.0, splitting: 's', assignment: 'Benzene carbons' },
    ],
    summary: 'Predicted 13C NMR at 100 MHz',
  };
}

export async function smilesToMolecule(smiles: string, startPos?: [number, number]): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('smiles_to_molecule', { smiles, startPos });
  }
  return parseFormat(smiles, 'smiles', startPos);
}

export async function moleculeToSmiles(mol: Molecule): Promise<string> {
  if (isTauri) {
    return await invoke<string>('molecule_to_smiles', { mol });
  }
  return 'c1ccccc1';
}

export async function parseFormat(content: string, format: string, startPos?: [number, number]): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('parse_format', { content, format, startPos });
  }
  return {
    atoms: [
      { id: 1, element: 'C', pos: [300, 200], charge: 0 },
      { id: 2, element: 'C', pos: [340, 225], charge: 0 },
    ],
    bonds: [{ id: 1, source: 1, target: 2, bond_type: 'Single' }],
  };
}

export function fallbackMoleculeToCdxml(mol: Molecule): string {
  let xml = `<?xml version="1.0" encoding="UTF-8" ?>\n<!DOCTYPE CDXML SYSTEM "http://www.cambridgesoft.com/xml/cdxml.dtd">\n<CDXML>\n  <page id="0">\n    <fragment id="1">\n`;
  for (const a of mol.atoms) {
    xml += `      <node id="${a.id}" Element="${a.element}" Charge="${a.charge || 0}" 2DPosition="${a.pos[0]} ${a.pos[1]}" />\n`;
  }
  for (const b of mol.bonds) {
    const order = b.bond_type === 'Double' ? 2 : b.bond_type === 'Triple' ? 3 : 1;
    xml += `      <bond id="${b.id}" Begin="${b.source}" End="${b.target}" Order="${order}" />\n`;
  }
  xml += `    </fragment>\n  </page>\n</CDXML>`;
  return xml;
}

export async function exportFormat(mol: Molecule, format: string): Promise<string> {
  if (isTauri) {
    return await invoke<string>('export_format', { mol, format });
  }
  const fmt = format.toLowerCase();
  if (fmt === 'cdxml') return fallbackMoleculeToCdxml(mol);
  if (fmt === 'json') return JSON.stringify(mol, null, 2);
  return fallbackMoleculeToCdxml(mol);
}

export async function copyAsFormat(
  mol: Molecule,
  format: string,
  selectedAtoms?: number[],
  selectedBonds?: number[]
): Promise<string> {
  if (isTauri) {
    return await invoke<string>('copy_as_format', {
      mol,
      format,
      selectedAtoms,
      selectedBonds,
    });
  }
  return `SMILES_or_CDXML_fallback_${format}`;
}

export async function exportBinaryFormat(mol: Molecule, format: string): Promise<Uint8Array> {
  if (isTauri) {
    const bytes = await invoke<number[]>('export_binary_format', { mol, format });
    return new Uint8Array(bytes);
  }
  return new Uint8Array([0, 1, 2, 3]);
}

export async function importBinaryFormat(bytes: Uint8Array, format: string): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('import_binary_format', {
      bytes: Array.from(bytes),
      format,
    });
  }
  throw new Error('Binary import requires Tauri backend');
}

export async function loadPreset(name: string): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('load_preset', { name });
  }
  return {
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
}

export async function alignMoleculeAtoms(
  mol: Molecule,
  atomIds: number[],
  mode: string
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('align_molecule_atoms', {
      mol,
      atomIds,
      mode,
    });
  }
  return mol;
}

export async function distributeMoleculeAtoms(
  mol: Molecule,
  atomIds: number[],
  mode: string
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('distribute_molecule_atoms', {
      mol,
      atomIds,
      mode,
    });
  }
  return mol;
}

export async function rotateMoleculeAtoms(
  mol: Molecule,
  atomIds?: number[],
  angleRad: number = Math.PI / 2
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('rotate_molecule_atoms', {
      mol,
      atomIds,
      angleRad,
    });
  }
  return mol;
}

export async function flipMoleculeAtoms(
  mol: Molecule,
  atomIds?: number[],
  horizontal: boolean = true
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('flip_molecule_atoms', {
      mol,
      atomIds,
      horizontal,
    });
  }
  return mol;
}

export interface JoinAtomsResult {
  molecule: Molecule;
  joined_atom_id: number | null;
  merged_count: number;
}

export async function joinMoleculeAtoms(
  mol: Molecule,
  atomIds?: number[],
  tolerance: number = 25.0
): Promise<JoinAtomsResult> {
  if (isTauri) {
    return await invoke<JoinAtomsResult>('join_molecule_atoms', {
      mol,
      atomIds,
      tolerance,
    });
  }
  return { molecule: mol, joined_atom_id: null, merged_count: 0 };
}

export async function scaleMoleculeAtoms(
  mol: Molecule,
  atomIds?: number[],
  scaleFactor: number = 1.2,
  center?: [number, number]
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('scale_molecule_atoms', {
      mol,
      atomIds,
      scaleFactor,
      center,
    });
  }
  return mol;
}

export async function centerMoleculeOnPage(
  mol: Molecule,
  atomIds?: number[],
  pageCenter?: [number, number]
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('center_molecule_on_page', {
      mol,
      atomIds,
      pageCenter,
    });
  }
  return mol;
}

export async function stampFunctionalGroup(
  mol: Molecule,
  group: string,
  center?: [number, number],
  bondLength?: number
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('stamp_functional_group', {
      mol,
      group,
      center,
      bondLength,
    });
  }
  return mol;
}

export async function applyChemToolAction(
  mol: Molecule,
  tool: string,
  pos: [number, number],
  targetAtomId?: number,
  targetBondId?: number,
  bondSourceAtomId?: number
): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('apply_chem_tool_action', {
      mol,
      tool,
      pos,
      targetAtomId: targetAtomId ?? null,
      targetBondId: targetBondId ?? null,
      bondSourceAtomId: bondSourceAtomId ?? null,
    });
  }
  return mol;
}

export async function loadBenchmarkDataset(name: string): Promise<Molecule> {
  if (isTauri) {
    return await invoke<Molecule>('load_benchmark_dataset', { name });
  }
  return { atoms: [], bonds: [] };
}

export interface WorkspaceNode {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder';
  parent_id: string | null;
  format?: string;
  size?: number;
  children?: WorkspaceNode[];
}

export interface LoadedChemicalFile {
  file_path: string;
  file_name: string;
  format: string;
  original_format?: string;
  molecule: Molecule;
  atom_count: number;
  bond_count: number;
  is_transmuted_to_xcdx?: boolean;
}

export async function convertFormatToXcdx(bytes: Uint8Array, fromFormat: string): Promise<Uint8Array> {
  if (isTauri) {
    const res = await invoke<number[]>('convert_format_to_xcdx', {
      bytes: Array.from(bytes),
      fromFormat,
    });
    return new Uint8Array(res);
  }
  return bytes;
}

export async function convertXcdxToFormat(xcdxBytes: Uint8Array, toFormat: string): Promise<Uint8Array> {
  if (isTauri) {
    const res = await invoke<number[]>('convert_xcdx_to_format', {
      xcdxBytes: Array.from(xcdxBytes),
      toFormat,
    });
    return new Uint8Array(res);
  }
  return xcdxBytes;
}

export async function openFolderDialog(): Promise<string | null> {
  if (isTauri) {
    return await invoke<string | null>('open_folder_dialog');
  }
  return null;
}

export async function openFileDialog(): Promise<string | null> {
  if (isTauri) {
    return await invoke<string | null>('open_file_dialog');
  }
  return null;
}

export async function saveFileDialog(defaultName?: string): Promise<string | null> {
  if (isTauri) {
    return await invoke<string | null>('save_file_dialog', { defaultName });
  }
  const entered = window.prompt('另存为化学文件 (输入保存文件名):', defaultName || 'untitled.cdxml');
  return entered && entered.trim().length > 0 ? entered.trim() : null;
}

export async function readWorkspaceDirectory(dirPath: string, maxDepth?: number): Promise<WorkspaceNode> {
  if (isTauri) {
    return await invoke<WorkspaceNode>('read_workspace_directory', { dirPath, maxDepth });
  }
  throw new Error('Reading directory requires Tauri backend');
}

export async function readChemicalFile(filePath: string): Promise<LoadedChemicalFile> {
  if (isTauri) {
    return await invoke<LoadedChemicalFile>('read_chemical_file', { filePath });
  }
  throw new Error('Reading chemical file requires Tauri backend');
}

export async function saveChemicalFile(filePath: string, mol: Molecule, format: string): Promise<number> {
  if (isTauri) {
    return await invoke<number>('save_chemical_file', { filePath, mol, format });
  }
  // Browser mode fallback: export formatted file and trigger browser download
  const content = await exportFormat(mol, format);
  const blob = new Blob([content], { type: 'application/xml;charset=utf-8' });
  const fileName = filePath.split(/[/\\]/).pop() || `molecule.${format}`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return content.length;
}

export async function createWorkspaceItem(parentPath: string, name: string, isDir: boolean): Promise<WorkspaceNode> {
  if (isTauri) {
    return await invoke<WorkspaceNode>('create_workspace_item', { parentPath, name, isDir });
  }
  throw new Error('Creating workspace item requires Tauri backend');
}

export async function deleteWorkspaceItem(path: string): Promise<void> {
  if (isTauri) {
    await invoke<void>('delete_workspace_item', { path });
    return;
  }
}

export async function renameWorkspaceItem(oldPath: string, newPath: string): Promise<string> {
  if (isTauri) {
    return await invoke<string>('rename_workspace_item', { oldPath, newPath });
  }
  return newPath;
}

export async function syncMenuChecked(id: string, checked: boolean): Promise<void> {
  if (isTauri) {
    try {
      await invoke('sync_menu_item_checked', { id, checked });
    } catch {
      // Ignored if menu item is not checkable or not in desktop mode
    }
  }
}

// ==========================================
// SQLite & LanceDB Vector Storage API
// ==========================================

export interface DocumentIndexRecord {
  id: string;
  file_path: string;
  file_name: string;
  file_format: string;
  file_hash: string;
  formula?: string;
  molecular_weight?: number;
  smiles?: string;
  inchikey?: string;
  atom_count: number;
  bond_count: number;
  thumbnail_png?: number[];
  updated_at: number;
}

export interface SessionDraftRecord {
  doc_id: string;
  tab_index: number;
  file_path?: string;
  is_dirty: boolean;
  wal_log_bytes?: number[];
  snapshot_xcdx?: number[];
  last_active_at: number;
}

export interface CustomTemplateRecord {
  id: string;
  category: string;
  name: string;
  molecule_json: string;
  shortcut_key?: string;
  usage_count: number;
  created_at: number;
}

export interface VectorHit {
  id: string;
  distance: number;
  smiles: string;
  formula: string;
  title: string;
}

export async function dbSearchDocuments(
  query: string,
  minMw?: number,
  maxMw?: number,
  limit?: number
): Promise<DocumentIndexRecord[]> {
  if (isTauri) {
    return await invoke<DocumentIndexRecord[]>('db_search_documents', {
      query,
      minMw,
      maxMw,
      limit,
    });
  }
  return [];
}

export async function dbListRecentDocuments(limit?: number): Promise<DocumentIndexRecord[]> {
  if (isTauri) {
    return await invoke<DocumentIndexRecord[]>('db_list_recent_documents', { limit });
  }
  return [];
}

export async function dbDeleteDocument(filePath: string): Promise<boolean> {
  if (isTauri) {
    return await invoke<boolean>('db_delete_document', { filePath });
  }
  return false;
}

export async function dbSaveSessionDraft(draft: SessionDraftRecord): Promise<void> {
  if (isTauri) {
    await invoke<void>('db_save_session_draft', { draft });
  }
}

export async function dbListSessionDrafts(): Promise<SessionDraftRecord[]> {
  if (isTauri) {
    return await invoke<SessionDraftRecord[]>('db_list_session_drafts');
  }
  return [];
}

export async function dbRemoveSessionDraft(docId: string): Promise<boolean> {
  if (isTauri) {
    return await invoke<boolean>('db_remove_session_draft', { docId });
  }
  return false;
}

export async function dbSaveCustomTemplate(template: CustomTemplateRecord): Promise<void> {
  if (isTauri) {
    await invoke<void>('db_save_custom_template', { template });
  }
}

export async function dbListCustomTemplates(category?: string): Promise<CustomTemplateRecord[]> {
  if (isTauri) {
    return await invoke<CustomTemplateRecord[]>('db_list_custom_templates', { category });
  }
  return [];
}

export async function dbDeleteCustomTemplate(id: string): Promise<boolean> {
  if (isTauri) {
    return await invoke<boolean>('db_delete_custom_template', { id });
  }
  return false;
}

export async function vectorUpsertMolecule(
  id: string,
  smiles: string,
  formula: string,
  title: string,
  vector?: number[]
): Promise<void> {
  if (isTauri) {
    await invoke<void>('vector_upsert_molecule', {
      id,
      smiles,
      formula,
      title,
      vector,
    });
  }
}

export async function vectorSearchSimilar(
  querySmiles?: string,
  queryVector?: number[],
  limit?: number
): Promise<VectorHit[]> {
  if (isTauri) {
    return await invoke<VectorHit[]>('vector_search_similar', {
      querySmiles,
      queryVector,
      limit,
    });
  }
  return [];
}

export async function vectorDelete(id: string): Promise<void> {
  if (isTauri) {
    await invoke<void>('vector_delete', { id });
  }
}

export async function computeMoleculeEmbedding(mol: Molecule): Promise<number[]> {
  if (isTauri) {
    return await invoke<number[]>('compute_molecule_embedding', { mol });
  }
  return new Array(768).fill(0);
}

export interface PluginPackage {
  manifest_json: string;
  files: Record<string, string>;
}

export async function unpackPluginZip(zipBytes: number[]): Promise<PluginPackage> {
  if (isTauri) {
    return await invoke<PluginPackage>('unpack_plugin_zip', { zipBytes });
  }
  throw new Error('Web environment: please use client zip reader');
}

export async function importPluginZipDialog(): Promise<PluginPackage | null> {
  if (isTauri) {
    return await invoke<PluginPackage | null>('import_plugin_zip_dialog');
  }
  return null;
}

export async function generateSamplePeptidePluginZip(): Promise<number[]> {
  if (isTauri) {
    return await invoke<number[]>('generate_sample_peptide_plugin_zip');
  }
  return [];
}

// --------------------------------------------------------------------------
// View Menu (视图菜单) Rust-Powered High Performance Features
// --------------------------------------------------------------------------

export interface Atom3D {
  id: number;
  element: string;
  pos: [number, number, number];
  vdw_radius: number;
  color: string;
  is_hydrogen: boolean;
}

export interface Bond3D {
  id: number;
  source: number;
  target: number;
  bond_type: string;
  order: number;
}

export interface Molecule3D {
  atoms: Atom3D[];
  bonds: Bond3D[];
  center: [number, number, number];
  radius: number;
  formula: string;
  mw: number;
}

export async function generate3dCoordinates(mol: Molecule): Promise<Molecule3D> {
  if (isTauri) {
    return await invoke<Molecule3D>('generate_3d_coordinates', { mol });
  }
  // Client fallback
  return {
    atoms: mol.atoms.map(a => ({
      id: a.id,
      element: a.element,
      pos: [a.pos[0] * 0.038, -a.pos[1] * 0.038, 0],
      vdw_radius: 1.7,
      color: '#38bdf8',
      is_hydrogen: a.element === 'H',
    })),
    bonds: mol.bonds.map(b => ({
      id: b.id,
      source: b.source,
      target: b.target,
      bond_type: b.bond_type,
      order: b.bond_type === 'Double' ? 2 : b.bond_type === 'Triple' ? 3 : 1,
    })),
    center: [0, 0, 0],
    radius: 3.5,
    formula: 'Molecule',
    mw: 100.0,
  };
}

export interface ChemicalComponent {
  id: number;
  role: 'reactant' | 'reagent' | 'product';
  formula: string;
  molecular_weight: number;
  exact_mass: number;
  mass_mg: number;
  mmol: number;
  equivalents: number;
  is_limiting: boolean;
  atom_count: number;
  bond_count: number;
  atom_ids: number[];
}

export interface StoichiometryReport {
  components: ChemicalComponent[];
  limiting_reactant_id: number | null;
  theoretical_yield_mg: number;
  theoretical_yield_mmol: number;
  isolated_yield_percent: number;
  atom_economy_percent: number;
  is_balanced: boolean;
  reaction_equation_str: string;
}

export async function calculateStoichiometry(
  mol: Molecule,
  limitingScaleMg?: number,
  isolatedMg?: number
): Promise<StoichiometryReport> {
  if (isTauri) {
    return await invoke<StoichiometryReport>('calculate_stoichiometry', {
      mol,
      limitingScaleMg,
      isolatedMg,
    });
  }
  // Client fallback
  return {
    components: [],
    limiting_reactant_id: null,
    theoretical_yield_mg: limitingScaleMg || 100,
    theoretical_yield_mmol: 1.0,
    isolated_yield_percent: 85,
    atom_economy_percent: 100,
    is_balanced: false,
    reaction_equation_str: 'Client Mode',
  };
}

export interface ChemicalWarningDetail {
  atom_id: number | null;
  bond_id: number | null;
  severity: 'error' | 'warning' | 'info';
  code: string;
  message: string;
  suggestion: string | null;
  pos: [number, number] | null;
}

export async function validateStructureDetailed(mol: Molecule): Promise<ChemicalWarningDetail[]> {
  if (isTauri) {
    return await invoke<ChemicalWarningDetail[]>('validate_structure_detailed', { mol });
  }
  return [];
}

export interface CadGeometryMetrics {
  bbox: [number, number, number, number];
  width: number;
  height: number;
  center_of_mass: [number, number];
  centroid: [number, number];
  radius_of_gyration: number;
  principal_angle_deg: number;
  avg_bond_length: number;
  total_atoms: number;
  total_bonds: number;
}

export async function computeCadGeometry(
  mol: Molecule,
  selectedAtoms?: number[]
): Promise<CadGeometryMetrics> {
  if (isTauri) {
    return await invoke<CadGeometryMetrics>('compute_cad_geometry', {
      mol,
      selectedAtoms: selectedAtoms ?? [],
    });
  }
  return {
    bbox: [0, 0, 100, 100],
    width: 100,
    height: 100,
    center_of_mass: [50, 50],
    centroid: [50, 50],
    radius_of_gyration: 25,
    principal_angle_deg: 0,
    avg_bond_length: 40,
    total_atoms: mol.atoms.length,
    total_bonds: mol.bonds.length,
  };
}

export interface ViewportFitResult {
  pan: [number, number];
  zoom: number;
  content_center: [number, number];
}

export async function fitViewportToScreen(
  mol: Molecule,
  viewportWidth: number,
  viewportHeight: number,
  padding?: number
): Promise<ViewportFitResult> {
  if (isTauri) {
    return await invoke<ViewportFitResult>('fit_viewport_to_screen', {
      mol,
      viewportWidth,
      viewportHeight,
      padding,
    });
  }
  return {
    pan: [viewportWidth / 2 - 300, viewportHeight / 2 - 250],
    zoom: 1.0,
    content_center: [300, 250],
  };
}

export interface SnapResult {
  snapped_pos: [number, number];
  is_angle_snapped: boolean;
  snapped_angle_deg: number | null;
  is_length_snapped: boolean;
}

export async function calculateCadSnapping(
  cursorPos: [number, number],
  anchorPos?: [number, number],
  gridSize?: number,
  bondLength?: number
): Promise<SnapResult> {
  if (isTauri) {
    return await invoke<SnapResult>('calculate_cad_snapping', {
      cursorPos,
      anchorPos: anchorPos ?? null,
      gridSize: gridSize ?? 20.0,
      bondLength: bondLength ?? 40.0,
    });
  }
  return {
    snapped_pos: cursorPos,
    is_angle_snapped: false,
    snapped_angle_deg: null,
    is_length_snapped: false,
  };
}




