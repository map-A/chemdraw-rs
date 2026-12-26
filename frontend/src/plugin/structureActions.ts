import { t } from '../i18n';
import {
  docApplyStructureAction,
  docDiagnoseStructure,
  docStructureToName,
  markushEnumerateLibrary,
  type RGroupInputDto,
  type RLogicRuleDto,
} from '@/api/modules/domainCalculations';
import {
  docExtractSelectedFragment,
  nicknameSave,
} from '@/api/modules/documentSession';
import { focusInspectorSection } from '@/components/inspector/inspectorEvents';
import { documentStore } from '@/store/documentStore';
import { toolboxStore } from '@/store/toolboxStore';
import { notificationService } from '@/services/notificationService';

async function runBackendStructureAction(
  action: string,
  extra?: string,
  onDoneToast?: (changedCount: number) => void
): Promise<number> {
  const doc = documentStore.ensureDoc();
  const atomIds = Array.from(doc.selectedAtomIds);
  const bondIds = Array.from(doc.selectedBondIds);
  try {
    const res = await docApplyStructureAction(doc.id, action, atomIds, bondIds, extra ?? null);
    if (res?.document_state) {
      await documentStore.syncBackendState(doc.id, res.document_state);
      onDoneToast?.(res.changed_count);
      return res.changed_count;
    }
  } catch (err) {
    notificationService.warn(String(err), { source: 'Structure' });
  }
  return 0;
}

export function toggleAromaticDisplay(): void {
  const hasAromatic = documentStore.molecule.bonds.some((b) => b.bond_type === 'Aromatic');
  void runBackendStructureAction('toggle_aromatic', undefined, () => {
    notificationService.info(
      hasAromatic
        ? t('msg.switched_kekule', 'Switched to Kekule double bonds')
        : t('msg.switched_aromatic', 'Switched to aromatic ring representation'),
      { source: 'Structure' }
    );
  });
}

export function toggleHydrogenDisplay(): void {
  void runBackendStructureAction('toggle_explicit_hydrogens', undefined, () => {
    notificationService.info(t('msg.toggled_hydrogens', 'Explicit hydrogen display toggled'), {
      source: 'Structure',
    });
  });
}

export function expandSelectedLabels(): void {
  void runBackendStructureAction('expand_labels', undefined, (count) => {
    notificationService.success(
      t('msg.expanded_labels', 'Expanded {count} functional group label(s)', { count: count || 1 }),
      { source: 'Structure' }
    );
  });
}

export function contractSelectedLabels(customLabel?: string): void {
  const cleanLabel = customLabel?.trim() || undefined;
  void runBackendStructureAction('contract_labels', cleanLabel, (count) => {
    notificationService.info(
      t('msg.contracted_labels', 'Contracted {count} group(s) to label', { count: count || 1 }),
      { source: 'Structure' }
    );
  });
}

export function mapReactionAtoms(): void {
  void runBackendStructureAction('map_reaction', undefined, (count) => {
    notificationService.success(
      t('msg.aam_applied', 'Atom-to-atom mapping applied (1~{count})', { count }),
      { source: 'Structure' }
    );
  });
}

export function clearReactionMap(): void {
  void runBackendStructureAction('clear_reaction_map', undefined, () => {
    notificationService.info(t('msg.aam_cleared', 'Cleared reaction atom-to-atom mapping'), {
      source: 'Structure',
    });
  });
}

export function colorByElement(): void {
  void runBackendStructureAction('color_by_element', undefined, () => {
    notificationService.success(t('msg.colored_cpk', 'Structure colored by CPK elements'), {
      source: 'Structure',
    });
  });
}

export function autoFormatFormula(): void {
  const doc = documentStore.ensureDoc();
  const firstTextId = Array.from(doc.selectedTextIds)[0] ?? null;
  const firstAtomId = Array.from(doc.selectedAtomIds)[0] ?? null;
  void documentStore
    .applyChemTool({
      action: 'TextOperation',
      payload: {
        op: {
          type: 'FormatFormula',
          payload: { text_id: firstTextId, atom_id: firstAtomId },
        },
      },
    })
    .then(() => {
      notificationService.success(
        t('msg.subscripts_formatted', 'Chemical formula subscripts auto-formatted'),
        { source: 'Structure' }
      );
    });
}

export function autonumberReaction(): void {
  void runBackendStructureAction('autonumber_reaction', undefined, (count) => {
    notificationService.success(
      t('msg.reaction_numbered', 'Reaction components numbered (1..{count})', {
        count: count || 1,
      }),
      { source: 'Structure' }
    );
  });
}

