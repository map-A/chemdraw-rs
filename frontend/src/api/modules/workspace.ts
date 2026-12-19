import { invoke } from '@tauri-apps/api/core';
import type { Molecule, ChemicalStyle, PageSetupConfig } from '../../types/chem';
import { isTauri } from './common';

export interface WorkspaceNode {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder';
  parent_id: string | null;
  format?: string;
  size?: number;
  modified_ms?: number;
  is_hidden?: boolean;
  has_children?: boolean;
  children?: WorkspaceNode[];
}

export interface WorkspaceSearchMatch {
  id: string;
  name: string;
  path: string;
  relative_path: string;
  type: 'file' | 'folder';
  format?: string;
  size?: number;
  modified_ms?: number;
}

export interface WorkspaceFilePreview {
  file_path: string;
  file_name: string;
  kind: 'image' | 'text' | 'binary';
  mime_type: string;
  language?: string;
  size: number;
  modified_ms?: number;
  text_content?: string;
  data_base64?: string;
  line_count?: number;
  truncated: boolean;
}

export interface WorkspaceFsChangedPayload {
  root_path: string;
  changed_dirs: string[];
}

export interface LoadedChemicalFile {
  file_path: string;
  file_name: string;
  format: string;
  original_format?: string;
  capability?: 'CadFull' | 'MoleculeOnly' | 'ReactionOnly';
  molecule: Molecule;
  atom_count: number;
  bond_count: number;
  is_transmuted_to_xcdx?: boolean;
  raw_content?: string;
  page_setup?: PageSetupConfig;
  style?: ChemicalStyle;
}

export interface SampleSummary {
  id: string;
  command_id: string;
  name: string;
  en_name: string;
  file_name: string;
  file_path: string;
  category: string;
  description: string;
  atom_count: number;
  bond_count: number;
  file_size: number;
}

export interface StationerySummary {
  id: string;
  name: string;
  file_path: string;
  format: 'cds' | 'cdxml' | 'json';
  is_builtin: boolean;
  description: string;
}

