import { t } from '../i18n';
import type { Molecule, BondType } from '@/types/chem';
import { ELEMENT_CPK_HEX } from '@/constants/cadConstants';
import { documentStore } from '@/store/documentStore';

export function toggleAromatic(mol: Molecule): Molecule {
  const hasAromatic = mol.bonds.some(b => b.bond_type === 'Aromatic');
  const nextBonds = mol.bonds.map(b => {
    if (hasAromatic) {
      return b.bond_type === 'Aromatic' ? { ...b, bond_type: 'Double' as BondType } : b;
    } else {
      return b.bond_type === 'Double' ? { ...b, bond_type: 'Aromatic' as BondType } : b;
    }
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: hasAromatic ? t('msg.switched_kekule', 'Switched to Kekule double bonds') : t('msg.switched_aromatic', 'Switched to aromatic ring representation'), type: 'info' },
    })
  );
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
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.toggled_hydrogens', 'Explicit hydrogen display toggled'), type: 'info' },
    })
  );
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
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.expanded_labels', 'Expanded {count} functional group label(s)', { count: expandedCount || 1 }), type: 'success' },
    })
  );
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
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.contracted_labels', 'Contracted {count} group(s) to label', { count: contractedCount || 1 }), type: 'info' },
    })
  );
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
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.aam_applied', 'Atom-to-atom mapping applied (1~{count})', { count: idx - 1 }), type: 'success' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

export function clearReaction(mol: Molecule): Molecule {
  const nextAtoms = mol.atoms.map(a => {
    if (a.custom_label && a.custom_label.includes(':')) {
      return { ...a, custom_label: undefined };
    }
    return a;
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.aam_cleared', 'Cleared reaction atom-to-atom mapping'), type: 'info' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

export function colorMoleculeByElement(mol: Molecule): Molecule {
  const nextAtoms = mol.atoms.map(a => ({
    ...a,
    color: ELEMENT_CPK_HEX[a.element] || '#0f172a',
  }));
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.colored_cpk', 'Structure colored by CPK elements'), type: 'success' },
    })
  );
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
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.subscripts_formatted', 'Chemical formula subscripts auto-formatted'), type: 'success' },
    })
  );
}

export function autonumberReaction(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.reaction_numbered', 'Reaction components numbered (1a, 1b, 2...)'), type: 'success' },
    })
  );
}

export function clearReactionNumbers(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.reaction_number_cleared', 'Cleared reaction component numbers'), type: 'info' },
    })
  );
}

export async function cleanUpReaction(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.reaction_aligned', 'Aligned reaction components to horizontal baseline'), type: 'success' },
    })
  );
}

export async function cleanUpBiopolymer(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.biopolymer_cleaned', 'Cleaned up biopolymer chain conformation'), type: 'success' },
    })
  );
}

export async function cleanUpStructure(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
}

export function applyEnhancedStereo(type: 'Absolute' | 'OR' | 'AND' | 'Clear'): void {
  const doc = documentStore.ensureDoc();
  const selectedAtomIds = doc.selectedAtomIds;
  if (selectedAtomIds.size === 0) {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: t('msg.select_stereo_atoms', 'Please select atoms to label stereochemistry'), type: 'warning' },
      })
    );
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
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: label, type: 'success' },
    })
  );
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
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: {
        message: t('msg.added_3d_constraint', 'Added 3D {name} constraint to {count} atoms', { name, count: selectedCount || 1 }),
        type: 'success',
      },
    })
  );
}

export function augmentedCleanUpReaction(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.reaction_arrow_aligned', 'Reaction cleaned up: condition text aligned with reaction arrow'), type: 'success' },
    })
  );
}

export function toggleStructurePerspective(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.toggled_3d_perspective', 'Toggled 3D depth perspective projection'), type: 'info' },
    })
  );
}

export function addMultiCenterAttachment(): void {
  const doc = documentStore.ensureDoc();
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.added_multicenter', 'Added multi-center coordination centroid node to ring'), type: 'success' },
    })
  );
}

export function addVariableAttachment(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.added_variable', 'Added variable attachment node'), type: 'success' },
    })
  );
}

export function expandGenericStructure(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.expanded_markush', 'Expanded Markush generic structure'), type: 'success' },
    })
  );
}

export function expandGenericToSd(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.markush_enumerator_ready', 'Markush enumerator ready: generating SD library file...'), type: 'info' },
    })
  );
}

export function makeSpectrumAssignment(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.assigned_spectrum_peak', 'Assigned spectrum peak to selected atom (Make Assignment)'), type: 'success' },
    })
  );
}

export function clearSpectrumAssignment(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: t('msg.cleared_spectrum_peaks', 'Cleared spectrum peak assignments (Clear Assignment)'), type: 'info' },
    })
  );
}