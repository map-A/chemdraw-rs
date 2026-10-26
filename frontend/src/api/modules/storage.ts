import { invoke } from '@tauri-apps/api/core';
import type { Molecule } from '../../types/chem';
import { isTauri } from './common';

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

export async function dbClearRecentDocuments(): Promise<boolean> {
  if (isTauri) {
    await invoke<void>('db_clear_recent_documents');
    return true;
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
