import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';

export const OBJECT_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  // Alignment Submenu
  {
    slot: 'Object',
    path: ['Align (对齐)'],
    id: 'object.align_left',
    commandId: 'object.align_left',
    label: '⬅️ Align Left (左对齐)',
    order: 10,
    action: () => {
      documentStore.alignSelected('left');
    },
  },
  {
    slot: 'Object',
    path: ['Align (对齐)'],
    id: 'object.align_right',
    commandId: 'object.align_right',
    label: '➡️ Align Right (右对齐)',
    order: 11,
    action: () => {
      documentStore.alignSelected('right');
    },
  },
  {
    slot: 'Object',
    path: ['Align (对齐)'],
    id: 'object.align_top',
    commandId: 'object.align_top',
    label: '⬆️ Align Top (顶端对齐)',
    order: 12,
    action: () => {
      documentStore.alignSelected('top');
    },
  },
  {
    slot: 'Object',
    path: ['Align (对齐)'],
    id: 'object.align_bottom',
    commandId: 'object.align_bottom',
    label: '⬇️ Align Bottom (底端对齐)',
    order: 13,
    action: () => {
      documentStore.alignSelected('bottom');
    },
  },
  {
    slot: 'Object',
    path: ['Align (对齐)'],
    id: 'object.align_center_x',
    commandId: 'object.align_center_x',
    label: '↔️ 水平居中 (Center X)',
    order: 14,
    action: () => {
      documentStore.alignSelected('center_x');
    },
  },
  {
    slot: 'Object',
    path: ['Align (对齐)'],
    id: 'object.align_center_y',
    commandId: 'object.align_center_y',
    label: '↕️ 垂直居中 (Center Y)',
    order: 15,
    action: () => {
      documentStore.alignSelected('center_y');
    },
  },

  // Distribution Submenu
  {
    slot: 'Object',
    path: ['Distribute (分布)'],
    id: 'object.distribute_h',
    commandId: 'object.distribute_h',
    label: '⬌ 水平等距分布 (Distribute Horizontally)',
    order: 20,
    action: () => {
      documentStore.distributeSelected('horizontal');
    },
  },
  {
    slot: 'Object',
    path: ['Distribute (分布)'],
    id: 'object.distribute_v',
    commandId: 'object.distribute_v',
    label: '⬍ 垂直等距分布 (Distribute Vertically)',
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
    label: '📦 组合选中对象 (Group)',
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
    label: '🔓 取消组合 (Ungroup)',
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
    path: ['几何变换 (Transform)'],
    id: 'object.flip_h',
    commandId: 'object.flip_h',
    label: '🪞 Flip Horizontally (水平翻转)',
    order: 40,
    action: () => {
      documentStore.flipSelected(true);
    },
  },
  {
    slot: 'Object',
    path: ['几何变换 (Transform)'],
    id: 'object.flip_v',
    commandId: 'object.flip_v',
    label: '🪞 Flip Vertically (垂直翻转)',
    order: 41,
    action: () => {
      documentStore.flipSelected(false);
    },
  },
  {
    slot: 'Object',
    path: ['几何变换 (Transform)'],
    id: 'object.rotate_90_cw',
    commandId: 'object.rotate_90_cw',
    label: '↻ 顺时针旋转 90°',
    order: 42,
    action: () => {
      documentStore.rotateSelected(Math.PI / 2);
    },
  },
  {
    slot: 'Object',
    path: ['几何变换 (Transform)'],
    id: 'object.rotate_90_ccw',
    commandId: 'object.rotate_90_ccw',
    label: '↺ 逆时针旋转 90°',
    order: 43,
    action: () => {
      documentStore.rotateSelected(-Math.PI / 2);
    },
  },
  {
    slot: 'Object',
    path: ['几何变换 (Transform)'],
    id: 'object.rotate_180',
    commandId: 'object.rotate_180',
    label: '🔄 旋转 180°',
    order: 44,
    action: () => {
      documentStore.rotateSelected(Math.PI);
    },
  },
];
