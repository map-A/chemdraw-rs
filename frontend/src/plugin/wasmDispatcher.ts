import { dispatchWasmPluginCommand, type WasmCommandContext, type WasmCommandResult } from '../api';
export { dispatchWasmPluginCommand, type WasmCommandContext, type WasmCommandResult };
import { documentStore } from '../store/documentStore';
import {
  applyEnhancedStereo,
  add3DPropertyAnnotation,
  augmentedCleanUpReaction,
  toggleStructurePerspective,
  addMultiCenterAttachment,
  addVariableAttachment,
  expandGenericStructure,
  expandGenericToSd,
  makeSpectrumAssignment,
  clearSpectrumAssignment,
} from './structureActions';
import { toolboxStore } from '../store/toolboxStore';
import type { Molecule } from '../types/chem';
import { notificationService } from '../services/notificationService';

// Mapping from legacy / UI menu action IDs to Wasm command IDs
const ACTION_MAPPING: Record<string, string> = {
  // File
  new: 'file.new',
  open: 'file.open',
  save: 'file.save',
  save_as: 'file.save_as',
  save_all: 'file.save_all',
  sample_aspirin_synthesis: 'file.sample_aspirin_synthesis',
  sample_penicillin_g: 'file.sample_penicillin_g',
  sample_paclitaxel: 'file.sample_paclitaxel',
  sample_caffeine: 'file.sample_caffeine',
  sample_cholesterol: 'file.sample_cholesterol',
  sample_graphene: 'file.sample_graphene',
  sample_glucose: 'file.sample_glucose',
  sample_quinine: 'file.sample_quinine',
  page_setup: 'file.page_setup',
  template_acs: 'file.template_acs',
  template_nature: 'file.template_nature',
  template_rsc: 'file.template_rsc',
  template_wiley: 'file.template_wiley',
  template_dark: 'file.template_dark',
  template_slide: 'file.template_slide',
  template_reaction: 'file.template_reaction',
  template_science_of_synthesis: 'file.template_science_of_synthesis',
  template_synlett: 'file.template_synlett',
  template_a4: 'file.template_a4',
  template_terminal_carbons: 'file.template_terminal_carbons',
  apply_style_acs: 'file.apply_style_acs',
  apply_style_nature: 'file.apply_style_nature',
  apply_style_rsc: 'file.apply_style_rsc',
  apply_style_wiley: 'file.apply_style_wiley',
  apply_style_dark: 'file.apply_style_dark',
  apply_style_slide: 'file.apply_style_slide',
  apply_style_science_of_synthesis: 'file.apply_style_science_of_synthesis',
  apply_style_synlett: 'file.apply_style_synlett',
  apply_style_terminal_carbons: 'file.apply_style_terminal_carbons',
  doc_settings: 'file.document_settings',
  doc_properties: 'file.document_properties',
  clear_annotations: 'file.document_annotations',
  clear_recent: 'file.clear_recent',
  revert: 'file.revert',
  print: 'file.print',
  recent_benzene: 'file.preset_benzene',
  recent_aspirin: 'file.preset_aspirin',
  recent_caffeine: 'file.preset_caffeine',
  import_smiles: 'file.import_smiles',
  import_cdxml: 'file.import_cdxml',
  import_cdx: 'file.import_cdxml',
  import_mol: 'file.import_mol',
  export_smiles: 'file.export_smiles',
  export_cdxml: 'file.export_cdxml',
  export_cdx: 'file.export_cdx',
  export_xcdx: 'file.export_xcdx',
  export_mol: 'file.export_mol',
  export_svg: 'file.export_svg',
  export_png: 'file.export_png',
  export_pdf: 'file.export_pdf',

  // Edit
  undo: 'edit.undo',
  redo: 'edit.redo',
  repeat: 'edit.repeat',
  repeat_last_action: 'edit.repeat',
  cut: 'edit.cut',
  copy: 'edit.copy',
  paste: 'edit.paste',
  clear: 'edit.clear',
  delete_selection: 'edit.clear',
  select_all: 'edit.select_all',
  invert_selection: 'edit.invert_selection',
  copy_smiles: 'edit.copy_smiles',
  copy_cdxml: 'edit.copy_cdxml',
  copy_mol: 'edit.copy_mol',
  copy_mol_v3000: 'edit.copy_mol_v3000',
  copy_svg: 'edit.copy_svg',
  copy_inchi: 'edit.copy_inchi',
  copy_inchikey: 'edit.copy_inchikey',
  copy_png: 'edit.copy_png',
  paste_smiles: 'edit.paste_smiles',
  paste_name: 'edit.paste_name',
  paste_inchi: 'edit.paste_inchi',
  paste_mol: 'edit.paste_mol',
  paste_cdxml: 'edit.paste_cdxml',
  paste_sequence: 'edit.paste_sequence',
  show_clipboard: 'edit.show_clipboard',
  clear_canvas: 'edit.clear_canvas',

  // View
  zoom_in: 'view.zoom_in',
  zoom_out: 'view.zoom_out',
  actual_size: 'view.actual_size',
  fit_screen: 'view.fit_screen',
  zoom_12: 'view.zoom_12',
  zoom_25: 'view.zoom_25',
  zoom_50: 'view.zoom_50',
  zoom_75: 'view.zoom_75',
  zoom_100: 'view.zoom_100',
  zoom_150: 'view.zoom_150',
  zoom_200: 'view.zoom_200',
  zoom_400: 'view.zoom_400',
  zoom_600: 'view.zoom_600',
  zoom_800: 'view.zoom_800',
  custom_zoom: 'view.custom_zoom',
  choose_zoom: 'view.custom_zoom',
  toggle_3d: 'view.toggle_3d',
  toggle_grid: 'view.toggle_grid',
  toggle_crosshair: 'view.toggle_crosshair',
  toggle_ruler: 'view.toggle_ruler',
  toggle_snapping: 'view.toggle_snapping',
  toggle_warnings: 'view.toggle_warnings',
  toggle_chemical_warnings: 'view.toggle_chemical_warnings',
  reaction_interpretation: 'view.reaction_interpretation',
  add_splitter: 'view.toggle_splitter',
  toggle_splitter: 'view.toggle_splitter',
  analysis_window: 'view.analysis_window',
  toggle_toolbar_analysis_window: 'view.analysis_window',
  properties_window: 'view.properties_window',
  toggle_toolbar_properties_window: 'view.properties_window',
  info_window: 'view.info_window',
  toggle_toolbar_info_window: 'view.info_window',
  reset_layout: 'view.reset_layout',
  toggle_sidebar: 'view.toggle_sidebar',
  toggle_inspector: 'view.toggle_inspector',

  // Object
  obj_settings: 'obj.settings',
  apply_settings_other: 'obj.apply_settings_other',
  apply_settings_doc: 'obj.apply_settings_doc',
  style_acs: 'obj.style_acs',
  style_nature: 'obj.style_nature',
  style_dark: 'obj.style_dark',
  fixed_lengths: 'obj.fixed_lengths',
  fixed_angles: 'obj.fixed_angles',
  fixed_parameters_dialog: 'obj.fixed_parameters_dialog',
  show_stereochemistry: 'obj.show_stereochemistry',
  attach_data: 'obj.attach_data',
  annotate: 'obj.annotate',
  center_page: 'obj.center_page',
  align_left: 'obj.align_left',
  align_center_x: 'obj.align_center_x',
  align_center_h: 'obj.align_center_x',
  align_right: 'obj.align_right',
  align_top: 'obj.align_top',
  align_center_y: 'obj.align_center_y',
  align_center_v: 'obj.align_center_y',
  align_bottom: 'obj.align_bottom',
  distribute_h: 'obj.distribute_h',
  distribute_v: 'obj.distribute_v',
  frame_brackets: 'obj.frame_brackets',
  frame_parentheses: 'obj.frame_parentheses',
  frame_braces: 'obj.frame_braces',
  frame_rect: 'obj.frame_rect',
  frame_round_rect: 'obj.frame_round_rect',
  frame_rect_shadow: 'obj.frame_rect_shadow',
  frame_round_rect_shadow: 'obj.frame_round_rect_shadow',
  add_polymer_brackets: 'obj.frame_brackets',
  add_frame: 'obj.frame_rect',
  group: 'obj.group',
  ungroup: 'obj.ungroup',
  join: 'obj.join',
  bring_front: 'obj.bring_to_front',
  send_back: 'obj.send_to_back',
  bring_to_front: 'obj.bring_to_front',
  send_to_back: 'obj.send_to_back',
  flatten_objects: 'obj.flatten',
  flatten: 'obj.flatten',
  flip_h: 'obj.flip_h',
  flip_v: 'obj.flip_v',
  rotate_180_h: 'obj.rotate_180_h',
  rotate_180_v: 'obj.rotate_180_v',
  rotate_dialog: 'obj.rotate_dialog',
  scale_dialog: 'obj.scale_dialog',
  rotate_cw: 'obj.rotate_cw',
  rotate_ccw: 'obj.rotate_ccw',

  // Structure
  atom_properties: 'struct.atom_properties',
  bond_properties: 'struct.bond_properties',
  bracket_properties: 'struct.bracket_properties',
  clean_up: 'struct.cleanup',
  clean_up_structure: 'struct.cleanup',
  clean_up_reaction: 'struct.cleanup_reaction',
  clean_up_biopolymer: 'struct.cleanup_biopolymer',
  name_to_struct: 'struct.name_to_struct',
  name_to_structure: 'struct.name_to_struct',
  struct_to_name: 'struct.struct_to_name',
  structure_to_name: 'struct.struct_to_name',
  expand_label: 'struct.expand_label',
  contract_label: 'struct.contract_label',
  map_reaction_atoms: 'struct.map_reaction_atoms',
  clear_reaction_map: 'struct.clear_reaction_map',
  autonumber_reaction: 'struct.autonumber_reaction',
  clear_reaction_numbers: 'struct.clear_reaction_numbers',
  check_structure: 'struct.check_structure',
  toggle_aromatic: 'struct.toggle_aromatic',
  toggle_hydrogens: 'struct.toggle_hydrogens',
  enhanced_stereochemistry: 'struct.enhanced_stereochemistry',
  add_to_dictionary: 'struct.add_to_dictionary',
  define_nickname: 'struct.define_nickname',
  augmented_clean_up_reaction: 'struct.augmented_cleanup_reaction',
  toggle_structure_perspective: 'struct.structure_perspective',
  add_multicenter_attachment: 'struct.add_multicenter',
  add_variable_attachment: 'struct.add_variable',
  r_logic_query: 'struct.r_logic_query',
  expand_generic_structure: 'struct.expand_generic',
  expand_generic_to_sd: 'struct.expand_generic_to_sd',
  make_spectrum_assignment: 'struct.make_spectrum_assignment',
  clear_spectrum_assignment: 'struct.clear_spectrum_assignment',
  stereo_clear_all: 'struct.stereo_clear_all',
  stereo_mark_absolute: 'struct.stereo_mark_absolute',
  stereo_create_or: 'struct.stereo_create_or',
  stereo_create_and: 'struct.stereo_create_and',
  '3d_prop_angle': 'struct.3d_prop_angle',
  '3d_prop_dihedral': 'struct.3d_prop_dihedral',
  '3d_prop_distance': 'struct.3d_prop_distance',
  '3d_prop_line': 'struct.3d_prop_line',
  '3d_prop_plane': 'struct.3d_prop_plane',
  '3d_prop_exclusion_sphere': 'struct.3d_prop_exclusion_sphere',
  '3d_prop_normal': 'struct.3d_prop_normal',
  '3d_prop_point': 'struct.3d_prop_point',
  '3d_prop_centroid': 'struct.3d_prop_centroid',

  // Spectroscopy
  predict_1h_nmr: 'spec.predict_1h_nmr',
  predict_13c_nmr: 'spec.predict_13c_nmr',
  calculate_stoichiometry: 'spec.stoichiometry',
  toggle_toolbar_stoichiometry_window: 'spec.stoichiometry',
  calculate_properties: 'spec.properties',
  periodic_table: 'spec.periodic_table',
  toggle_toolbar_periodic_table_window: 'spec.periodic_table',

  // Plugins & Extensions
  open_plugin_manager: 'plugins.manager',
  toggle_toolbar_helm: 'plugins.toggle_helm',
  toggle_toolbar_biodraw: 'plugins.toggle_biodraw',
  toggle_toolbar_biomacromolecules: 'plugins.toggle_biomacromolecules',
  toggle_toolbar_polymorph_monomers: 'plugins.toggle_polymorph',
  toggle_toolbar_accessories: 'plugins.toolbar_accessories',
  toggle_toolbar_templates_plugin: 'plugins.toolbar_templates',
  toggle_toolbar_chromatography: 'plugins.toolbar_tlc',
  toggle_toolbar_orbitals: 'plugins.toolbar_orbitals',
  toggle_toolbar_markush_query: 'plugins.toolbar_markush',
  toggle_toolbar_query_tools: 'plugins.toolbar_query_tools',
};

