import { t } from '../i18n';
import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';
import {
  toggleAromatic,
  toggleHydrogen,
  expandLabels,
  contractLabels,
  applyEnhancedStereo,
  add3DPropertyAnnotation,
  mapReaction,
  clearReaction,
  colorMoleculeByElement,
  augmentedCleanUpReaction,
  toggleStructurePerspective,
  addMultiCenterAttachment,
  addVariableAttachment,
  expandGenericStructure,
  expandGenericToSd,
} from '../plugin/structureActions';

export const STRUCTURE_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  {
    slot: 'Structure',
    id: 'struct.atom_properties',
    commandId: 'struct.atom_properties',
    label: 'Atom Properties & Query...',
    shortcut: '/',
    order: 1,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-atom-properties'));
    },
  },
  {
    slot: 'Structure',
    id: 'struct.bond_properties',
    commandId: 'struct.bond_properties',
    label: 'Bond Properties...',
    order: 2,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-bond-properties'));
    },
  },
  {
    slot: 'Structure',
    id: 'struct.bracket_properties',
    commandId: 'struct.bracket_properties',
    label: 'Bracket Properties...',
    order: 3,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-bracket-properties'));
    },
  },
  {
    slot: 'Structure',
    id: 'struct_sep_props',
    label: '',
    type: 'separator',
    order: 5,
  },
  {
    slot: 'Structure',
    id: 'struct.cleanup',
    commandId: 'struct.cleanup',
    label: '✨ Clean Up Structure (2D)',
    shortcut: 'CmdOrCtrl+K',
    order: 10,
    action: () => {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', { detail: { message: t('msg.cleanup_done', '2D structure layout cleaned up successfully'), type: 'success' } })
      );
    },
  },
  {
    slot: 'Structure',
    id: 'struct.cleanup_reaction',
    commandId: 'struct.cleanup_reaction',
    label: 'Clean Up Reaction Baseline',
    shortcut: 'Shift+CmdOrCtrl+X',
    order: 11,
    action: () => {
      augmentedCleanUpReaction();
    },
  },
  {
    slot: 'Structure',
    id: 'struct.toggle_aromatic',
    commandId: 'struct.toggle_aromatic',
    label: 'Toggle Kekulé / Aromatic Ring Display',
    shortcut: 'Alt+CmdOrCtrl+K',
    order: 12,
    action: () => {
      documentStore.setMolecule(toggleAromatic(documentStore.molecule), true);
    },
  },
  {
    slot: 'Structure',
    id: 'struct.toggle_hydrogens',
    commandId: 'struct.toggle_hydrogens',
    label: 'Toggle Explicit / Implicit Hydrogens',
    order: 13,
    action: () => {
      documentStore.setMolecule(
        toggleHydrogen(documentStore.molecule, documentStore.selectedAtomIds),
        true
      );
    },
  },
  {
    slot: 'Structure',
    id: 'struct.expand_label',
    commandId: 'struct.expand_label',
    label: 'Expand Label',
    order: 14,
    action: () => {
      documentStore.setMolecule(
        expandLabels(documentStore.molecule, documentStore.selectedAtomIds),
        true
      );
    },
  },
  {
    slot: 'Structure',
    id: 'struct.contract_label',
    commandId: 'struct.contract_label',
    label: 'Contract Label',
    order: 15,
    action: () => {
      documentStore.setMolecule(
        contractLabels(documentStore.molecule, documentStore.selectedAtomIds),
        true
      );
    },
  },
  {
    slot: 'Structure',
    id: 'struct.structure_perspective',
    commandId: 'struct.structure_perspective',
    label: 'Toggle 3D Perspective Projection',
    shortcut: 'Alt+CmdOrCtrl+S',
    order: 16,
    action: () => {
      toggleStructurePerspective();
    },
  },
  {
    slot: 'Structure',
    id: 'struct_sep_attachments',
    label: '',
    type: 'separator',
    order: 20,
  },
  {
    slot: 'Structure',
    id: 'struct.add_multicenter',
    commandId: 'struct.add_multicenter',
    label: 'Add Multi-Center Coordination Centroid',
    order: 21,
    action: () => {
      addMultiCenterAttachment();
    },
  },
  {
    slot: 'Structure',
    id: 'struct.add_variable',
    commandId: 'struct.add_variable',
    label: 'Add Variable Attachment Point',
    order: 22,
    action: () => {
      addVariableAttachment();
    },
  },
  {
    slot: 'Structure',
    id: 'struct.r_logic_query',
    commandId: 'struct.r_logic_query',
    label: 'Markush R-Logic Query...',
    order: 23,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-r-logic-query'));
    },
  },
  {
    slot: 'Structure',
    id: 'struct.define_nickname',
    commandId: 'struct.define_nickname',
    label: 'Define Chemical Nickname...',
    order: 24,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-nicknames-editor'));
    },
  },
  {
    slot: 'Structure',
    id: 'struct_sep_3d',
    label: '',
    type: 'separator',
    order: 28,
  },

  // 3D Property Submenu
  {
    slot: 'Structure',
    path: ['Add 3D Property'],
    id: 'struct.3d_prop_angle',
    commandId: 'struct.3d_prop_angle',
    label: 'Angle Constraint (3 atoms)',
    order: 30,
    action: () => {
      add3DPropertyAnnotation('angle');
    },
  },
  {
    slot: 'Structure',
    path: ['Add 3D Property'],
    id: 'struct.3d_prop_dihedral',
    commandId: 'struct.3d_prop_dihedral',
    label: 'Dihedral Angle Constraint (4 atoms)',
    order: 31,
    action: () => {
      add3DPropertyAnnotation('dihedral');
    },
  },
  {
    slot: 'Structure',
    path: ['Add 3D Property'],
    id: 'struct.3d_prop_distance',
    commandId: 'struct.3d_prop_distance',
    label: 'Distance Constraint (2 atoms)',
    order: 32,
    action: () => {
      add3DPropertyAnnotation('distance');
    },
  },
  {
    slot: 'Structure',
    path: ['Add 3D Property'],
    id: 'struct.3d_prop_line',
    commandId: 'struct.3d_prop_line',
    label: 'Reference Line',
    order: 33,
    action: () => {
      add3DPropertyAnnotation('line');
    },
  },
  {
    slot: 'Structure',
    path: ['Add 3D Property'],
    id: 'struct.3d_prop_plane',
    commandId: 'struct.3d_prop_plane',
    label: 'Reference Plane (3 atoms)',
    order: 34,
    action: () => {
      add3DPropertyAnnotation('plane');
    },
  },
  {
    slot: 'Structure',
    path: ['Add 3D Property'],
    id: 'struct.3d_prop_centroid',
    commandId: 'struct.3d_prop_centroid',
    label: 'Centroid of Ring',
    order: 35,
    action: () => {
      add3DPropertyAnnotation('centroid');
    },
  },

  // Enhanced Stereo Submenu
  {
    slot: 'Structure',
    path: ['Enhanced Stereo'],
    id: 'struct.stereo_clear_all',
    commandId: 'struct.stereo_clear_all',
    label: 'Clear All Stereocenters',
    order: 40,
    action: () => {
      applyEnhancedStereo('Clear');
    },
  },
  {
    slot: 'Structure',
    path: ['Enhanced Stereo'],
    id: 'struct.stereo_mark_absolute',
    commandId: 'struct.stereo_mark_absolute',
    label: 'Mark as Known Absolute (ABS)',
    order: 41,
    action: () => {
      applyEnhancedStereo('Absolute');
    },
  },
  {
    slot: 'Structure',
    path: ['Enhanced Stereo'],
    id: 'struct.stereo_create_or',
    commandId: 'struct.stereo_create_or',
    label: 'Create Relative Stereogroup (OR)',
    order: 42,
    action: () => {
      applyEnhancedStereo('OR');
    },
  },
  {
    slot: 'Structure',
    path: ['Enhanced Stereo'],
    id: 'struct.stereo_create_and',
    commandId: 'struct.stereo_create_and',
    label: 'Create Racemic Stereogroup (AND)',
    order: 43,
    action: () => {
      applyEnhancedStereo('AND');
    },
  },

  {
    slot: 'Structure',
    id: 'struct_sep_reaction',
    label: '',
    type: 'separator',
    order: 48,
  },
  {
    slot: 'Structure',
    id: 'struct.map_reaction_atoms',
    commandId: 'struct.map_reaction_atoms',
    label: 'Map Reaction Atoms (AAM)',
    order: 50,
    action: () => {
      documentStore.setMolecule(mapReaction(documentStore.molecule), true);
    },
  },
  {
    slot: 'Structure',
    id: 'struct.clear_reaction_map',
    commandId: 'struct.clear_reaction_map',
    label: 'Clear Reaction Map',
    order: 51,
    action: () => {
      documentStore.setMolecule(clearReaction(documentStore.molecule), true);
    },
  },
  {
    slot: 'Structure',
    id: 'struct.color_by_element',
    commandId: 'struct.color_by_element',
    label: 'Color Atoms by Element (CPK)',
    order: 52,
    action: () => {
      documentStore.setMolecule(colorMoleculeByElement(documentStore.molecule), true);
    },
  },
  {
    slot: 'Structure',
    id: 'struct.name_to_struct',
    commandId: 'struct.name_to_struct',
    label: '🔤 Convert Name to Structure...',
    shortcut: 'Shift+CmdOrCtrl+N',
    order: 53,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
    },
  },
];
