import type { Molecule } from '@/types/chem';
import { smilesToMolecule } from '@plugins/structure/ui/smilesOperations';
import { documentStore } from '@/store/documentStore';

export const DEFAULT_BENZENE: Molecule = {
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

export async function getPresetMolecule(name: string): Promise<Molecule> {
  const PRESETS: Record<string, Molecule> = {
    benzene: DEFAULT_BENZENE,
    ethanol: {
      atoms: [
        { id: 1, element: 'C', pos: [270, 300], charge: 0 },
        { id: 2, element: 'C', pos: [310, 275], charge: 0 },
        { id: 3, element: 'O', pos: [350, 300], charge: 0 },
      ],
      bonds: [
        { id: 1, source: 1, target: 2, bond_type: 'Single' },
        { id: 2, source: 2, target: 3, bond_type: 'Single' },
      ],
    },
  };

  const direct = PRESETS[name.toLowerCase()];
  if (direct) return direct;

  return await smilesToMolecule(name === 'aspirin' ? 'CC(=O)Oc1ccccc1C(=O)O' : 'c1ccccc1');
}

export function getBenchmarkMolecule(_name: string): Molecule {
  const mol: Molecule = { atoms: [], bonds: [] };
  let id = 1;
  for (let r = 0; r < 20; r++) {
    for (let c = 0; c < 20; c++) {
      const x = 100 + c * 50;
      const y = 100 + r * 50;
      mol.atoms.push({ id, element: 'C', pos: [x, y], charge: 0 });
      if (c > 0) mol.bonds.push({ id: mol.bonds.length + 1, source: id - 1, target: id, bond_type: 'Single' });
      id++;
    }
  }
  return mol;
}

export function getTemplateMolecule(type: string): Molecule {
  switch (type) {
    case 'acs':
    case 'nature':
    case 'rsc':
      return JSON.parse(JSON.stringify(DEFAULT_BENZENE));
    case 'reaction':
      return {
        atoms: [
          { id: 1, element: 'C', pos: [180, 260], charge: 0 },
          { id: 2, element: 'O', pos: [220, 260], charge: 0 },
          { id: 3, element: 'C', pos: [380, 260], charge: 0 },
          { id: 4, element: 'O', pos: [420, 260], charge: 0 },
        ],
        bonds: [
          { id: 1, source: 1, target: 2, bond_type: 'Single' },
          { id: 2, source: 3, target: 4, bond_type: 'Double' },
        ],
        arrows: [
          { id: 1, arrow_type: 'reaction', start_pos: [260, 260], end_pos: [340, 260] },
        ],
      };
    default:
      return { atoms: [], bonds: [] };
  }
}

export async function loadPreset(name: string): Promise<void> {
  try {
    const mol = await getPresetMolecule(name);
    const current = documentStore.activeDoc;
    if (current && !current.filePath && current.molecule.atoms.length === 0 && documentStore.documents.size === 1) {
      current.fileName = `${name}.cdxml`;
      documentStore.setMolecule(mol, true);
      window.dispatchEvent(new CustomEvent('chemdraw-update-tab-title', {
        detail: { id: current.id, title: current.fileName }
      }));
    } else {
      const newId = `canvas_${Date.now()}`;
      const newDoc = documentStore.createDefaultDoc(newId, `${name}.cdxml`);
      newDoc.molecule = mol;
      newDoc.history = [mol];
      documentStore.documents.set(newId, newDoc);
      documentStore.activeDocId = newId;
      documentStore.notify();
      window.dispatchEvent(new CustomEvent('chemdraw-open-tab', {
        detail: { id: newId, title: newDoc.fileName }
      }));
    }
  } catch (e) {
    console.error('Failed to load preset:', e);
  }
}

export function loadBenchmark(name: string): void {
  const mol = getBenchmarkMolecule(name);
  documentStore.openMoleculeAsDocument(`${name}_benchmark.cdxml`, mol);
}

export function loadTemplate(type: string): void {
  const mol = getTemplateMolecule(type);
  documentStore.openMoleculeAsDocument(`template_${type}.cdxml`, mol);
}