export function resolvePluginId(commandId: string): string {
  if (commandId.startsWith('file.')) return 'chemdraw.plugin.file';
  if (commandId.startsWith('edit.')) return 'chemdraw.plugin.edit';
  if (commandId.startsWith('view.')) return 'chemdraw.plugin.view';
  if (commandId.startsWith('obj.')) return 'chemdraw.plugin.object';
  if (commandId.startsWith('struct.')) return 'chemdraw.plugin.structure';
  if (commandId.startsWith('spec.')) return 'chemdraw.plugin.spectroscopy';
  if (commandId.startsWith('plugins.')) return 'chemdraw.plugin.plugins';
  if (commandId.startsWith('helm.')) return 'chemdraw.plugin.helm_monomer';
  return 'chemdraw.plugin.file';
}

export async function executeWasmAction(actionOrCommand: string): Promise<boolean> {
  const commandId = ACTION_MAPPING[actionOrCommand] || (actionOrCommand.startsWith('sample_') ? `file.${actionOrCommand}` : actionOrCommand);
  const pluginId = resolvePluginId(commandId);

  // Convert current molecule to simplified topology for plugin sandbox
  const mol = documentStore.molecule;
  const atoms = (mol.atoms || []).map((a) => ({
    id: a.id,
    element: a.element,
    pos: a.pos || [0, 0],
    charge: a.charge || 0,
  }));
  const bonds = (mol.bonds || []).map((b) => ({
    id: b.id,
    source: b.source,
    target: b.target,
    bond_type: b.bond_type || 'Single',
  }));

  const activeMoleculeJson = JSON.stringify({
    atoms,
    bonds,
    name: documentStore.currentFileName || 'Compound',
  });

  const selectedAtomIds = Array.from(documentStore.selectedAtomIds);
  const selectedBondIds = Array.from(documentStore.selectedBondIds);

  let clipboardArgs: string | undefined = undefined;
  if (commandId.startsWith('edit.paste') || commandId === 'edit.paste') {
    try {
      if (navigator.clipboard?.readText) {
        clipboardArgs = await navigator.clipboard.readText();
      }
    } catch {}
  }

  const context: WasmCommandContext = {
    command_id: commandId,
    active_molecule_json: activeMoleculeJson,
    selected_atom_ids: selectedAtomIds,
    selected_bond_ids: selectedBondIds,
    args: clipboardArgs,
  };

  try {
    const result: WasmCommandResult = await dispatchWasmPluginCommand(pluginId, context);

    // 1. Toast notification
    if (result.toast_message) {
      if (result.success) {
        notificationService.success(result.toast_message, { source: pluginId });
      } else {
        notificationService.warn(result.toast_message, { source: pluginId });
      }
    }

    // 2. Request file dialog
    if (result.request_file_dialog) {
      if (result.request_file_dialog.dialog_type === 'Open') {
        documentStore.openFileDialog();
      } else if (result.request_file_dialog.dialog_type === 'Save') {
        const ext = result.request_file_dialog.filters?.[0]?.extensions?.[0];
        if (ext && ext !== 'cdxml') {
          documentStore.exportAndSave(ext);
        } else {
          documentStore.saveCurrentFileAs();
        }
      }
    }

    // 3. Modified molecule topology
    if (result.modified_molecule_json) {
      try {
        const parsed = JSON.parse(result.modified_molecule_json);
        if (parsed && Array.isArray(parsed.atoms) && Array.isArray(parsed.bonds)) {
          if (parsed.atoms.length === 0 && parsed.bonds.length === 0 && commandId === 'file.new') {
            documentStore.createNewDocument();
          } else {
            const newMol: Molecule = {
              ...mol,
              atoms: parsed.atoms.map((a: any) => ({
                id: a.id,
                element: a.element || 'C',
                pos: a.pos || [0, 0],
                charge: a.charge || 0,
              })),
              bonds: parsed.bonds.map((b: any) => ({
                id: b.id,
                source: b.source,
                target: b.target,
                bond_type: b.bond_type || 'Single',
              })),
            };
            documentStore.setMolecule(newMol, true);
          }
        }
      } catch (err) {
        console.warn('Failed to parse modified molecule JSON:', err);
      }
    }

    // 4. Clipboard text
    if (result.clipboard_text) {
      navigator.clipboard?.writeText(result.clipboard_text).catch(() => {});
    }

    // 5. Modal window / analysis report
    if (result.modal_window) {
      const { title, content } = result.modal_window;
      if (title.includes('NMR') || title.includes('\u6838\u78c1')) {
        toolboxStore.setToolbarVisible('nmr_spectrum', true);
        window.dispatchEvent(new CustomEvent('chemdraw-nmr-data', { detail: { title, content } }));
      } else if (title.includes('Stoichiometry') || title.includes('\u8ba1\u91cf')) {
        toolboxStore.setToolbarVisible('stoichiometry', true);
        window.dispatchEvent(new CustomEvent('chemdraw-stoichiometry-data', { detail: { title, content } }));
      } else if (title.includes('Periodic') || title.includes('\u5468\u671f\u8868')) {
        window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
      } else if (title.includes('Page Setup') || title.includes('\u9875\u9762\u6392\u7248')) {
        window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
      } else if (title.includes('Document Settings') || title.includes('\u6587\u6863\u8bbe\u7f6e')) {
        window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'));
      } else if (title.includes('Document Properties') || title.includes('\u6587\u6863\u5c5e\u6027')) {
        window.dispatchEvent(new CustomEvent('chemdraw-open-document-properties'));
      } else if (title.includes('Clipboard') || title.includes('\u526a\u8d34\u677f')) {
        window.dispatchEvent(new CustomEvent('chemdraw-open-clipboard-modal'));
      } else {
        window.dispatchEvent(new CustomEvent('chemdraw-modal-data', { detail: { title, content } }));
      }
    }

    // 6. Host actions & UI updates
    if (result.host_action) {
      switch (result.host_action) {
        case 'zoom_in':
          documentStore.setPanZoom(documentStore.pan, Math.min(documentStore.zoom * 1.2, 5.0), documentStore.activeDocId);
          break;
        case 'zoom_out':
          documentStore.setPanZoom(documentStore.pan, Math.max(documentStore.zoom / 1.2, 0.2), documentStore.activeDocId);
          break;
        case 'actual_size':
          documentStore.setPanZoom([0, 0], 1.0, documentStore.activeDocId);
          break;
        case 'fit_screen':
          documentStore.fitToScreen();
          break;
        case 'toggle_grid':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-grid'));
          break;
        case 'toggle_crosshair':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-crosshair'));
          break;
        case 'toggle_ruler':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-ruler'));
          break;
        case 'toggle_snapping':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-snapping'));
          break;
        case 'toggle_3d':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-3d'));
          break;
        case 'reset_layout':
          window.dispatchEvent(new CustomEvent('chemdraw-reset-layout'));
          break;
        case 'open_plugin_manager':
          window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager'));
          break;
        case 'copy_png_to_clipboard':
          documentStore.copyPngToClipboard();
          break;
        case 'open_clipboard_window':
          window.dispatchEvent(new CustomEvent('chemdraw-open-clipboard-modal'));
          break;
        case 'custom_zoom':
        case 'choose_zoom':
          window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
          break;
        case 'analysis_window':
        case 'toggle_toolbar_analysis_window':
          window.dispatchEvent(new CustomEvent('chemdraw-open-analysis-window'));
          break;
        case 'properties_window':
        case 'toggle_toolbar_properties_window':
          window.dispatchEvent(new CustomEvent('chemdraw-open-chemical-properties'));
          break;
        case 'info_window':
        case 'toggle_toolbar_info_window':
          window.dispatchEvent(new CustomEvent('chemdraw-open-info-window'));
          break;
        case 'add_splitter':
        case 'toggle_splitter':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-splitter'));
          break;
        case 'reaction_interpretation':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-reaction-interpretation'));
          break;
        case 'open_helm_sequence_builder':
          window.dispatchEvent(new CustomEvent('chemdraw-open-helm-sequence-builder'));
          break;
        case 'open_color_manager':
        case 'color_manager':
          window.dispatchEvent(new CustomEvent('chemdraw-open-color-manager'));
          break;
        case 'open_font_manager':
        case 'font_manager':
          window.dispatchEvent(new CustomEvent('chemdraw-open-font-manager'));
          break;
        case 'toggle_toolbar_helm':
          toolboxStore.toggleToolbar('helm');
          break;
        case 'toggle_toolbar_biodraw':
          toolboxStore.toggleToolbar('biodraw');
          break;
        case 'toggle_toolbar_biomacromolecules':
          toolboxStore.toggleToolbar('biomacromolecules');
          break;
        case 'toggle_toolbar_polymorph_monomers':
          toolboxStore.toggleToolbar('polymorph_monomers');
          break;
        case 'toggle_toolbar_accessories':
          toolboxStore.toggleToolbar('accessories');
          break;
        case 'toggle_toolbar_templates_plugin':
          toolboxStore.toggleToolbar('templates_plugin');
          break;
        case 'toggle_toolbar_chromatography':
          toolboxStore.toggleToolbar('chromatography');
          break;
        case 'toggle_toolbar_orbitals':
          toolboxStore.toggleToolbar('orbitals');
          break;
        case 'toggle_toolbar_markush_query':
          toolboxStore.toggleToolbar('markush_query');
          break;
        case 'toggle_toolbar_query_tools':
          toolboxStore.toggleToolbar('query_tools');
          break;
        case 'toggle_toolbar_periodic_table_window':
          toolboxStore.toggleToolbar('periodic_table_window');
          break;
        case 'toggle_panel_chemscript':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'panel' }));
          break;
        case 'toggle_sidebar_eln':
        case 'toggle_sidebar_retrosynthesis':
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'sidebar' }));
          break;
        default:
          break;
      }
    }

    // 7. Store action bridges for Edit commands
    if (commandId === 'edit.undo') {
      documentStore.undo();
    } else if (commandId === 'edit.redo') {
      documentStore.redo();
    } else if (commandId === 'edit.repeat') {
      documentStore.repeatLastAction();
    } else if (commandId === 'edit.select_all') {
      documentStore.selectAll();
    } else if (commandId === 'edit.invert_selection') {
      documentStore.invertSelection();
    } else if (commandId === 'edit.cut') {
      documentStore.cut();
    } else if (commandId === 'edit.copy') {
      documentStore.copy();
    } else if (commandId === 'edit.paste') {
      documentStore.paste();
    } else if (commandId === 'edit.clear') {
      documentStore.deleteSelected();
    } else if (commandId === 'edit.copy_png') {
      documentStore.copyPngToClipboard();
    } else if (commandId === 'edit.show_clipboard') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-clipboard-modal'));
    } else if (commandId === 'edit.clear_canvas') {
      documentStore.clearCurrentCanvas();
    } else if (commandId === 'file.new') {
      documentStore.createNewDocument();
    } else if (commandId === 'file.open') {
      documentStore.openFileDialog();
    } else if (commandId === 'file.save') {
      if (documentStore.activeDoc?.filePath) {
        documentStore.saveCurrentFile();
      } else {
        documentStore.saveCurrentFileAs();
      }
    } else if (commandId === 'file.save_as') {
      documentStore.saveCurrentFileAs();
    } else if (commandId === 'file.export_png') {
      documentStore.exportAndSave('png');
    } else if (commandId === 'file.export_svg') {
      documentStore.exportAndSave('svg');
    } else if (commandId === 'file.export_pdf') {
      documentStore.exportAndSave('pdf');
    } else if (commandId === 'file.export_cdxml') {
      documentStore.exportAndSave('cdxml');
    } else if (commandId === 'file.export_cdx') {
      documentStore.exportAndSave('cdx');
    } else if (commandId === 'file.export_xcdx') {
      documentStore.exportAndSave('xcdx');
    } else if (commandId === 'file.export_mol') {
      documentStore.exportAndSave('mol');
    } else if (commandId === 'file.save_all') {
      documentStore.saveAllDocuments();
    } else if (commandId.startsWith('file.sample_') || commandId.startsWith('sample_')) {
      const sampleId = commandId.replace('file.sample_', '').replace('sample_', '');
      documentStore.openSampleDocument(sampleId);
    } else if (commandId === 'file.samples_open_folder' || commandId === 'open_samples_folder') {
      documentStore.openSamplesDirectory();
    } else if (commandId === 'file.samples_refresh' || commandId === 'rescan_samples') {
      documentStore.refreshSamples();
    } else if (commandId === 'file.page_setup') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
    } else if (commandId === 'file.document_settings') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'));
    } else if (commandId === 'file.document_properties') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-document-properties'));
    } else if (commandId === 'file.document_annotations') {
      documentStore.clearAnnotations();
    } else if (commandId === 'file.revert') {
      documentStore.revertToInitial();
    } else if (commandId === 'file.print') {
      window.print();
    } else if (commandId === 'file.clear_recent') {
      documentStore.clearRecentDocuments();
    } else if (commandId === 'file.stationery_browse' || commandId === 'browse_stationery') {
      documentStore.browseStationeryFile(true);
    } else if (commandId === 'file.stationery_open_folder' || commandId === 'open_stationery_folder') {
      documentStore.openStationeryDirectory();
    } else if (commandId === 'file.stationery_refresh' || commandId === 'rescan_stationery') {
      documentStore.refreshStationery();
    } else if (commandId === 'file.apply_stationery_browse' || commandId === 'apply_stationery_browse') {
      documentStore.browseStationeryFile(false);
    } else if (commandId.startsWith('stationery_file:')) {
      const filePath = commandId.replace('stationery_file:', '');
      documentStore.loadCustomStationery(filePath, true);
    } else if (commandId.startsWith('file.stationery_preset_')) {
      const presetId = commandId.replace('file.stationery_preset_', '');
      documentStore.createNewDocumentFromPreset(presetId as any);
    } else if (commandId.startsWith('file.apply_style_') || commandId.startsWith('apply_style_')) {
      const raw = commandId.replace('file.apply_style_', '').replace('apply_style_', '');
      const PRESET_MAP: Record<string, string> = {
        acs: 'ACS1996',
        acs1996: 'ACS1996',
        adv_synth_catal: 'AdvSynthCatal',
        dark: 'DarkMode',
        dark_mode: 'DarkMode',
        idraw_styles: 'IDrawStyles',
        j_chin_chem_soc: 'JChinChemSoc',
        j_het_chem: 'JHetChem',
        j_mol_mod_1col: 'JMolMod1Col',
        j_mol_mod_2col: 'JMolMod2Col',
        labeled_monomers: 'LabeledMonomers',
        nature: 'NatureResearch',
        nature_research: 'NatureResearch',
        a4: 'NewA4',
        new_a4: 'NewA4',
        new_document: 'NewDocument',
        slide: 'NewSlide',
        new_slide: 'NewSlide',
        phytomedicine: 'Phytomedicine',
        rsc_1col: 'RSC1Col',
        rsc: 'RSC2Col',
        rsc_2col: 'RSC2Col',
        science_of_synthesis: 'ScienceOfSynthesis',
        terminal_carbons: 'ShowTerminalCarbons',
        synlett: 'SynthesisSynlett',
        verlag_helv: 'VerlagHelvChimActa',
        wiley: 'Wiley',
      };
      const target = PRESET_MAP[raw] || raw;
      documentStore.applyJournalPreset(target as any, undefined, true);
    } else if (commandId.startsWith('file.template_') || commandId.startsWith('template_')) {
      const raw = commandId.replace('file.template_', '').replace('template_', '');
      const PRESET_MAP: Record<string, string> = {
        acs: 'ACS1996',
        acs1996: 'ACS1996',
        adv_synth_catal: 'AdvSynthCatal',
        dark: 'DarkMode',
        dark_mode: 'DarkMode',
        idraw_styles: 'IDrawStyles',
        j_chin_chem_soc: 'JChinChemSoc',
        j_het_chem: 'JHetChem',
        j_mol_mod_1col: 'JMolMod1Col',
        j_mol_mod_2col: 'JMolMod2Col',
        labeled_monomers: 'LabeledMonomers',
        nature: 'NatureResearch',
        nature_research: 'NatureResearch',
        a4: 'NewA4',
        new_a4: 'NewA4',
        new_document: 'NewDocument',
        slide: 'NewSlide',
        new_slide: 'NewSlide',
        phytomedicine: 'Phytomedicine',
        rsc_1col: 'RSC1Col',
        rsc: 'RSC2Col',
        rsc_2col: 'RSC2Col',
        science_of_synthesis: 'ScienceOfSynthesis',
        terminal_carbons: 'ShowTerminalCarbons',
        synlett: 'SynthesisSynlett',
        verlag_helv: 'VerlagHelvChimActa',
        wiley: 'Wiley',
        reaction: 'ACS1996',
      };
      const target = PRESET_MAP[raw] || raw;
      documentStore.createNewDocumentFromPreset(target as any, `${target}-Doc`);
    } else if (commandId === 'file.export_cdxml') {
      documentStore.exportAndSave('cdxml');
    } else if (commandId === 'file.export_mol') {
      documentStore.exportAndSave('mol');
    } else if (commandId === 'file.export_svg') {
      documentStore.exportAndSave('svg');
    } else if (commandId === 'file.export_png') {
      documentStore.exportAndSave('png');
    } else if (commandId === 'file.export_pdf') {
      documentStore.exportAndSave('pdf');
    } else if (commandId === 'file.export_cdx') {
      documentStore.exportAndSave('cdx');
    } else if (commandId === 'file.export_xcdx') {
      documentStore.exportAndSave('xcdx');
    } else if (commandId === 'struct.atom_properties') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-atom-properties'));
    } else if (commandId === 'struct.cleanup' || commandId === 'struct.clean_up_structure') {
      await documentStore.cleanUpStructure();
    } else if (commandId === 'struct.bond_properties') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-bond-properties'));
    } else if (commandId === 'struct.bracket_properties') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-bracket-properties'));
    } else if (commandId === 'struct.name_to_struct') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
    } else if (commandId === 'struct.struct_to_name') {
      notificationService.info('Structure to Name conversion will be calculated by crate-rs', { source: 'Structure' });
    } else if (commandId === 'struct.clean_biopolymer') {
      notificationService.info('Biopolymer sequence clean up will be processed by crate-rs', { source: 'Structure' });
    } else if (commandId === 'struct.autonumber_reaction') {
      notificationService.info('Reaction autonumbering will be processed by crate-rs', { source: 'Structure' });
    } else if (commandId === 'struct.clear_reaction_numbers') {
      notificationService.success('Reaction numbers cleared', { source: 'Structure' });
    } else if (commandId === 'struct.add_to_dictionary') {
      notificationService.success('Structure added to user dictionary', { source: 'Structure' });
    } else if (commandId === 'struct.r_logic_query') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-r-logic-query'));
    } else if (commandId === 'struct.define_nickname') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-nicknames-editor'));
    } else if (commandId === 'struct.stereo_clear_all') {
      applyEnhancedStereo('Clear');
    } else if (commandId === 'struct.stereo_mark_absolute') {
      applyEnhancedStereo('Absolute');
    } else if (commandId === 'struct.stereo_create_or') {
      applyEnhancedStereo('OR');
    } else if (commandId === 'struct.stereo_create_and') {
      applyEnhancedStereo('AND');
    } else if (commandId === 'struct.3d_prop_angle') {
      add3DPropertyAnnotation('angle');
    } else if (commandId === 'struct.3d_prop_dihedral') {
      add3DPropertyAnnotation('dihedral');
    } else if (commandId === 'struct.3d_prop_distance') {
      add3DPropertyAnnotation('distance');
    } else if (commandId === 'struct.3d_prop_line') {
      add3DPropertyAnnotation('line');
    } else if (commandId === 'struct.3d_prop_plane') {
      add3DPropertyAnnotation('plane');
    } else if (commandId === 'struct.3d_prop_exclusion_sphere') {
      add3DPropertyAnnotation('exclusion_sphere');
    } else if (commandId === 'struct.3d_prop_normal') {
      add3DPropertyAnnotation('normal');
    } else if (commandId === 'struct.3d_prop_point') {
      add3DPropertyAnnotation('point');
    } else if (commandId === 'struct.3d_prop_centroid') {
      add3DPropertyAnnotation('centroid');
    } else if (commandId === 'struct.augmented_cleanup_reaction') {
      augmentedCleanUpReaction();
    } else if (commandId === 'struct.structure_perspective') {
      toggleStructurePerspective();
    } else if (commandId === 'struct.add_multicenter') {
      addMultiCenterAttachment();
    } else if (commandId === 'struct.add_variable') {
      addVariableAttachment();
    } else if (commandId === 'struct.expand_generic') {
      expandGenericStructure();
    } else if (commandId === 'struct.expand_generic_to_sd') {
      expandGenericToSd();
    } else if (commandId === 'struct.make_spectrum_assignment') {
      makeSpectrumAssignment();
    } else if (commandId === 'struct.clear_spectrum_assignment') {
      clearSpectrumAssignment();
    } else if (commandId === 'view.zoom_12') {
      documentStore.zoom = 0.12;
    } else if (commandId === 'view.zoom_25') {
      documentStore.zoom = 0.25;
    } else if (commandId === 'view.zoom_50') {
      documentStore.zoom = 0.50;
    } else if (commandId === 'view.zoom_75') {
      documentStore.zoom = 0.75;
    } else if (commandId === 'view.zoom_100') {
      documentStore.zoom = 1.0;
    } else if (commandId === 'view.zoom_150') {
      documentStore.zoom = 1.50;
    } else if (commandId === 'view.zoom_200') {
      documentStore.zoom = 2.0;
    } else if (commandId === 'view.zoom_400') {
      documentStore.zoom = 4.0;
    } else if (commandId === 'view.zoom_600') {
      documentStore.zoom = 6.0;
    } else if (commandId === 'view.zoom_800') {
      documentStore.zoom = 8.0;
    } else if (commandId === 'view.custom_zoom') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
    } else if (commandId === 'view.analysis_window') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-analysis-window'));
    } else if (commandId === 'view.properties_window') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-chemical-properties'));
    } else if (commandId === 'view.info_window') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-info-window'));
    } else if (commandId === 'view.toggle_chemical_warnings') {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-warnings'));
    } else if (commandId === 'view.reaction_interpretation') {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-reaction-interpretation'));
    } else if (commandId === 'view.toggle_splitter') {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-splitter'));
    } else if (commandId === 'obj.settings') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'));
    } else if (commandId === 'obj.apply_settings_other') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-stationery-dialog'));
    } else if (commandId === 'obj.apply_settings_doc') {
      documentStore.revertToInitial();
    } else if (commandId === 'obj.fixed_lengths') {
      documentStore.toggleFixedLengths();
    } else if (commandId === 'obj.fixed_angles') {
      documentStore.toggleFixedAngles();
    } else if (commandId === 'obj.fixed_parameters_dialog') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-fixed-parameters-dialog'));
    } else if (commandId === 'obj.show_stereochemistry') {
      documentStore.toggleShowStereochemistry();
    } else if (commandId === 'obj.attach_data') {
      notificationService.info('Attach Data dialog placeholder', { source: 'Object' });
    } else if (commandId === 'obj.annotate') {
      notificationService.info('Annotate Object dialog placeholder', { source: 'Object' });
    } else if (commandId === 'obj.center_page') {
      documentStore.centerSelectedOnPage();
    } else if (commandId === 'obj.align_left') {
      documentStore.alignSelected('left');
    } else if (commandId === 'obj.align_center_x') {
      documentStore.alignSelected('center_x');
    } else if (commandId === 'obj.align_right') {
      documentStore.alignSelected('right');
    } else if (commandId === 'obj.align_top') {
      documentStore.alignSelected('top');
    } else if (commandId === 'obj.align_center_y') {
      documentStore.alignSelected('center_y');
    } else if (commandId === 'obj.align_bottom') {
      documentStore.alignSelected('bottom');
    } else if (commandId === 'obj.distribute_h') {
      documentStore.distributeSelected('horizontal');
    } else if (commandId === 'obj.distribute_v') {
      documentStore.distributeSelected('vertical');
    } else if (commandId === 'obj.frame_brackets') {
      documentStore.addFrame('brackets');
    } else if (commandId === 'obj.frame_parentheses') {
      documentStore.addFrame('parentheses');
    } else if (commandId === 'obj.frame_braces') {
      documentStore.addFrame('braces');
    } else if (commandId === 'obj.frame_rect') {
      documentStore.addFrame('rect');
    } else if (commandId === 'obj.frame_round_rect') {
      documentStore.addFrame('round_rect');
    } else if (commandId === 'obj.frame_rect_shadow') {
      documentStore.addFrame('rect_shadow');
    } else if (commandId === 'obj.frame_round_rect_shadow') {
      documentStore.addFrame('round_rect_shadow');
    } else if (commandId === 'obj.group') {
      documentStore.groupSelected();
    } else if (commandId === 'obj.ungroup') {
      documentStore.ungroupSelected();
    } else if (commandId === 'obj.join') {
      documentStore.joinSelected();
    } else if (commandId === 'obj.bring_to_front') {
      documentStore.bringToFront();
    } else if (commandId === 'obj.send_to_back') {
      documentStore.sendToBack();
    } else if (commandId === 'obj.flatten') {
      documentStore.flattenObjects();
    } else if (commandId === 'obj.flip_h') {
      documentStore.flipSelected(true);
    } else if (commandId === 'obj.flip_v') {
      documentStore.flipSelected(false);
    } else if (commandId === 'obj.rotate_180_h') {
      documentStore.rotate180('horizontal');
    } else if (commandId === 'obj.rotate_180_v') {
      documentStore.rotate180('vertical');
    } else if (commandId === 'obj.rotate_dialog') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-rotate-dialog'));
    } else if (commandId === 'obj.scale_dialog') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-scale-dialog'));
    }

    return result.success;
  } catch (err: any) {
    console.warn(`Wasm dispatch failed for ${commandId} on ${pluginId}:`, err);
    return false;
  }
}

if (typeof window !== 'undefined') {
  (window as any).__CHEMDRAW_EXECUTE_ACTION__ = executeWasmAction;
}
