import { t } from '../i18n';
import type { Molecule } from '../types/chem';
import { dispatchWasmPluginCommand } from '../api/modules/wasm_plugins';
import { documentStore } from '../store/documentStore';
import { notificationService } from '../services/notificationService';

/**
 * ChemDraw-RS Host Plugin SDK
 * Standard declarative API provided by the workbench host for vertical feature plugins.
 */

/**
 * Dispatches SMILES parsing request to the Wasm structure plugin sandbox.
 */
export async function smilesToMolecule(smiles: string, _startPos?: [number, number]): Promise<Molecule> {
  const res = await dispatchWasmPluginCommand('chemdraw.plugin.structure', {
    command_id: 'struct.name_to_struct',
    args: smiles,
  });
  if (res.success && res.modified_molecule_json) {
    return JSON.parse(res.modified_molecule_json);
  }
  throw new Error(res.toast_message || 'Failed to parse SMILES');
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
    const incoming = await smilesToMolecule(smiles, center);
    if (!incoming || incoming.atoms.length === 0) return;
    documentStore.stampMolecule(incoming, center, label);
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