export interface StationeryFileResult {
  name: string;
  file_path?: string;
  format: string;
  is_builtin: boolean;
  style: ChemicalStyle;
  page_setup?: PageSetupConfig;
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

export async function openStationeryDialog(): Promise<string | null> {
  if (isTauri) {
    return await invoke<string | null>('open_stationery_dialog');
  }
  return null;
}

export async function saveFileDialog(defaultName?: string): Promise<string | null> {
  if (isTauri) {
    return await invoke<string | null>('save_file_dialog', { defaultName });
  }
  const fallbackName = defaultName?.trim();
  return fallbackName && fallbackName.length > 0 ? fallbackName : 'untitled.cdxml';
}

export async function readWorkspaceDirectory(
  dirPath: string,
  maxDepth?: number,
  includeHidden?: boolean,
  expandedPaths?: string[]
): Promise<WorkspaceNode> {
  if (isTauri) {
    return await invoke<WorkspaceNode>('read_workspace_directory', {
      dirPath,
      maxDepth,
      includeHidden,
      expandedPaths,
    });
  }
  throw new Error('Reading directory requires Tauri backend');
}

export async function readWorkspaceChildren(
  dirPath: string,
  includeHidden?: boolean
): Promise<WorkspaceNode[]> {
  if (isTauri) {
    return await invoke<WorkspaceNode[]>('read_workspace_children', {
      dirPath,
      includeHidden,
    });
  }
  return [];
}

export async function readChemicalFile(filePath: string): Promise<LoadedChemicalFile> {
  if (isTauri) {
    return await invoke<LoadedChemicalFile>('read_chemical_file', { filePath });
  }
  throw new Error('Reading chemical file requires Tauri backend');
}

export async function saveChemicalFile(filePath: string, mol: Molecule, format: string, docId?: string): Promise<number> {
  if (isTauri) {
    return await invoke<number>('save_chemical_file', { filePath, mol, format, docId: docId || null });
  }
  // Browser mode fallback: export formatted file and trigger browser download
  const content = JSON.stringify(mol, null, 2);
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

export async function saveTextFile(filePath: string, content: string): Promise<number> {
  if (isTauri) {
    return await invoke<number>('save_text_file', { filePath, content });
  }
  // Browser mode fallback: export formatted file and trigger browser download
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const fileName = filePath.split(/[/\\]/).pop() || 'document.md';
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

export async function scanStationeryDirectories(customPaths?: string[]): Promise<StationerySummary[]> {
  if (isTauri) {
    try {
      return await invoke<StationerySummary[]>('scan_stationery_directories', { customPaths });
    } catch (err) {
      console.error('Failed to scan stationery directories:', err);
      return [];
    }
  }
  return [];
}

export async function loadStationeryFile(filePath: string): Promise<StationeryFileResult> {
  if (isTauri) {
    return await invoke<StationeryFileResult>('load_stationery_file', { filePath });
  }
  throw new Error('Loading stationery file requires Tauri backend');
}

export async function openStationeryFolder(): Promise<string> {
  if (isTauri) {
    try {
      return await invoke<string>('open_stationery_folder');
    } catch (err) {
      console.error('Failed to open stationery folder:', err);
      return '';
    }
  }
  return '';
}

export async function scanSampleFiles(customPaths?: string[]): Promise<SampleSummary[]> {
  if (isTauri) {
    try {
      return await invoke<SampleSummary[]>('scan_sample_files', { customPaths });
    } catch (err) {
      console.error('Failed to scan sample files:', err);
      return [];
    }
  }
  return [];
}

export async function openSamplesFolder(): Promise<string> {
  if (isTauri) {
    try {
      return await invoke<string>('open_samples_folder');
    } catch (err) {
      console.error('Failed to open samples folder:', err);
      return '';
    }
  }
  return '';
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

export async function deleteWorkspaceItems(paths: string[], permanent = false): Promise<string[]> {
  if (isTauri) {
    return await invoke<string[]>('delete_workspace_items', { paths, permanent });
  }
  return paths;
}

export async function renameWorkspaceItem(oldPath: string, newPath: string): Promise<string> {
  if (isTauri) {
    return await invoke<string>('rename_workspace_item', { oldPath, newPath });
  }
  return newPath;
}

export async function copyOrMoveWorkspaceItems(
  sources: string[],
  targetDir: string,
  isMove: boolean
): Promise<string[]> {
  if (isTauri) {
    return await invoke<string[]>('copy_or_move_workspace_items', {
      sources,
      targetDir,
      isMove,
    });
  }
  return sources;
}

export async function duplicateWorkspaceItems(paths: string[]): Promise<string[]> {
  if (isTauri) {
    return await invoke<string[]>('duplicate_workspace_items', { paths });
  }
  return [];
}

export async function searchWorkspaceFiles(
  rootPath: string,
  query: string,
  includeHidden = false,
  limit = 200
): Promise<WorkspaceSearchMatch[]> {
  if (isTauri) {
    return await invoke<WorkspaceSearchMatch[]>('search_workspace_files', {
      rootPath,
      query,
      includeHidden,
      limit,
    });
  }
  return [];
}

export async function previewWorkspaceFile(
  filePath: string,
  maxBytes?: number
): Promise<WorkspaceFilePreview> {
  if (isTauri) {
    return await invoke<WorkspaceFilePreview>('preview_workspace_file', {
      filePath,
      maxBytes,
    });
  }
  throw new Error('Previewing workspace file requires Tauri backend');
}

export async function revealInFileManager(path: string): Promise<void> {
  if (isTauri) {
    await invoke<void>('reveal_in_file_manager', { path });
  }
}

export async function openWithSystemApp(path: string): Promise<void> {
  if (isTauri) {
    await invoke<void>('open_with_system_app', { path });
  }
}

export async function watchWorkspaceDirectory(dirPath: string): Promise<void> {
  if (isTauri) {
    try {
      await invoke<void>('watch_workspace_directory', { dirPath });
    } catch (e) {
      console.warn('Failed to start workspace watcher:', e);
    }
  }
}

export async function unwatchWorkspaceDirectory(): Promise<void> {
  if (isTauri) {
    try {
      await invoke<void>('unwatch_workspace_directory');
    } catch {
      // Ignore cleanup errors
    }
  }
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

export async function syncNativeMenu(menuNodes: unknown[]): Promise<void> {
  if (isTauri) {
    try {
      await invoke('sync_native_menu', { menuNodes });
    } catch (e) {
      console.warn('Failed to sync native menu:', e);
    }
  }
}

export async function getSystemFonts(): Promise<string[]> {
  if (isTauri) {
    try {
      return await invoke<string[]>('get_system_fonts');
    } catch (e) {
      console.warn('Failed to get system fonts from native host:', e);
    }
  }
  return [];
}
