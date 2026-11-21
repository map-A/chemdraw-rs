import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { executeWasmAction } from '../plugin/wasmDispatcher';
import structureMenuData from './data/structureMenu.json';

const STRUCTURE_WASM_MAP: Record<string, string> = {
  'struct.check_structure': 'struct.check_structure',
  'struct.clean_up': 'struct.cleanup',
  'struct.clean_up_biopolymer': 'struct.clean_biopolymer',
  'struct.cleanup_3d': 'struct.conformer_3d',
  'struct.atom_properties': 'struct.atom_properties',
  'struct.bond_properties': 'struct.bond_properties',
  'struct.bracket_properties': 'struct.bracket_properties',
  'struct.expand_label': 'struct.expand_label',
  'struct.contract_label': 'struct.contract_label',
  'struct.toggle_aromatic': 'struct.toggle_aromatic',
  'struct.toggle_hydrogens': 'struct.toggle_hydrogens',
  'struct.structure_perspective': 'struct.structure_perspective',
  'struct.color_by_element': 'struct.color_by_element',
  'struct.expand_generic': 'struct.expand_generic',
  'struct.expand_generic_to_sd': 'struct.expand_generic_to_sd',
  'struct.add_multicenter': 'struct.add_multicenter',
  'struct.add_variable': 'struct.add_variable',
  'struct.r_logic_query': 'struct.r_logic_query',
  'struct.3d_prop_angle': 'struct.3d_prop_angle',
  'struct.3d_prop_dihedral': 'struct.3d_prop_dihedral',
  'struct.3d_prop_distance': 'struct.3d_prop_distance',
  'struct.3d_prop_line': 'struct.3d_prop_line',
  'struct.3d_prop_plane': 'struct.3d_prop_plane',
  'struct.3d_prop_centroid': 'struct.3d_prop_centroid',
  'struct.stereo_clear_all': 'struct.stereo_clear_all',
  'struct.stereo_mark_absolute': 'struct.stereo_mark_absolute',
  'struct.stereo_create_or': 'struct.stereo_create_or',
  'struct.stereo_create_and': 'struct.stereo_create_and',
  'struct.cleanup_reaction': 'struct.cleanup_reaction',
  'struct.augmented_cleanup_reaction': 'struct.augmented_cleanup_reaction',
  'struct.map_reaction_atoms': 'struct.map_reaction_atoms',
  'struct.clear_reaction_map': 'struct.clear_reaction_map',
  'struct.autonumber_reaction': 'struct.autonumber_reaction',
  'struct.clear_reaction_numbers': 'struct.clear_reaction_numbers',
  'struct.name_to_struct': 'struct.name_to_struct',
  'struct.struct_to_name': 'struct.struct_to_name',
  'struct.define_nickname': 'struct.define_nickname',
  'struct.add_to_dictionary': 'struct.add_to_dictionary',
};

export const STRUCTURE_MENU_SLOT_ITEMS: MenuSlotContribution[] = (structureMenuData as MenuSlotItemDef[]).map((item) => {
  const cid = item.commandId || item.id;
  let action: (() => void | Promise<void>) | undefined;
  if (STRUCTURE_WASM_MAP[cid]) {
    const wasmCmd = STRUCTURE_WASM_MAP[cid];
    action = async () => {
      await executeWasmAction(wasmCmd);
    };
  }
  return {
    ...item,
    action,
  };
});
