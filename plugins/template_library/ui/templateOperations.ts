import type { Molecule } from '@/types/chem';
import { smilesToMolecule } from '@/plugin/pluginSdk';
import { documentStore } from '@/store/documentStore';

const PRESET_SMILES: Record<string, string> = {
  benzene: 'c1ccccc1',
  ethanol: 'CCO',
  aspirin: 'CC(=O)Oc1ccccc1C(=O)O',
  caffeine: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C',
};

export async function getPresetMolecule(name: string): Promise<Molecule> {
  const smiles = PRESET_SMILES[name.toLowerCase()] || 'c1ccccc1';
  return await smilesToMolecule(smiles, [300, 250]);
}

export async function loadPreset(name: string): Promise<void> {
  try {
    const smiles = PRESET_SMILES[name.toLowerCase()] || 'c1ccccc1';
    const current = documentStore.activeDoc;
    if (
      current &&
      !current.filePath &&
      current.molecule.atoms.length === 0 &&
      documentStore.documents.size === 1
    ) {
      current.fileName = `${name}.xcdx`;
      await documentStore.pasteSmiles(smiles, [300, 250], current.id);
      window.dispatchEvent(
        new CustomEvent('chemdraw-update-tab-title', {
          detail: { id: current.id, title: current.fileName },
        })
      );
    } else {
      const mol = await getPresetMolecule(name);
      documentStore.openMoleculeAsDocument(`${name}.xcdx`, mol);
    }
  } catch (e) {
    console.error('Failed to load preset:', e);
  }
}

export async function loadBenchmark(name: string): Promise<void> {
  const mol = await smilesToMolecule(
    'CC(=O)Oc1ccccc1C(=O)O.CN1C=NC2=C1C(=O)N(C(=O)N2C)C',
    [320, 260]
  );
  documentStore.openMoleculeAsDocument(`${name}_benchmark.xcdx`, mol);
}

export async function loadTemplate(type: string): Promise<void> {
  const smiles = type === 'reaction' ? 'CCO.CC=O' : 'c1ccccc1';
  const mol = await smilesToMolecule(smiles, [300, 250]);
  documentStore.openMoleculeAsDocument(`template_${type}.xcdx`, mol);
}
