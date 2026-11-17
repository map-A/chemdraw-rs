import type { MenuSlotContribution } from './types';
import { executeWasmAction } from '../plugin/wasmDispatcher';

export const OBJECT_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  // 1. Object Settings...
  {
    slot: 'Object',
    id: 'object.settings',
    commandId: 'object.settings',
    label: 'menu.object.settings',
    order: 10,
    action: async () => {
      await executeWasmAction('obj.settings');
    },
  },

  // 2. Apply Object Settings from Submenu (二级菜单)
  {
    slot: 'Object',
    path: ['menu.submenu.apply_settings_from'],
    id: 'object.apply_settings_other',
    commandId: 'object.apply_settings_other',
    label: 'menu.object.apply_settings_other',
    order: 20,
    action: async () => {
      await executeWasmAction('obj.apply_settings_other');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.apply_settings_from'],
    id: 'object.apply_settings_doc',
    commandId: 'object.apply_settings_doc',
    label: 'menu.object.apply_settings_doc',
    order: 21,
    action: async () => {
      await executeWasmAction('obj.apply_settings_doc');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.apply_settings_from'],
    id: 'object.apply_settings_sep_1',
    label: '',
    type: 'separator',
    order: 22,
  },
  {
    slot: 'Object',
    path: ['menu.submenu.apply_settings_from'],
    id: 'object.apply_style_acs',
    commandId: 'object.apply_style_acs',
    label: 'ACS Document 1996',
    order: 23,
    action: async () => {
      await executeWasmAction('file.apply_style_acs');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.apply_settings_from'],
    id: 'object.apply_style_nature',
    commandId: 'object.apply_style_nature',
    label: 'Nature Publishing Group',
    order: 24,
    action: async () => {
      await executeWasmAction('file.apply_style_nature');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.apply_settings_from'],
    id: 'object.apply_style_rsc',
    commandId: 'object.apply_style_rsc',
    label: 'RSC Royal Society of Chemistry',
    order: 25,
    action: async () => {
      await executeWasmAction('file.apply_style_rsc');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.apply_settings_from'],
    id: 'object.apply_style_wiley',
    commandId: 'object.apply_style_wiley',
    label: 'Wiley Standard',
    order: 26,
    action: async () => {
      await executeWasmAction('file.apply_style_wiley');
    },
  },

  // 3. 约束参数设置
  {
    slot: 'Object',
    id: 'object.fixed_parameters_dialog',
    commandId: 'object.fixed_parameters_dialog',
    label: 'menu.object.fixed_parameters_dialog',
    order: 30,
    action: async () => {
      await executeWasmAction('obj.fixed_parameters_dialog');
    },
  },

  // 4. Show Stereochemistry
  {
    slot: 'Object',
    id: 'object.show_stereochemistry',
    commandId: 'object.show_stereochemistry',
    label: 'menu.object.show_stereochemistry',
    order: 32,
    action: async () => {
      await executeWasmAction('obj.show_stereochemistry');
    },
  },

  {
    slot: 'Object',
    id: 'object_sep_1',
    label: '',
    type: 'separator',
    order: 35,
  },

  // 5. Attach Data...
  {
    slot: 'Object',
    id: 'object.attach_data',
    commandId: 'object.attach_data',
    label: 'menu.object.attach_data',
    order: 40,
    action: async () => {
      await executeWasmAction('obj.attach_data');
    },
  },

  // 6. Annotate...
  {
    slot: 'Object',
    id: 'object.annotate',
    commandId: 'object.annotate',
    label: 'menu.object.annotate',
    order: 41,
    action: async () => {
      await executeWasmAction('obj.annotate');
    },
  },

  {
    slot: 'Object',
    id: 'object_sep_2',
    label: '',
    type: 'separator',
    order: 45,
  },

  // 7. Center on Page
  {
    slot: 'Object',
    id: 'object.center_page',
    commandId: 'object.center_page',
    label: 'menu.object.center_page',
    order: 50,
    action: async () => {
      await executeWasmAction('obj.center_page');
    },
  },

  // 8. Align Submenu (二级菜单，直接展示 6 大对齐三级功能)
  {
    slot: 'Object',
    path: ['menu.submenu.align'],
    id: 'object.align_left',
    commandId: 'object.align_left',
    label: 'menu.object.align_left',
    shortcut: 'Alt+Shift+CmdOrCtrl+L',
    order: 60,
    action: async () => {
      await executeWasmAction('obj.align_left');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.align'],
    id: 'object.align_center_x',
    commandId: 'object.align_center_x',
    label: 'menu.object.align_center_x',
    shortcut: 'Alt+Shift+CmdOrCtrl+C',
    order: 61,
    action: async () => {
      await executeWasmAction('obj.align_center_x');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.align'],
    id: 'object.align_right',
    commandId: 'object.align_right',
    label: 'menu.object.align_right',
    shortcut: 'Alt+Shift+CmdOrCtrl+R',
    order: 62,
    action: async () => {
      await executeWasmAction('obj.align_right');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.align'],
    id: 'object.align_sep_1',
    label: '',
    type: 'separator',
    order: 63,
  },
  {
    slot: 'Object',
    path: ['menu.submenu.align'],
    id: 'object.align_top',
    commandId: 'object.align_top',
    label: 'menu.object.align_top',
    shortcut: 'Alt+Shift+CmdOrCtrl+T',
    order: 64,
    action: async () => {
      await executeWasmAction('obj.align_top');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.align'],
    id: 'object.align_center_y',
    commandId: 'object.align_center_y',
    label: 'menu.object.align_center_y',
    shortcut: 'Alt+Shift+CmdOrCtrl+M',
    order: 65,
    action: async () => {
      await executeWasmAction('obj.align_center_y');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.align'],
    id: 'object.align_bottom',
    commandId: 'object.align_bottom',
    label: 'menu.object.align_bottom',
    shortcut: 'Alt+Shift+CmdOrCtrl+B',
    order: 66,
    action: async () => {
      await executeWasmAction('obj.align_bottom');
    },
  },

  // 9. Distribute Submenu (二级菜单)
  {
    slot: 'Object',
    path: ['menu.submenu.distribute'],
    id: 'object.distribute_h',
    commandId: 'object.distribute_h',
    label: 'menu.object.distribute_h',
    shortcut: 'Alt+Shift+CmdOrCtrl+H',
    order: 70,
    action: async () => {
      await executeWasmAction('obj.distribute_h');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.distribute'],
    id: 'object.distribute_v',
    commandId: 'object.distribute_v',
    label: 'menu.object.distribute_v',
    shortcut: 'Alt+Shift+CmdOrCtrl+V',
    order: 71,
    action: async () => {
      await executeWasmAction('obj.distribute_v');
    },
  },

  // 10. Add Frame Submenu (二级菜单)
  {
    slot: 'Object',
    path: ['menu.submenu.add_frame'],
    id: 'object.frame_brackets',
    commandId: 'object.frame_brackets',
    label: 'menu.object.frame_brackets',
    order: 80,
    action: async () => {
      await executeWasmAction('obj.frame_brackets');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.add_frame'],
    id: 'object.frame_parentheses',
    commandId: 'object.frame_parentheses',
    label: 'menu.object.frame_parentheses',
    order: 81,
    action: async () => {
      await executeWasmAction('obj.frame_parentheses');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.add_frame'],
    id: 'object.frame_braces',
    commandId: 'object.frame_braces',
    label: 'menu.object.frame_braces',
    order: 82,
    action: async () => {
      await executeWasmAction('obj.frame_braces');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.add_frame'],
    id: 'object.frame_rect',
    commandId: 'object.frame_rect',
    label: 'menu.object.frame_rect',
    order: 83,
    action: async () => {
      await executeWasmAction('obj.frame_rect');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.add_frame'],
    id: 'object.frame_round_rect',
    commandId: 'object.frame_round_rect',
    label: 'menu.object.frame_round_rect',
    order: 84,
    action: async () => {
      await executeWasmAction('obj.frame_round_rect');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.add_frame'],
    id: 'object.frame_rect_shadow',
    commandId: 'object.frame_rect_shadow',
    label: 'menu.object.frame_rect_shadow',
    order: 85,
    action: async () => {
      await executeWasmAction('obj.frame_rect_shadow');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.add_frame'],
    id: 'object.frame_round_rect_shadow',
    commandId: 'object.frame_round_rect_shadow',
    label: 'menu.object.frame_round_rect_shadow',
    order: 86,
    action: async () => {
      await executeWasmAction('obj.frame_round_rect_shadow');
    },
  },

  {
    slot: 'Object',
    id: 'object_sep_3',
    label: '',
    type: 'separator',
    order: 89,
  },

  // 11. Group (Cmd+G)
  {
    slot: 'Object',
    id: 'object.group',
    commandId: 'object.group',
    label: 'menu.object.group',
    shortcut: 'CmdOrCtrl+G',
    order: 90,
    action: async () => {
      await executeWasmAction('obj.group');
    },
  },

  // 12. Ungroup (Shift+Cmd+G)
  {
    slot: 'Object',
    id: 'object.ungroup',
    commandId: 'object.ungroup',
    label: 'menu.object.ungroup',
    shortcut: 'Shift+CmdOrCtrl+G',
    order: 91,
    action: async () => {
      await executeWasmAction('obj.ungroup');
    },
  },

  // 13. Join (Cmd+J)
  {
    slot: 'Object',
    id: 'object.join',
    commandId: 'object.join',
    label: 'menu.object.join',
    shortcut: 'CmdOrCtrl+J',
    order: 92,
    action: async () => {
      await executeWasmAction('obj.join');
    },
  },

  {
    slot: 'Object',
    id: 'object_sep_4',
    label: '',
    type: 'separator',
    order: 95,
  },

  // 14. Bring to Front (Cmd+[)
  {
    slot: 'Object',
    id: 'object.bring_front',
    commandId: 'object.bring_front',
    label: 'menu.object.bring_front',
    shortcut: 'CmdOrCtrl+[',
    order: 100,
    action: async () => {
      await executeWasmAction('obj.bring_to_front');
    },
  },

  // 15. Send to Back (Cmd+])
  {
    slot: 'Object',
    id: 'object.send_back',
    commandId: 'object.send_back',
    label: 'menu.object.send_back',
    shortcut: 'CmdOrCtrl+]',
    order: 101,
    action: async () => {
      await executeWasmAction('obj.send_to_back');
    },
  },

  // 16. Flatten
  {
    slot: 'Object',
    id: 'object.flatten',
    commandId: 'object.flatten',
    label: 'menu.object.flatten',
    order: 102,
    action: async () => {
      await executeWasmAction('obj.flatten');
    },
  },

  {
    slot: 'Object',
    id: 'object_sep_5',
    label: '',
    type: 'separator',
    order: 105,
  },

  // 17. 翻转二级子菜单 (Flip ▶: 收敛水平翻转、垂直翻转及 180° 翻转)
  {
    slot: 'Object',
    path: ['menu.submenu.flip'],
    id: 'object.flip_h',
    commandId: 'object.flip_h',
    label: 'menu.object.flip_h',
    order: 110,
    action: async () => {
      await executeWasmAction('obj.flip_h');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.flip'],
    id: 'object.flip_v',
    commandId: 'object.flip_v',
    label: 'menu.object.flip_v',
    order: 111,
    action: async () => {
      await executeWasmAction('obj.flip_v');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.flip'],
    id: 'object.flip_sep_1',
    label: '',
    type: 'separator',
    order: 112,
  },
  {
    slot: 'Object',
    path: ['menu.submenu.flip'],
    id: 'object.rotate_180_h',
    commandId: 'object.rotate_180_h',
    label: 'menu.object.rotate_180_h',
    shortcut: 'Shift+CmdOrCtrl+H',
    order: 113,
    action: async () => {
      await executeWasmAction('obj.rotate_180_h');
    },
  },
  {
    slot: 'Object',
    path: ['menu.submenu.flip'],
    id: 'object.rotate_180_v',
    commandId: 'object.rotate_180_v',
    label: 'menu.object.rotate_180_v',
    shortcut: 'Shift+CmdOrCtrl+V',
    order: 114,
    action: async () => {
      await executeWasmAction('obj.rotate_180_v');
    },
  },

  // 18. Rotate... (Cmd+R)
  {
    slot: 'Object',
    id: 'object.rotate_dialog',
    commandId: 'object.rotate_dialog',
    label: 'menu.object.rotate_dialog',
    shortcut: 'CmdOrCtrl+R',
    order: 120,
    action: async () => {
      await executeWasmAction('obj.rotate_dialog');
    },
  },

  // 19. Scale... (Cmd+K)
  {
    slot: 'Object',
    id: 'object.scale_dialog',
    commandId: 'object.scale_dialog',
    label: 'menu.object.scale_dialog',
    order: 121,
    action: async () => {
      await executeWasmAction('obj.scale_dialog');
    },
  },

  // 20. Flatten (拍平 3D 透视坐标)
  {
    slot: 'Object',
    id: 'object.flatten',
    commandId: 'object.flatten',
    label: 'menu.object.flatten',
    order: 125,
    action: async () => {
      const { documentStore } = await import('../store/documentStore');
      const mol = documentStore.getMolecule();
      const targetAtomIds = documentStore.selectedAtomIds.size > 0
        ? Array.from(documentStore.selectedAtomIds)
        : mol.atoms.map(a => a.id);

      const atomsToFlatten = mol.atoms
        .filter(a => targetAtomIds.includes(a.id) && a.pos_z !== undefined && a.pos_z !== null)
        .map(a => ({
          id: a.id,
          prevPos3d: [a.pos[0], a.pos[1], a.pos_z ?? 0] as [number, number, number],
          nextPos2d: [a.pos[0], a.pos[1]] as [number, number],
        }));

      if (atomsToFlatten.length > 0) {
        documentStore.applyTransaction({
          type: 'flatten_atoms',
          atoms: atomsToFlatten,
        });
      }
    },
  },

  // 21. Toggle Perspective (透视虚化开关)
  {
    slot: 'Object',
    id: 'object.toggle_perspective',
    commandId: 'object.toggle_perspective',
    label: 'menu.object.toggle_perspective',
    order: 126,
    action: async () => {
      const { documentStore } = await import('../store/documentStore');
      const mol = documentStore.getMolecule();
      const targetAtomIds = documentStore.selectedAtomIds.size > 0
        ? Array.from(documentStore.selectedAtomIds)
        : mol.atoms.map(a => a.id);
      const targetBondIds = documentStore.selectedBondIds.size > 0
        ? Array.from(documentStore.selectedBondIds)
        : mol.bonds.map(b => b.id);

      const anyActive = mol.atoms.some(a => targetAtomIds.includes(a.id) && a.showPerspective === true);
      const nextShow = !anyActive;

      documentStore.applyTransaction({
        type: 'set_perspective',
        atomIds: targetAtomIds,
        bondIds: targetBondIds,
        prevShow: anyActive,
        nextShow,
      });
    },
  },
];
