import { t, useTranslation, i18nManager } from '../i18n';
import type { Molecule } from '../types/chem';
import { invoke } from '@tauri-apps/api/core';
import { isTauri } from '../api/modules/common';
import { documentStore } from '../store/documentStore';
import { notificationService } from '../services/notificationService';

declare global {
  interface Window {
    __CHEMDRAW_SDK__?: ChemdrawPluginSdk;
    __CHEMDRAW_STAMP_SMILES__?: typeof stampSmiles;
  }
}

/**
 * ChemDraw-RS Host Plugin SDK
 * Standard declarative API provided by the workbench host for vertical feature plugins.
 */
export async function smilesToMolecule(smiles: string, startPos?: [number, number]): Promise<Molecule> {
  const trimmed = smiles?.trim() || '';
  if (!trimmed || !isTauri) {
    return { atoms: [], bonds: [] };
  }
  return await invoke<Molecule>('smiles_to_molecule', {
    smiles: trimmed,
    startPos: startPos ?? null,
  });
}

/**
 * Converts a SMILES string to a Molecule and stamps it onto the document canvas via Rust backend.
 */
export async function stampSmiles(
  smiles: string,
  center?: [number, number],
  _label?: string
): Promise<void> {
  if (!smiles) return;
  try {
    await documentStore.pasteSmiles(smiles, center);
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
  t: typeof t;
  useTranslation: typeof useTranslation;
  i18nManager: typeof i18nManager;
}

export const chemdrawSdk: ChemdrawPluginSdk = {
  stampSmiles,
  smilesToMolecule,
  pasteSmiles,
  importSmiles,
  notification: notificationService,
  t,
  useTranslation,
  i18nManager,
};

if (typeof window !== 'undefined') {
  window.__CHEMDRAW_SDK__ = chemdrawSdk;
  window.__CHEMDRAW_STAMP_SMILES__ = stampSmiles;
}
