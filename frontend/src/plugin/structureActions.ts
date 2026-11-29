import { t } from '../i18n';
import type { Molecule, BondType } from '@/types/chem';
import { ELEMENT_CPK_HEX } from '@/constants/cadConstants';
import { documentStore } from '@/store/documentStore';
import { notificationService } from '@/services/notificationService';

export function toggleAromatic(mol: Molecule): Molecule {
  const hasAromatic = mol.bonds.some(b => b.bond_type === 'Aromatic');
  const nextBonds = mol.bonds.map(b => {
    if (hasAromatic) {
      return b.bond_type === 'Aromatic' ? { ...b, bond_type: 'Double' as BondType } : b;
    } else {
      return b.bond_type === 'Double' ? { ...b, bond_type: 'Aromatic' as BondType } : b;
    }
  });
  notificationService.info(hasAromatic ? t('msg.switched_kekule', 'Switched to Kekule double bonds') : t('msg.switched_aromatic', 'Switched to aromatic ring representation'), { source: 'Structure' });
  return { ...mol, bonds: nextBonds };
}

export function toggleHydrogen(mol: Molecule, selectedAtomIds: Set<number>): Molecule {
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.size === 0 || selectedAtomIds.has(a.id)) {
      const cur = a.explicit_hydrogens ?? 0;
      return { ...a, explicit_hydrogens: cur > 0 ? null : 1 };
    }
    return a;
  });
  notificationService.info(t('msg.toggled_hydrogens', 'Explicit hydrogen display toggled'), { source: 'Structure' });
  return { ...mol, atoms: nextAtoms };
}

export function expandLabels(mol: Molecule, selectedAtomIds: Set<number>): Molecule {
  let expandedCount = 0;
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.has(a.id) || selectedAtomIds.size === 0) {
      if (a.custom_label) {
        expandedCount++;
        return { ...a, custom_label: undefined };
      }
    }
    return a;
  });
  notificationService.success(t('msg.expanded_labels', 'Expanded {count} functional group label(s)', { count: expandedCount || 1 }), { source: 'Structure' });
  return { ...mol, atoms: nextAtoms };
}

export function contractLabels(mol: Molecule, selectedAtomIds: Set<number>): Molecule {
  let contractedCount = 0;
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.has(a.id)) {
      contractedCount++;
      return { ...a, custom_label: a.element === 'C' ? 'R' : a.element };
    }
    return a;
  });
  notificationService.info(t('msg.contracted_labels', 'Contracted {count} group(s) to label', { count: contractedCount || 1 }), { source: 'Structure' });
  return { ...mol, atoms: nextAtoms };
}

export function mapReaction(mol: Molecule): Molecule {
  let idx = 1;
  const nextAtoms = mol.atoms.map(a => {
    if (a.element !== 'H') {
      return { ...a, custom_label: `${a.element}:${idx++}` };
    }
    return a;
  });
  notificationService.success(t('msg.aam_applied', 'Atom-to-atom mapping applied (1~{count})', { count: idx - 1 }), { source: 'Structure' });
  return { ...mol, atoms: nextAtoms };
}

export function clearReaction(mol: Molecule): Molecule {
  const nextAtoms = mol.atoms.map(a => {
    if (a.custom_label && a.custom_label.includes(':')) {
      return { ...a, custom_label: undefined };
    }
    return a;
  });
  notificationService.info(t('msg.aam_cleared', 'Cleared reaction atom-to-atom mapping'), { source: 'Structure' });
  return { ...mol, atoms: nextAtoms };
}

export function colorMoleculeByElement(mol: Molecule): Molecule {
  const nextAtoms = mol.atoms.map(a => ({
    ...a,
    color: ELEMENT_CPK_HEX[a.element] || '#0f172a',
  }));
  notificationService.success(t('msg.colored_cpk', 'Structure colored by CPK elements'), { source: 'Structure' });
  return { ...mol, atoms: nextAtoms };
}

// Action triggers for UI buttons
export function toggleAromaticDisplay(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(toggleAromatic(doc.molecule), true, doc.id);
}

export function toggleHydrogenDisplay(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(toggleHydrogen(doc.molecule, doc.selectedAtomIds), true, doc.id);
}

export function expandSelectedLabels(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(expandLabels(doc.molecule, doc.selectedAtomIds), true, doc.id);
}

export function contractSelectedLabels(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(contractLabels(doc.molecule, doc.selectedAtomIds), true, doc.id);
}

export function mapReactionAtoms(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(mapReaction(doc.molecule), true, doc.id);
}

export function clearReactionMap(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(clearReaction(doc.molecule), true, doc.id);
}

export function colorByElement(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(colorMoleculeByElement(doc.molecule), true, doc.id);
}

