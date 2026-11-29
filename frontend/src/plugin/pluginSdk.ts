import { t } from '../i18n';
import type { Molecule } from '../types/chem';
import { invoke } from '@tauri-apps/api/core';
import { isTauri } from '../api/modules/common';
import { dispatchWasmPluginCommand } from '../api/modules/wasm_plugins';
import { documentStore } from '../store/documentStore';
import { notificationService } from '../services/notificationService';

/**
 * ChemDraw-RS Host Plugin SDK
 * Standard declarative API provided by the workbench host for vertical feature plugins.
 */

/**
 * Dispatches SMILES parsing request to native Tauri backend (chemdraw_bridge)
 * or fallback Wasm structure plugin sandbox.
 */
export async function smilesToMolecule(smiles: string, startPos?: [number, number]): Promise<Molecule> {
  const trimmed = smiles?.trim() || '';
  if (!trimmed) {
    return { atoms: [], bonds: [] };
  }

  if (isTauri) {
    try {
      return await invoke<Molecule>('smiles_to_molecule', {
        smiles: trimmed,
        startPos: startPos ?? null,
      });
    } catch (err: unknown) {
      console.warn('Native smiles_to_molecule error, trying wasm fallback:', err);
    }
  }

  try {
    const res = await dispatchWasmPluginCommand('chemdraw.plugin.structure', {
      command_id: 'struct.name_to_struct',
      args: trimmed,
    });
    if (res.success && res.modified_molecule_json) {
      return JSON.parse(res.modified_molecule_json);
    }
  } catch {
    // ignore wasm fallback failure
  }

  // Pure TS fallback for standard benzene ring if backend offline
  if (trimmed === 'c1ccccc1' || trimmed.toLowerCase() === 'benzene') {
    const cx = startPos ? startPos[0] : 400;
    const cy = startPos ? startPos[1] : 300;
    const r = 42;
    const atoms = [0, 1, 2, 3, 4, 5].map((i) => {
      const angle = (i * Math.PI) / 3 - Math.PI / 6;
      return {
        id: i + 1,
        element: 'C' as const,
        pos: [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as [number, number],
        charge: 0,
      };
    });
    const bonds = [0, 1, 2, 3, 4, 5].map((i) => ({
      id: i + 1,
      source: i + 1,
      target: ((i + 1) % 6) + 1,
      bond_type: 'Aromatic' as const,
    }));
    return { atoms, bonds };
  }

  throw new Error(t('msg.failed_parse_smiles_short', 'Failed to parse SMILES'));
}

/**
 * Converts a SMILES string to a Molecule and stamps it onto the document canvas.
 */
export async function stampSmiles(
  smiles: string,
  center?: [number, number],
  label?: string
): Promise<void> {
  if (!smiles) return;
  try {
    const ok = await documentStore.pasteSmiles(smiles, center);
    if (!ok) {
      const incoming = await smilesToMolecule(smiles, center);
      if (incoming && incoming.atoms.length > 0) {
        documentStore.stampMolecule(incoming, center, label);
      }
    }
  } catch (e) {
    console.error('stampSmiles failed:', e);
    notificationService.error(
      t('msg.failed_parse_smiles', 'Failed to parse SMILES: {smiles}', { smiles }),
      { source: 'SMILES' }
    );
  }
}

export async function pasteSmiles(smilesInput?: string): Promise<void> {
  let smiles = smilesInput;
  if (!smiles && navigator?.clipboard?.readText) {
    try {
      smiles = await navigator.clipboard.readText();
    } catch {}
  }
  if (smiles && smiles.trim()) {
    await stampSmiles(smiles.trim());
  }
}

export async function importSmiles(smilesInput?: string): Promise<void> {
  await pasteSmiles(smilesInput);
}

export interface ChemdrawPluginSdk {
  stampSmiles: typeof stampSmiles;
  smilesToMolecule: typeof smilesToMolecule;
  pasteSmiles: typeof pasteSmiles;
  importSmiles: typeof importSmiles;
  notification: typeof notificationService;
}

export const chemdrawSdk: ChemdrawPluginSdk = {
  stampSmiles,
  smilesToMolecule,
  pasteSmiles,
  importSmiles,
  notification: notificationService,
};

if (typeof window !== 'undefined') {
  (window as any).__CHEMDRAW_SDK__ = chemdrawSdk;
  (window as any).__CHEMDRAW_STAMP_SMILES__ = stampSmiles;
}