export function clearReactionNumbers(): void {
  void runBackendStructureAction('clear_reaction_numbers', undefined, () => {
    notificationService.info(
      t('msg.reaction_number_cleared', 'Cleared reaction component numbers'),
      { source: 'Structure' }
    );
  });
}

export function generateConformer3D(): void {
  void runBackendStructureAction('conformer_3d', undefined, (count) => {
    notificationService.success(
      t('msg.generated_3d', 'Generated 3D coordinates for {count} atom(s)', {
        count: count || 1,
      }),
      { source: 'Structure' }
    );
  });
}

export async function checkValenceAndStructure(): Promise<void> {
  const doc = documentStore.ensureDoc();
  focusInspectorSection('diagnostics');
  const atomIds = Array.from(doc.selectedAtomIds);
  const report = await docDiagnoseStructure(doc.id, atomIds.length > 0 ? atomIds : undefined);
  if (!report || report.atom_count === 0) {
    notificationService.info(
      t('msg.no_structure_check', 'Draw or select a chemical structure to validate'),
      { source: 'Structure' }
    );
    return;
  }
  if (report.diagnostics.length === 0) {
    notificationService.success(
      t('msg.structure_valid', 'Structure valid ({formula}, MW {mw})', {
        formula: report.subscript_formula,
        mw: report.molecular_weight.toFixed(2),
      }),
      { source: 'Structure' }
    );
  } else {
    const first = report.diagnostics[0];
    if (first.atom_id != null || first.bond_id != null) {
      documentStore.setSelection(
        first.atom_id != null ? [first.atom_id] : [],
        first.bond_id != null ? [first.bond_id] : [],
        [],
        [],
        [],
        []
      );
    }
    notificationService.warn(first.message, { source: 'Structure' });
  }
}

export async function convertStructureToName(): Promise<void> {
  const doc = documentStore.ensureDoc();
  const atomIds = Array.from(doc.selectedAtomIds);
  try {
    const res = await docStructureToName(doc.id, atomIds.length > 0 ? atomIds : undefined);
    await runBackendStructureAction('structure_to_name_caption');
    if (res) {
      try {
        await navigator.clipboard?.writeText(res.preferred_name);
      } catch {
        // ignore clipboard permission errors
      }
      notificationService.success(`${res.preferred_name} (${res.formula})`, {
        source: 'Structure',
      });
    }
  } catch (err) {
    notificationService.warn(String(err), { source: 'Structure' });
  }
}

export async function addSelectionToDictionary(): Promise<void> {
  const doc = documentStore.ensureDoc();
  const atomIds = Array.from(doc.selectedAtomIds);
  if (atomIds.length === 0) {
    toolboxStore.setToolbarVisible('nicknames_dictionary', true);
    return;
  }
  const frag = await docExtractSelectedFragment(doc.id, atomIds);
  if (frag?.smiles) {
    const now = Date.now();
    const name = `Custom_${frag.molecule.atoms.length}A_${now.toString().slice(-4)}`;
    await nicknameSave({
      id: `user_${now}`,
      name,
      category: 'User Dictionary',
      formula: null,
      smiles: frag.smiles,
      cdxml: null,
      attachment_atom_id: frag.suggested_attachment_atom_id ?? atomIds[0],
      is_builtin: false,
      updated_at: now,
    });
    notificationService.success(
      t('msg.added_to_dictionary', 'Saved {name} ({smiles}) to dictionary', {
        name,
        smiles: frag.smiles,
      }),
      { source: 'Structure' }
    );
  }
}

export async function cleanUpReaction(): Promise<void> {
  await runBackendStructureAction('cleanup_reaction', undefined, () => {
    notificationService.success(
      t('msg.reaction_aligned', 'Aligned reaction components to horizontal baseline'),
      { source: 'Structure' }
    );
  });
}

export async function cleanUpBiopolymer(): Promise<void> {
  await runBackendStructureAction('clean_biopolymer', undefined, () => {
    notificationService.success(
      t('msg.biopolymer_cleaned', 'Cleaned up biopolymer chain conformation'),
      { source: 'Structure' }
    );
  });
}

export async function cleanUpStructure(): Promise<void> {
  await documentStore.cleanUpStructure();
}

