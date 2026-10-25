import { dispatchWasmPluginCommand, type WasmCommandContext, type WasmCommandResult } from '../api';
export { dispatchWasmPluginCommand, type WasmCommandContext, type WasmCommandResult };
import { documentStore } from '../store/documentStore';
import { toolboxStore } from '../store/toolboxStore';
import type { Molecule } from '../types/chem';

// Mapping from legacy / UI menu action IDs to Wasm command IDs
const ACTION_MAPPING: Record<string, string> = {
  // File
  new: 'file.new',
  open: 'file.open',
  save: 'file.save',
  save_as: 'file.save',
  save_all: 'file.save_all',
  page_setup: 'file.page_setup',
  template_acs: 'file.template_acs',
  template_nature: 'file.template_nature',
  template_rsc: 'file.template_rsc',
  template_reaction: 'file.template_reaction',
  recent_benzene: 'file.preset_benzene',
  recent_aspirin: 'file.preset_aspirin',
  recent_caffeine: 'file.preset_caffeine',
  import_smiles: 'file.import_smiles',
  import_cdxml: 'file.import_cdxml',
  import_cdx: 'file.import_cdxml',
  import_mol: 'file.import_mol',
  export_smiles: 'file.export_smiles',
  export_cdxml: 'file.export_cdxml',
  export_cdx: 'file.export_cdxml',
  export_xcdx: 'file.export_cdxml',
  export_mol: 'file.export_mol',
  export_svg: 'file.export_svg',
  export_png: 'file.export_png',
  export_pdf: 'file.export_svg',

  // Edit
  undo: 'edit.undo',
  redo: 'edit.redo',
  cut: 'edit.cut',
  copy: 'edit.copy',
  paste: 'edit.paste',
  select_all: 'edit.select_all',
  copy_smiles: 'edit.copy_smiles',
  copy_cdxml: 'edit.copy_cdxml',
  copy_mol: 'edit.copy_mol',
  copy_svg: 'edit.copy_svg',
  copy_inchi: 'edit.copy_inchi',
  paste_smiles: 'edit.paste_smiles',
  clear_canvas: 'edit.clear_canvas',

  // View
  zoom_in: 'view.zoom_in',
  zoom_out: 'view.zoom_out',
  actual_size: 'view.actual_size',
  fit_screen: 'view.fit_screen',
  toggle_3d: 'view.toggle_3d',
  toggle_grid: 'view.toggle_grid',
  toggle_crosshair: 'view.toggle_crosshair',
  toggle_ruler: 'view.toggle_ruler',
  toggle_snapping: 'view.toggle_snapping',
  toggle_warnings: 'view.toggle_warnings',
  reset_layout: 'view.reset_layout',
  toggle_sidebar: 'view.toggle_sidebar',
  toggle_inspector: 'view.toggle_inspector',

  // Object
  obj_settings: 'obj.settings',
  style_acs: 'obj.style_acs',
  style_nature: 'obj.style_nature',
  style_dark: 'obj.style_dark',
  fixed_lengths: 'obj.fixed_lengths',
  fixed_angles: 'obj.fixed_angles',
  show_stereochemistry: 'obj.show_stereochemistry',
  align_left: 'obj.align_left',
  align_right: 'obj.align_right',
  align_top: 'obj.align_top',
  align_bottom: 'obj.align_bottom',
  align_center_h: 'obj.align_center_x',
  align_center_v: 'obj.align_center_y',
  align_center_x: 'obj.align_center_x',
  align_center_y: 'obj.align_center_y',
  distribute_h: 'obj.distribute_h',
  distribute_v: 'obj.distribute_v',
  add_polymer_brackets: 'obj.frame_brackets',
  frame_brackets: 'obj.frame_brackets',
  frame_parentheses: 'obj.frame_parentheses',
  frame_braces: 'obj.frame_braces',
  frame_rect: 'obj.frame_rect',
  frame_round_rect: 'obj.frame_rect',
  add_frame: 'obj.frame_rect',
  flip_h: 'obj.flip_h',
  flip_v: 'obj.flip_v',
  rotate_cw: 'obj.rotate_cw',
  rotate_ccw: 'obj.rotate_ccw',
  center_page: 'obj.center_page',
  bring_front: 'obj.bring_to_front',
  send_back: 'obj.send_to_back',
  bring_to_front: 'obj.bring_to_front',
  send_to_back: 'obj.send_to_back',
  flatten_objects: 'obj.flatten',

  // Structure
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
  return 'chemdraw.plugin.file';
}

export async function executeWasmAction(actionOrCommand: string): Promise<boolean> {
  const commandId = ACTION_MAPPING[actionOrCommand] || actionOrCommand;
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

  const context: WasmCommandContext = {
    command_id: commandId,
    active_molecule_json: activeMoleculeJson,
    selected_atom_ids: selectedAtomIds,
    selected_bond_ids: selectedBondIds,
  };

  try {
    const result: WasmCommandResult = await dispatchWasmPluginCommand(pluginId, context);

    // 1. Toast notification
    if (result.toast_message) {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: {
            message: result.toast_message,
            type: result.success ? 'success' : 'warning',
          },
        })
      );
    }

    // 2. Request file dialog
    if (result.request_file_dialog) {
      if (result.request_file_dialog.dialog_type === 'Open') {
        documentStore.openFileDialog();
      } else if (result.request_file_dialog.dialog_type === 'Save') {
        documentStore.saveCurrentFileAs();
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
      if (title.includes('NMR') || title.includes('核磁')) {
        toolboxStore.setToolbarVisible('nmr_spectrum', true);
        window.dispatchEvent(new CustomEvent('chemdraw-nmr-data', { detail: { title, content } }));
      } else if (title.includes('Stoichiometry') || title.includes('计量')) {
        toolboxStore.setToolbarVisible('stoichiometry', true);
        window.dispatchEvent(new CustomEvent('chemdraw-stoichiometry-data', { detail: { title, content } }));
      } else if (title.includes('Periodic') || title.includes('周期表')) {
        window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
      } else if (title.includes('Page Setup') || title.includes('页面排版')) {
        window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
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
        case 'toggle_toolbar_helm':
          toolboxStore.toggleToolbar('helm');
          break;
        case 'toggle_toolbar_biodraw':
          toolboxStore.toggleToolbar('biodraw');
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
    } else if (commandId === 'edit.select_all') {
      documentStore.selectAll();
    } else if (commandId === 'edit.cut') {
      documentStore.deleteSelected();
    } else if (commandId === 'edit.clear_canvas') {
      documentStore.clearCurrentCanvas();
    } else if (commandId === 'file.page_setup') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
    } else if (commandId === 'file.export_cdxml') {
      documentStore.exportAndSave('cdxml');
    } else if (commandId === 'file.export_mol') {
      documentStore.exportAndSave('mol');
    } else if (commandId === 'file.export_svg') {
      documentStore.exportAndSave('svg');
    } else if (commandId === 'file.export_png') {
      documentStore.exportAndSave('png');
    }

    return result.success;
  } catch (err: any) {
    console.warn(`Wasm dispatch failed for ${commandId} on ${pluginId}:`, err);
    return false;
  }
}
