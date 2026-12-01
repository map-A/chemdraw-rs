import { t } from '../../i18n';
import { invoke } from '@tauri-apps/api/core';
import { isTauri } from './common';
import type { Molecule } from '../../types/chem';

export interface WasmFileDialogFilter {
  name: string;
  extensions: string[];
}

export interface WasmFileDialogRequest {
  dialog_type: 'Open' | 'Save';
  filters?: WasmFileDialogFilter[];
}
export interface WasmPluginManifest {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
}

export interface WasmMenuContribution {
  menu_path: string[];
  command_id: string;
  label: string;
  shortcut?: string;
  order: number;
  is_separator: boolean;
}

export interface WasmCommandContext {
  command_id: string;
  active_molecule_json?: string;
  selected_atom_ids?: number[];
  selected_bond_ids?: number[];
  file_path?: string;
  file_content?: string;
  args?: string;
}

export interface WasmCommandResult {
  success: boolean;
  toast_message?: string;
  modified_molecule_json?: string;
  clipboard_text?: string;
  request_file_dialog?: WasmFileDialogRequest;
  modal_window?: {
    title: string;
    content: string;
  };
  host_action?: string;
}

export async function listWasmPlugins(): Promise<WasmPluginManifest[]> {
  if (isTauri) {
    try {
      return await invoke<WasmPluginManifest[]>('list_wasm_plugins');
    } catch (e) {
      console.warn('Failed to list wasm plugins:', e);
    }
  }
  return [];
}

export async function getWasmPluginMenus(): Promise<WasmMenuContribution[]> {
  if (isTauri) {
    try {
      return await invoke<WasmMenuContribution[]>('get_wasm_plugin_menus');
    } catch (e) {
      console.warn('Failed to get wasm plugin menus:', e);
    }
  }
  return [];
}

export async function dispatchWasmPluginCommand(
  pluginId: string,
  context: WasmCommandContext
): Promise<WasmCommandResult> {
  if (isTauri) {
    return await invoke<WasmCommandResult>('dispatch_wasm_plugin_command', {
      pluginId,
      context,
    });
  }
  throw new Error('Wasm sandbox dispatch requires desktop runtime');
}

export async function reloadWasmPlugins(): Promise<number> {
  if (isTauri) {
    return await invoke<number>('reload_wasm_plugins');
  }
  return 0;
}

// ========================================================
// Wasm-Powered Chemical Conversions
// ========================================================

export async function moleculeToSmiles(mol: Molecule): Promise<string> {
  if (isTauri) {
    try {
      return await invoke<string>('molecule_to_smiles', { mol });
    } catch {
      // fallback to wasm
    }
  }
  try {
    const res = await dispatchWasmPluginCommand('chemdraw.plugin.structure', {
      command_id: 'struct.struct_to_name',
      active_molecule_json: JSON.stringify(mol),
    });
    return res.clipboard_text || '';
  } catch (err) {
    console.warn('Wasm moleculeToSmiles failed:', err);
    return '';
  }
}

export async function smilesToMolecule(smiles: string, startPos?: [number, number]): Promise<Molecule> {
  const trimmed = smiles?.trim() || '';
  if (!trimmed) return { atoms: [], bonds: [] };

  if (isTauri) {
    try {
      return await invoke<Molecule>('smiles_to_molecule', {
        smiles: trimmed,
        startPos: startPos ?? null,
      });
    } catch {
      // fallback to wasm
    }
  }

  try {
    const res = await dispatchWasmPluginCommand('chemdraw.plugin.structure', {
      command_id: 'struct.name_to_struct',
      args: trimmed,
    });
    if (res.success && res.modified_molecule_json) {
      return JSON.parse(res.modified_molecule_json) as Molecule;
    }
  } catch {
    // ignore
  }

  throw new Error(t('msg.failed_parse_smiles_short', 'Failed to parse SMILES'));
}