export function applyEnhancedStereo(
  type: 'Absolute' | 'OR' | 'AND' | 'Clear',
  groupNumber = 1
): void {
  const doc = documentStore.ensureDoc();
  if (doc.selectedAtomIds.size === 0) {
    notificationService.warn(
      t('msg.select_stereo_atoms', 'Please select atoms to label stereochemistry'),
      { source: 'Structure' }
    );
    return;
  }

  void runBackendStructureAction('set_enhanced_stereo', `${type}:${groupNumber}`, () => {
    const label =
      type === 'Clear'
        ? t('msg.stereo_cleared', 'Cleared enhanced stereochemistry')
        : type === 'Absolute'
          ? t('msg.stereo_absolute', 'Marked as Absolute configuration (abs)')
          : type === 'OR'
            ? t('msg.stereo_or', 'Created relative stereo group (or1)')
            : t('msg.stereo_and', 'Created rac/and stereo group (&1)');
    notificationService.success(label, { source: 'Structure' });
  });
}

export function add3DPropertyAnnotation(propType: string): void {
  const name = t(`struct.3d_constraint.${propType}`, propType);
  void runBackendStructureAction('stamp_3d_property', propType, () => {
    notificationService.success(
      t('msg.added_3d_constraint', 'Added 3D {name} constraint to {count} atoms', {
        name,
        count: documentStore.selectedAtomIds.size || 1,
      }),
      { source: 'Structure' }
    );
  });
}

export function augmentedCleanUpReaction(): void {
  void runBackendStructureAction('augmented_cleanup_reaction', undefined, () => {
    notificationService.info(
      t(
        'msg.reaction_arrow_aligned',
        'Reaction cleaned up: condition text aligned with reaction arrow'
      ),
      { source: 'Structure' }
    );
  });
}

export function toggleStructurePerspective(): void {
  void runBackendStructureAction('toggle_perspective', undefined, () => {
    notificationService.info(
      t('msg.toggled_3d_perspective', 'Toggled 3D depth perspective projection'),
      { source: 'Structure' }
    );
  });
}

export function addMultiCenterAttachment(metalSymbol = 'Fe'): void {
  void runBackendStructureAction('add_multicenter', metalSymbol, () => {
    notificationService.success(
      t('msg.added_multicenter', 'Added multi-center coordination centroid node to ring'),
      { source: 'Structure' }
    );
  });
}

export function addVariableAttachment(label = 'R'): void {
  void runBackendStructureAction('add_variable', label, () => {
    notificationService.success(
      t('msg.added_variable', 'Added variable attachment node'),
      { source: 'Structure' }
    );
  });
}

export function expandGenericStructure(payloadJson?: string): void {
  void runBackendStructureAction('expand_generic_canvas', payloadJson, (count) => {
    notificationService.success(
      t('msg.expanded_markush_count', 'Expanded {count} Markush structures onto canvas', {
        count: count || 1,
      }),
      { source: 'Structure' }
    );
  });
}

export async function expandGenericToSd(
  scaffoldSmiles = 'c1c([R1])ccc([R2])c1',
  rGroups: RGroupInputDto[] = [
    { label: 'R1', substituents: ['H', 'C', 'Cl', 'F'] },
    { label: 'R2', substituents: ['H', 'OC', 'C#N'] },
  ],
  rLogicRules?: RLogicRuleDto[]
): Promise<void> {
  const doc = documentStore.ensureDoc();
  const lib = await markushEnumerateLibrary(scaffoldSmiles, rGroups, doc.id, rLogicRules ?? null);
  if (lib?.sdf_content && typeof document !== 'undefined') {
    const blob = new Blob([lib.sdf_content], { type: 'chemical/x-mdl-sdfile' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `markush_library_${lib.items.length}.sdf`;
    a.click();
    URL.revokeObjectURL(url);
    notificationService.success(
      t('msg.markush_sdf_exported', 'Exported {count} Markush structures to SDF', {
        count: lib.items.length,
      }),
      { source: 'Structure' }
    );
  }
}

export function makeSpectrumAssignment(nucleus: '1H' | '13C' = '1H'): void {
  void runBackendStructureAction('assign_spectrum_peaks', nucleus, (count) => {
    notificationService.success(
      t('msg.assigned_spectrum_peaks_count', 'Assigned {nucleus} NMR shifts to {count} atom(s)', {
        nucleus,
        count: count || 1,
      }),
      { source: 'Spectroscopy' }
    );
  });
}

export function clearSpectrumAssignment(): void {
  void runBackendStructureAction('clear_spectrum_peaks', undefined, () => {
    notificationService.info(
      t('msg.cleared_spectrum_peaks', 'Cleared spectrum peak assignments'),
      { source: 'Spectroscopy' }
    );
  });
}