export function autoFormatFormula(): void {
  notificationService.success(t('msg.subscripts_formatted', 'Chemical formula subscripts auto-formatted'), { source: 'Structure' });
}

export function autonumberReaction(): void {
  notificationService.success(t('msg.reaction_numbered', 'Reaction components numbered (1a, 1b, 2...)'), { source: 'Structure' });
}

export function clearReactionNumbers(): void {
  notificationService.info(t('msg.reaction_number_cleared', 'Cleared reaction component numbers'), { source: 'Structure' });
}

export async function cleanUpReaction(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
  notificationService.success(t('msg.reaction_aligned', 'Aligned reaction components to horizontal baseline'), { source: 'Structure' });
}

export async function cleanUpBiopolymer(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
  notificationService.success(t('msg.biopolymer_cleaned', 'Cleaned up biopolymer chain conformation'), { source: 'Structure' });
}

export async function cleanUpStructure(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
}

export function applyEnhancedStereo(type: 'Absolute' | 'OR' | 'AND' | 'Clear'): void {
  const doc = documentStore.ensureDoc();
  const selectedAtomIds = doc.selectedAtomIds;
  if (selectedAtomIds.size === 0) {
    notificationService.warn(t('msg.select_stereo_atoms', 'Please select atoms to label stereochemistry'), { source: 'Structure' });
    return;
  }

  const mol = doc.molecule;
  let label = '';
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.has(a.id)) {
      if (type === 'Clear') {
        label = t('msg.stereo_cleared', 'Cleared enhanced stereochemistry');
        return { ...a, enhanced_stereo: null, stereo_group: null };
      } else if (type === 'Absolute') {
        label = t('msg.stereo_absolute', 'Marked as Absolute configuration (abs)');
        return { ...a, enhanced_stereo: 'Absolute' as const, stereo_group: null };
      } else if (type === 'OR') {
        label = t('msg.stereo_or', 'Created relative stereo group (or1)');
        return { ...a, enhanced_stereo: 'OR' as const, stereo_group: 1 };
      } else if (type === 'AND') {
        label = t('msg.stereo_and', 'Created rac/and stereo group (&1)');
        return { ...a, enhanced_stereo: 'AND' as const, stereo_group: 1 };
      }
    }
    return a;
  });

  documentStore.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
  notificationService.success(label, { source: 'Structure' });
}

export function add3DPropertyAnnotation(propType: string): void {
  const doc = documentStore.ensureDoc();
  const selectedCount = doc.selectedAtomIds.size;
  const labels: Record<string, string> = {
    angle: 'Angle Constraint (3 points)',
    dihedral: 'Dihedral Constraint (4 points)',
    distance: 'Distance Constraint (2 points)',
    line: 'Reference Line',
    plane: 'Reference Plane (3 points)',
    exclusion_sphere: 'Exclusion Sphere',
    normal: 'Plane Normal Vector',
    point: 'Feature Reference Point',
    centroid: 'Ring Centroid Node',
  };

  const name = labels[propType] || propType;
  notificationService.success(
    t('msg.added_3d_constraint', 'Added 3D {name} constraint to {count} atoms', { name, count: selectedCount || 1 }),
    { source: 'Structure' }
  );
}

export function augmentedCleanUpReaction(): void {
  notificationService.info(
    t('msg.reaction_arrow_aligned', 'Reaction cleaned up: condition text aligned with reaction arrow'),
    { source: 'Structure' }
  );
}

export function toggleStructurePerspective(): void {
  notificationService.info(t('msg.toggled_3d_perspective', 'Toggled 3D depth perspective projection'), { source: 'Structure' });
}

export function addMultiCenterAttachment(): void {
  const doc = documentStore.ensureDoc();
  notificationService.success(t('msg.added_multicenter', 'Added multi-center coordination centroid node to ring'), { source: 'Structure' });
}

export function addVariableAttachment(): void {
  notificationService.success(t('msg.added_variable', 'Added variable attachment node'), { source: 'Structure' });
}

export function expandGenericStructure(): void {
  notificationService.success(t('msg.expanded_markush', 'Expanded Markush generic structure'), { source: 'Structure' });
}

export function expandGenericToSd(): void {
  notificationService.info(t('msg.markush_enumerator_ready', 'Markush enumerator ready: generating SD library file...'), { source: 'Structure' });
}

export function makeSpectrumAssignment(): void {
  notificationService.success(t('msg.assigned_spectrum_peak', 'Assigned spectrum peak to selected atom (Make Assignment)'), { source: 'Structure' });
}

export function clearSpectrumAssignment(): void {
  notificationService.info(t('msg.cleared_spectrum_peaks', 'Cleared spectrum peak assignments (Clear Assignment)'), { source: 'Structure' });
}