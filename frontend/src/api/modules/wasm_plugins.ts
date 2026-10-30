import { t } from '../../i18n';
import { invoke } from '@tauri-apps/api/core';
import { isTauri } from './common';

// ========================================================
// Wasm 沙箱插件微内核 API
// ========================================================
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
  request_file_dialog?: any;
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

export async function moleculeToSmiles(mol: any): Promise<string> {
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

export async function smilesToMolecule(smiles: string, _startPos?: [number, number]): Promise<any> {
  const res = await dispatchWasmPluginCommand('chemdraw.plugin.structure', {
    command_id: 'struct.name_to_struct',
    args: smiles,
  });
  if (res.success && res.modified_molecule_json) {
    return JSON.parse(res.modified_molecule_json);
  }
  throw new Error(res.toast_message || t('msg.failed_parse_smiles_short', 'Failed to parse SMILES'));
}
