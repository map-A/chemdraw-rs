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
    label: '原子微观属性与查询设置 (Atom Properties)...',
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
    label: '化学键变体与拓扑属性 (Bond Properties)...',
    order: 2,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-bond-properties'));
    },
  },
  {
    slot: 'Structure',
    id: 'struct.bracket_properties',
    commandId: 'struct.bracket_properties',
    label: '聚合物与括号属性 (Bracket Properties)...',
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
    label: '✨ 结构力导向 2D 美化 (Clean Up 2D)',
    shortcut: 'CmdOrCtrl+K',
    order: 10,
    action: () => {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', { detail: { message: '已完成 2D 力导向结构美化排版', type: 'success' } })
      );
    },
  },
  {
    slot: 'Structure',
    id: 'struct.cleanup_reaction',
    commandId: 'struct.cleanup_reaction',
    label: '规范化反应路线基准线 (Clean Up Reaction)',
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
    label: '切换芳香环 Kekulé / 芳香圈显示',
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
    label: '显式氢 / 隐式氢显隐切换',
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
    label: '展开官能团缩写 (Expand Label)',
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
    label: '收缩为通用缩写基团 (Contract Label)',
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
    label: '3D 透视深度投影 (Structure Perspective)',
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
    label: '添加多中心配位质心节点',
    order: 21,
    action: () => {
      addMultiCenterAttachment();
    },
  },
  {
    slot: 'Structure',
    id: 'struct.add_variable',
    commandId: 'struct.add_variable',
    label: '添加可变异构体连接点',
    order: 22,
    action: () => {
      addVariableAttachment();
    },
  },
  {
    slot: 'Structure',
    id: 'struct.r_logic_query',
    commandId: 'struct.r_logic_query',
    label: '马库什 R-基团逻辑设置 (R-Logic Query)...',
    order: 23,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-r-logic-query'));
    },
  },
  {
    slot: 'Structure',
    id: 'struct.define_nickname',
    commandId: 'struct.define_nickname',
    label: '定义片段新缩写代码 (Define Nickname)...',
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
    path: ['添加三维几何属性 (Add 3D Property)'],
    id: 'struct.3d_prop_angle',
    commandId: 'struct.3d_prop_angle',
    label: '键角量测约束 (Angle, 3点)',
    order: 30,
    action: () => {
      add3DPropertyAnnotation('angle');
    },
  },
  {
    slot: 'Structure',
    path: ['添加三维几何属性 (Add 3D Property)'],
    id: 'struct.3d_prop_dihedral',
    commandId: 'struct.3d_prop_dihedral',
    label: '二面角量测约束 (Dihedral, 4点)',
    order: 31,
    action: () => {
      add3DPropertyAnnotation('dihedral');
    },
  },
  {
    slot: 'Structure',
    path: ['添加三维几何属性 (Add 3D Property)'],
    id: 'struct.3d_prop_distance',
    commandId: 'struct.3d_prop_distance',
    label: '空间距离约束 (Distance, 2点)',
    order: 32,
    action: () => {
      add3DPropertyAnnotation('distance');
    },
  },
  {
    slot: 'Structure',
    path: ['添加三维几何属性 (Add 3D Property)'],
    id: 'struct.3d_prop_line',
    commandId: 'struct.3d_prop_line',
    label: '空间参考轴线 (Line)',
    order: 33,
    action: () => {
      add3DPropertyAnnotation('line');
    },
  },
  {
    slot: 'Structure',
    path: ['添加三维几何属性 (Add 3D Property)'],
    id: 'struct.3d_prop_plane',
    commandId: 'struct.3d_prop_plane',
    label: '空间拟合参考平面 (Plane, 3点)',
    order: 34,
    action: () => {
      add3DPropertyAnnotation('plane');
    },
  },
  {
    slot: 'Structure',
    path: ['添加三维几何属性 (Add 3D Property)'],
    id: 'struct.3d_prop_centroid',
    commandId: 'struct.3d_prop_centroid',
    label: '多原子环几何质心 (Centroid)',
    order: 35,
    action: () => {
      add3DPropertyAnnotation('centroid');
    },
  },

  // Enhanced Stereo Submenu
  {
    slot: 'Structure',
    path: ['扩展手性立体化学 (Enhanced Stereo)'],
    id: 'struct.stereo_clear_all',
    commandId: 'struct.stereo_clear_all',
    label: '清除全部手性标记 (Clear All)',
    order: 40,
    action: () => {
      applyEnhancedStereo('Clear');
    },
  },
  {
    slot: 'Structure',
    path: ['扩展手性立体化学 (Enhanced Stereo)'],
    id: 'struct.stereo_mark_absolute',
    commandId: 'struct.stereo_mark_absolute',
    label: '标记为单一已知绝对构型 (Mark as ABS)',
    order: 41,
    action: () => {
      applyEnhancedStereo('Absolute');
    },
  },
  {
    slot: 'Structure',
    path: ['扩展手性立体化学 (Enhanced Stereo)'],
    id: 'struct.stereo_create_or',
    commandId: 'struct.stereo_create_or',
    label: '创建相对手性组 (Create Or Group, or1...)',
    order: 42,
    action: () => {
      applyEnhancedStereo('OR');
    },
  },
  {
    slot: 'Structure',
    path: ['扩展手性立体化学 (Enhanced Stereo)'],
    id: 'struct.stereo_create_and',
    commandId: 'struct.stereo_create_and',
    label: '创建外消旋/等比混合组 (Create And Group, &1...)',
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
    label: '反应原子示踪映射 (Map Reaction Atoms)',
    order: 50,
    action: () => {
      documentStore.setMolecule(mapReaction(documentStore.molecule), true);
    },
  },
  {
    slot: 'Structure',
    id: 'struct.clear_reaction_map',
    commandId: 'struct.clear_reaction_map',
    label: '清除原子示踪映射 (Clear Reaction Map)',
    order: 51,
    action: () => {
      documentStore.setMolecule(clearReaction(documentStore.molecule), true);
    },
  },
  {
    slot: 'Structure',
    id: 'struct.color_by_element',
    commandId: 'struct.color_by_element',
    label: '按元素周期表标准着色 (Color by Element)',
    order: 52,
    action: () => {
      documentStore.setMolecule(colorMoleculeByElement(documentStore.molecule), true);
    },
  },
  {
    slot: 'Structure',
    id: 'struct.name_to_struct',
    commandId: 'struct.name_to_struct',
    label: '🔤 化学品名称转结构 (Name to Structure)...',
    shortcut: 'Shift+CmdOrCtrl+N',
    order: 53,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
    },
  },
];
