/**
 * ChemDraw-RS Document Serialization & Export Helpers
 * Aligned with GPUI document serialization (chem-bridge/chemdraw-gpui/src/document).
 */

import type { Molecule } from '../types/chem';
import { saveChemicalFile, readChemicalFile } from '../api';

export async function exportToCdxmlFile(filePath: string, molecule: Molecule): Promise<number> {
  return await saveChemicalFile(filePath, molecule, 'cdxml');
}

export async function importFromCdxmlFile(filePath: string): Promise<Molecule> {
  const file = await readChemicalFile(filePath);
  return file.molecule;
}

export function serializeMoleculeJson(molecule: Molecule): string {
  return JSON.stringify(molecule, null, 2);
}

export function deserializeMoleculeJson(rawJson: string): Molecule {
  return JSON.parse(rawJson) as Molecule;
}
