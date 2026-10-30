import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';

export const OBJECT_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  // Alignment Submenu
  {
    slot: 'Object',
    path: ['Align'],
    id: 'object.align_left',
    commandId: 'object.align_left',
    label: '⬅️ Align Left',
    order: 10,
    action: () => {
      documentStore.alignSelected('left');
    },
  },
  {
    slot: 'Object',
    path: ['Align'],
    id: 'object.align_right',
    commandId: 'object.align_right',
    label: '➡️ Align Right',
    order: 11,
    action: () => {
      documentStore.alignSelected('right');
    },
  },
  {
    slot: 'Object',
    path: ['Align'],
    id: 'object.align_top',
    commandId: 'object.align_top',
    label: '⬆️ Align Top',
    order: 12,
    action: () => {
      documentStore.alignSelected('top');
    },
  },
  {
    slot: 'Object',
    path: ['Align'],
    id: 'object.align_bottom',
    commandId: 'object.align_bottom',
    label: '⬇️ Align Bottom',
    order: 13,
    action: () => {
      documentStore.alignSelected('bottom');
    },
  },
  {
    slot: 'Object',
    path: ['Align'],
    id: 'object.align_center_x',
    commandId: 'object.align_center_x',
    label: '↔️ Center X',
    order: 14,
    action: () => {
      documentStore.alignSelected('center_x');
    },
  },
  {
    slot: 'Object',
    path: ['Align'],
    id: 'object.align_center_y',
    commandId: 'object.align_center_y',
    label: '↕️ Center Y',
    order: 15,
    action: () => {
      documentStore.alignSelected('center_y');
    },
  },

  // Distribution Submenu
  {
    slot: 'Object',
    path: ['Distribute'],
    id: 'object.distribute_h',
    commandId: 'object.distribute_h',
    label: '⬌ Distribute Horizontally',
    order: 20,
    action: () => {
      documentStore.distributeSelected('horizontal');
    },
  },
  {
    slot: 'Object',
    path: ['Distribute'],
    id: 'object.distribute_v',
    commandId: 'object.distribute_v',
    label: '⬍ Distribute Vertically',
    order: 21,
    action: () => {
      documentStore.distributeSelected('vertical');
    },
  },

  {
    slot: 'Object',
    id: 'object_sep_layer',
    label: '',
    type: 'separator',
    order: 25,
  },

  // Grouping
  {
    slot: 'Object',
    id: 'object.group',
    commandId: 'object.group',
    label: '📦 Group Selection',
    shortcut: 'CmdOrCtrl+G',
    order: 30,
    action: () => {
      documentStore.groupSelected();
    },
  },
  {
    slot: 'Object',
    id: 'object.ungroup',
    commandId: 'object.ungroup',
    label: '🔓 Ungroup Selection',
    shortcut: 'Shift+CmdOrCtrl+G',
    order: 31,
    action: () => {
      documentStore.ungroupSelected();
    },
  },

  {
    slot: 'Object',
    id: 'object_sep_transform',
    label: '',
    type: 'separator',
    order: 35,
  },

  // Transform Submenu
  {
    slot: 'Object',
    path: ['Transform'],
    id: 'object.flip_h',
    commandId: 'object.flip_h',
    label: '🪞 Flip Horizontally',
    order: 40,
    action: () => {
      documentStore.flipSelected(true);
    },
  },
  {
    slot: 'Object',
    path: ['Transform'],
    id: 'object.flip_v',
    commandId: 'object.flip_v',
    label: '🪞 Flip Vertically',
    order: 41,
    action: () => {
      documentStore.flipSelected(false);
    },
  },
  {
    slot: 'Object',
    path: ['Transform'],
    id: 'object.rotate_90_cw',
    commandId: 'object.rotate_90_cw',
    label: '↻ Rotate 90° CW',
    order: 42,
    action: () => {
      documentStore.rotateSelected(Math.PI / 2);
    },
  },
  {
    slot: 'Object',
    path: ['Transform'],
    id: 'object.rotate_90_ccw',
    commandId: 'object.rotate_90_ccw',
    label: '↺ Rotate 90° CCW',
    order: 43,
    action: () => {
      documentStore.rotateSelected(-Math.PI / 2);
    },
  },
  {
    slot: 'Object',
    path: ['Transform'],
    id: 'object.rotate_180',
    commandId: 'object.rotate_180',
    label: '🔄 Rotate 180°',
    order: 44,
    action: () => {
      documentStore.rotateSelected(Math.PI);
    },
  },
];
