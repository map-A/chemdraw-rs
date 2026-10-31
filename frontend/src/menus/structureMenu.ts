import type { MenuSlotContribution } from './types';
import { executeWasmAction } from '../plugin/wasmDispatcher';

export const STRUCTURE_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  // 1. Structure Quality & Layout (核心结构整理与校验)
  {
    slot: 'Structure',
    id: 'struct.check_structure',
    commandId: 'struct.check_structure',
    label: 'menu.struct.check_structure',
    shortcut: 'Shift+CmdOrCtrl+K',
    order: 1,
    action: async () => {
      await executeWasmAction('struct.check_structure');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.clean_up',
    commandId: 'struct.clean_up',
    label: 'menu.struct.clean_up',
    shortcut: 'CmdOrCtrl+K',
    order: 2,
    action: async () => {
      await executeWasmAction('struct.cleanup');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.clean_up_biopolymer',
    commandId: 'struct.clean_up_biopolymer',
    label: 'menu.struct.clean_up_biopolymer',
    order: 3,
    action: async () => {
      await executeWasmAction('struct.clean_biopolymer');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.cleanup_3d',
    commandId: 'struct.cleanup_3d',
    label: 'menu.struct.cleanup_3d',
    shortcut: 'Shift+CmdOrCtrl+D',
    order: 4,
    action: async () => {
      await executeWasmAction('struct.conformer_3d');
    },
  },

  {
    slot: 'Structure',
    id: 'struct_sep_1',
    label: '',
    type: 'separator',
    order: 5,
  },

  // 2. Micro Properties (原子、键、括号属性)
  {
    slot: 'Structure',
    id: 'struct.atom_properties',
    commandId: 'struct.atom_properties',
    label: 'menu.struct.atom_properties',
    shortcut: '/',
    order: 10,
    action: async () => {
      await executeWasmAction('struct.atom_properties');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.bond_properties',
    commandId: 'struct.bond_properties',
    label: 'menu.struct.bond_properties',
    order: 11,
    action: async () => {
      await executeWasmAction('struct.bond_properties');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.bracket_properties',
    commandId: 'struct.bracket_properties',
    label: 'menu.struct.bracket_properties',
    order: 12,
    action: async () => {
      await executeWasmAction('struct.bracket_properties');
    },
  },

  {
    slot: 'Structure',
    id: 'struct_sep_2',
    label: '',
    type: 'separator',
    order: 15,
  },

  // 3. Labels & Display (标签收展与显隐显示)
  {
    slot: 'Structure',
    id: 'struct.expand_label',
    commandId: 'struct.expand_label',
    label: 'menu.struct.expand_label',
    order: 20,
    action: async () => {
      await executeWasmAction('struct.expand_label');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.contract_label',
    commandId: 'struct.contract_label',
    label: 'menu.struct.contract_label',
    order: 21,
    action: async () => {
      await executeWasmAction('struct.contract_label');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.toggle_aromatic',
    commandId: 'struct.toggle_aromatic',
    label: 'menu.struct.toggle_aromatic',
    shortcut: 'Alt+CmdOrCtrl+K',
    order: 22,
    action: async () => {
      await executeWasmAction('struct.toggle_aromatic');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.toggle_hydrogens',
    commandId: 'struct.toggle_hydrogens',
    label: 'menu.struct.toggle_hydrogens',
    order: 23,
    action: async () => {
      await executeWasmAction('struct.toggle_hydrogens');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.structure_perspective',
    commandId: 'struct.structure_perspective',
    label: 'menu.struct.structure_perspective',
    shortcut: 'Alt+CmdOrCtrl+S',
    order: 24,
    action: async () => {
      await executeWasmAction('struct.structure_perspective');
    },
  },
  {
    slot: 'Structure',
    id: 'struct.color_by_element',
    commandId: 'struct.color_by_element',
    label: 'menu.struct.color_by_element',
    order: 25,
    action: async () => {
      await executeWasmAction('struct.color_by_element');
    },
  },

  {
    slot: 'Structure',
    id: 'struct_sep_3',
    label: '',
    type: 'separator',
    order: 29,
  },

  // 4. Markush & Attachments Submenu (二级菜单)
  {
    slot: 'Structure',
    path: ['menu.submenu.markush'],
    id: 'struct.expand_generic',
    commandId: 'struct.expand_generic',
    label: 'menu.struct.expand_generic',
    order: 30,
    action: async () => {
      await executeWasmAction('struct.expand_generic');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.markush'],
    id: 'struct.expand_generic_to_sd',
    commandId: 'struct.expand_generic_to_sd',
    label: 'menu.struct.expand_generic_to_sd',
    order: 31,
    action: async () => {
      await executeWasmAction('struct.expand_generic_to_sd');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.markush'],
    id: 'struct.add_multicenter',
    commandId: 'struct.add_multicenter',
    label: 'menu.struct.add_multicenter',
    order: 32,
    action: async () => {
      await executeWasmAction('struct.add_multicenter');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.markush'],
    id: 'struct.add_variable',
    commandId: 'struct.add_variable',
    label: 'menu.struct.add_variable',
    order: 33,
    action: async () => {
      await executeWasmAction('struct.add_variable');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.markush'],
    id: 'struct.r_logic_query',
    commandId: 'struct.r_logic_query',
    label: 'menu.struct.r_logic_query',
    order: 34,
    action: async () => {
      await executeWasmAction('struct.r_logic_query');
    },
  },

  // 5. 3D Property Submenu (二级菜单)
  {
    slot: 'Structure',
    path: ['menu.submenu.add_3d_property'],
    id: 'struct.3d_prop_angle',
    commandId: 'struct.3d_prop_angle',
    label: 'menu.struct.3d_prop_angle',
    order: 40,
    action: async () => {
      await executeWasmAction('struct.3d_prop_angle');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.add_3d_property'],
    id: 'struct.3d_prop_dihedral',
    commandId: 'struct.3d_prop_dihedral',
    label: 'menu.struct.3d_prop_dihedral',
    order: 41,
    action: async () => {
      await executeWasmAction('struct.3d_prop_dihedral');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.add_3d_property'],
    id: 'struct.3d_prop_distance',
    commandId: 'struct.3d_prop_distance',
    label: 'menu.struct.3d_prop_distance',
    order: 42,
    action: async () => {
      await executeWasmAction('struct.3d_prop_distance');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.add_3d_property'],
    id: 'struct.3d_prop_line',
    commandId: 'struct.3d_prop_line',
    label: 'menu.struct.3d_prop_line',
    order: 43,
    action: async () => {
      await executeWasmAction('struct.3d_prop_line');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.add_3d_property'],
    id: 'struct.3d_prop_plane',
    commandId: 'struct.3d_prop_plane',
    label: 'menu.struct.3d_prop_plane',
    order: 44,
    action: async () => {
      await executeWasmAction('struct.3d_prop_plane');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.add_3d_property'],
    id: 'struct.3d_prop_centroid',
    commandId: 'struct.3d_prop_centroid',
    label: 'menu.struct.3d_prop_centroid',
    order: 45,
    action: async () => {
      await executeWasmAction('struct.3d_prop_centroid');
    },
  },

  // 6. Enhanced Stereo Submenu (二级菜单)
  {
    slot: 'Structure',
    path: ['menu.submenu.enhanced_stereo'],
    id: 'struct.stereo_clear_all',
    commandId: 'struct.stereo_clear_all',
    label: 'menu.struct.stereo_clear_all',
    order: 50,
    action: async () => {
      await executeWasmAction('struct.stereo_clear_all');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.enhanced_stereo'],
    id: 'struct.stereo_mark_absolute',
    commandId: 'struct.stereo_mark_absolute',
    label: 'menu.struct.stereo_mark_absolute',
    order: 51,
    action: async () => {
      await executeWasmAction('struct.stereo_mark_absolute');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.enhanced_stereo'],
    id: 'struct.stereo_create_or',
    commandId: 'struct.stereo_create_or',
    label: 'menu.struct.stereo_create_or',
    order: 52,
    action: async () => {
      await executeWasmAction('struct.stereo_create_or');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.enhanced_stereo'],
    id: 'struct.stereo_create_and',
    commandId: 'struct.stereo_create_and',
    label: 'menu.struct.stereo_create_and',
    order: 53,
    action: async () => {
      await executeWasmAction('struct.stereo_create_and');
    },
  },

  // 7. Reaction Submenu (二级菜单：收敛所有反应处理功能)
  {
    slot: 'Structure',
    path: ['menu.submenu.reaction'],
    id: 'struct.cleanup_reaction',
    commandId: 'struct.cleanup_reaction',
    label: 'menu.struct.cleanup_reaction',
    shortcut: 'Shift+CmdOrCtrl+X',
    order: 60,
    action: async () => {
      await executeWasmAction('struct.cleanup_reaction');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.reaction'],
    id: 'struct.augmented_cleanup_reaction',
    commandId: 'struct.augmented_cleanup_reaction',
    label: 'menu.struct.augmented_cleanup_reaction',
    order: 61,
    action: async () => {
      await executeWasmAction('struct.augmented_cleanup_reaction');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.reaction'],
    id: 'struct.map_reaction_atoms',
    commandId: 'struct.map_reaction_atoms',
    label: 'menu.struct.map_reaction_atoms',
    order: 62,
    action: async () => {
      await executeWasmAction('struct.map_reaction_atoms');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.reaction'],
    id: 'struct.clear_reaction_map',
    commandId: 'struct.clear_reaction_map',
    label: 'menu.struct.clear_reaction_map',
    order: 63,
    action: async () => {
      await executeWasmAction('struct.clear_reaction_map');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.reaction'],
    id: 'struct.autonumber_reaction',
    commandId: 'struct.autonumber_reaction',
    label: 'menu.struct.autonumber_reaction',
    order: 64,
    action: async () => {
      await executeWasmAction('struct.autonumber_reaction');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.reaction'],
    id: 'struct.clear_reaction_numbers',
    commandId: 'struct.clear_reaction_numbers',
    label: 'menu.struct.clear_reaction_numbers',
    order: 65,
    action: async () => {
      await executeWasmAction('struct.clear_reaction_numbers');
    },
  },

  // 8. Name & Dictionary Submenu (二级菜单：收敛名称转换与化学词典)
  {
    slot: 'Structure',
    path: ['menu.submenu.name_and_structure'],
    id: 'struct.name_to_struct',
    commandId: 'struct.name_to_struct',
    label: 'menu.struct.name_to_struct',
    shortcut: 'Shift+CmdOrCtrl+N',
    order: 70,
    action: async () => {
      await executeWasmAction('struct.name_to_struct');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.name_and_structure'],
    id: 'struct.struct_to_name',
    commandId: 'struct.struct_to_name',
    label: 'menu.struct.struct_to_name',
    shortcut: 'Alt+CmdOrCtrl+N',
    order: 71,
    action: async () => {
      await executeWasmAction('struct.struct_to_name');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.name_and_structure'],
    id: 'struct.define_nickname',
    commandId: 'struct.define_nickname',
    label: 'menu.struct.define_nickname',
    order: 72,
    action: async () => {
      await executeWasmAction('struct.define_nickname');
    },
  },
  {
    slot: 'Structure',
    path: ['menu.submenu.name_and_structure'],
    id: 'struct.add_to_dictionary',
    commandId: 'struct.add_to_dictionary',
    label: 'menu.struct.add_to_dictionary',
    order: 73,
    action: async () => {
      await executeWasmAction('struct.add_to_dictionary');
    },
  },
];
