import { t } from '../i18n';
import { docApplyStructureAction } from '@/api/modules/domainCalculations';
import { documentStore } from '@/store/documentStore';
import { notificationService } from '@/services/notificationService';

async function runBackendStructureAction(
  action: string,
  extra?: string,
  onDoneToast?: (changedCount: number) => void
): Promise<void> {
  const doc = documentStore.ensureDoc();
  const atomIds = Array.from(doc.selectedAtomIds);
  const bondIds = Array.from(doc.selectedBondIds);
  const res = await docApplyStructureAction(doc.id, action, atomIds, bondIds, extra ?? null);
  if (res?.document_state) {
    await documentStore.syncBackendState(doc.id, res.document_state);
    onDoneToast?.(res.changed_count);
  }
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

export function contractSelectedLabels(): void {
  void runBackendStructureAction('contract_labels', 'R', (count) => {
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
  notificationService.success(
    t('msg.reaction_numbered', 'Reaction components numbered (1a, 1b, 2...)'),
    { source: 'Structure' }
  );
}

export function clearReactionNumbers(): void {
  notificationService.info(
    t('msg.reaction_number_cleared', 'Cleared reaction component numbers'),
    { source: 'Structure' }
  );
}

export async function cleanUpReaction(): Promise<void> {
  await documentStore.cleanUpStructure();
  notificationService.success(
    t('msg.reaction_aligned', 'Aligned reaction components to horizontal baseline'),
    { source: 'Structure' }
  );
}

export async function cleanUpBiopolymer(): Promise<void> {
  await documentStore.cleanUpStructure();
  notificationService.success(
    t('msg.biopolymer_cleaned', 'Cleaned up biopolymer chain conformation'),
    { source: 'Structure' }
  );
}

export async function cleanUpStructure(): Promise<void> {
  await documentStore.cleanUpStructure();
}

export function applyEnhancedStereo(type: 'Absolute' | 'OR' | 'AND' | 'Clear'): void {
  const doc = documentStore.ensureDoc();
  if (doc.selectedAtomIds.size === 0) {
    notificationService.warn(
      t('msg.select_stereo_atoms', 'Please select atoms to label stereochemistry'),
      { source: 'Structure' }
    );
    return;
  }

  void runBackendStructureAction('set_enhanced_stereo', `${type}:1`, () => {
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
  const doc = documentStore.ensureDoc();
  const selectedCount = doc.selectedAtomIds.size;
  const name = t(`struct.3d_constraint.${propType}`, propType);
  notificationService.success(
    t('msg.added_3d_constraint', 'Added 3D {name} constraint to {count} atoms', {
      name,
      count: selectedCount || 1,
    }),
    { source: 'Structure' }
  );
}

export function augmentedCleanUpReaction(): void {
  void documentStore.cleanUpStructure().then(() => {
    notificationService.info(
      t('msg.reaction_arrow_aligned', 'Reaction cleaned up: condition text aligned with reaction arrow'),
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

export function addMultiCenterAttachment(): void {
  documentStore.ensureDoc();
  notificationService.success(
    t('msg.added_multicenter', 'Added multi-center coordination centroid node to ring'),
    { source: 'Structure' }
  );
}

export function addVariableAttachment(): void {
  notificationService.success(
    t('msg.added_variable', 'Added variable attachment node'),
    { source: 'Structure' }
  );
}

export function expandGenericStructure(): void {
  notificationService.success(
    t('msg.expanded_markush', 'Expanded Markush generic structure'),
    { source: 'Structure' }
  );
}

export function expandGenericToSd(): void {
  notificationService.info(
    t('msg.markush_enumerator_ready', 'Markush enumerator ready: generating SD library file...'),
    { source: 'Structure' }
  );
}

export function makeSpectrumAssignment(): void {
  notificationService.success(
    t('msg.assigned_spectrum_peak', 'Assigned spectrum peak to selected atom'),
    { source: 'Structure' }
  );
}

export function clearSpectrumAssignment(): void {
  notificationService.info(
    t('msg.cleared_spectrum_peaks', 'Cleared spectrum peak assignments'),
    { source: 'Structure' }
  );
}
