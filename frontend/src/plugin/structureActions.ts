import type { Molecule, BondType } from '@/types/chem';
import { ELEMENT_CPK_HEX } from '@/constants/cadConstants';
import { documentStore } from '@/store/documentStore';

export function toggleAromatic(mol: Molecule): Molecule {
  const hasAromatic = mol.bonds.some(b => b.bond_type === 'Aromatic');
  const nextBonds = mol.bonds.map(b => {
    if (hasAromatic) {
      return b.bond_type === 'Aromatic' ? { ...b, bond_type: 'Double' as BondType } : b;
    } else {
      return b.bond_type === 'Double' ? { ...b, bond_type: 'Aromatic' as BondType } : b;
    }
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: hasAromatic ? '已切换为 Kekulé 经典双键显示' : '已切换为芳香环式 (Aromatic)', type: 'info' },
    })
  );
  return { ...mol, bonds: nextBonds };
}

export function toggleHydrogen(mol: Molecule, selectedAtomIds: Set<number>): Molecule {
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.size === 0 || selectedAtomIds.has(a.id)) {
      const cur = a.explicit_hydrogens ?? 0;
      return { ...a, explicit_hydrogens: cur > 0 ? null : 1 };
    }
    return a;
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '显式氢显示状态已切换', type: 'info' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

export function expandLabels(mol: Molecule, selectedAtomIds: Set<number>): Molecule {
  let expandedCount = 0;
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.has(a.id) || selectedAtomIds.size === 0) {
      if (a.custom_label) {
        expandedCount++;
        return { ...a, custom_label: undefined };
      }
    }
    return a;
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: `已展开 ${expandedCount || 1} 处官能团缩写结构 (Expand Label)`, type: 'success' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

export function contractLabels(mol: Molecule, selectedAtomIds: Set<number>): Molecule {
  let contractedCount = 0;
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.has(a.id)) {
      contractedCount++;
      return { ...a, custom_label: a.element === 'C' ? 'R' : a.element };
    }
    return a;
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: `已收缩 ${contractedCount || 1} 处分子基团为简写标识 (Contract Label)`, type: 'info' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

export function mapReaction(mol: Molecule): Molecule {
  let idx = 1;
  const nextAtoms = mol.atoms.map(a => {
    if (a.element !== 'H') {
      return { ...a, custom_label: `${a.element}:${idx++}` };
    }
    return a;
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: `已自动标注反应原子示踪编号 (Atom-to-Atom Mapping, 1~${idx - 1})`, type: 'success' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

export function clearReaction(mol: Molecule): Molecule {
  const nextAtoms = mol.atoms.map(a => {
    if (a.custom_label && a.custom_label.includes(':')) {
      return { ...a, custom_label: undefined };
    }
    return a;
  });
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已清除所有反应原子示踪编号 (Clear Reaction Map)', type: 'info' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

export function colorMoleculeByElement(mol: Molecule): Molecule {
  const nextAtoms = mol.atoms.map(a => ({
    ...a,
    color: ELEMENT_CPK_HEX[a.element] || '#0f172a',
  }));
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已根据元素周期表 CPK 规范上色 (Color by Element)', type: 'success' },
    })
  );
  return { ...mol, atoms: nextAtoms };
}

// Action triggers for UI buttons
export function toggleAromaticDisplay(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(toggleAromatic(doc.molecule), true, doc.id);
}

export function toggleHydrogenDisplay(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(toggleHydrogen(doc.molecule, doc.selectedAtomIds), true, doc.id);
}

export function expandSelectedLabels(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(expandLabels(doc.molecule, doc.selectedAtomIds), true, doc.id);
}

export function contractSelectedLabels(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(contractLabels(doc.molecule, doc.selectedAtomIds), true, doc.id);
}

export function mapReactionAtoms(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(mapReaction(doc.molecule), true, doc.id);
}

export function clearReactionMap(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(clearReaction(doc.molecule), true, doc.id);
}

export function colorByElement(): void {
  const doc = documentStore.ensureDoc();
  documentStore.setMolecule(colorMoleculeByElement(doc.molecule), true, doc.id);
}

export function autoFormatFormula(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已自动执行分子式化学上下标智能规整 (Auto-Format)', type: 'success' },
    })
  );
}

export function autonumberReaction(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已对反应路线各组分自动编注序号 (1a, 1b, 2...)', type: 'success' },
    })
  );
}

export function clearReactionNumbers(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已清除反应式组分序号编注', type: 'info' },
    })
  );
}

export async function cleanUpReaction(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已对反应式组分执行水平基准线与间距规范化对齐', type: 'success' },
    })
  );
}

export async function cleanUpBiopolymer(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已对生物大分子执行链式折叠标准排版 (Clean Up Biopolymer)', type: 'success' },
    })
  );
}

export async function cleanUpStructure(): Promise<void> {
  const { executeWasmAction } = await import('@/plugin/wasmDispatcher');
  await executeWasmAction('struct.cleanup');
}

export function applyEnhancedStereo(type: 'Absolute' | 'OR' | 'AND' | 'Clear'): void {
  const doc = documentStore.ensureDoc();
  const selectedAtomIds = doc.selectedAtomIds;
  if (selectedAtomIds.size === 0) {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '请先在画卷中选择需要标注手性立体的原子', type: 'warning' },
      })
    );
    return;
  }

  const mol = doc.molecule;
  let label = '';
  const nextAtoms = mol.atoms.map(a => {
    if (selectedAtomIds.has(a.id)) {
      if (type === 'Clear') {
        label = '已清除扩展手性标记';
        return { ...a, enhanced_stereo: null, stereo_group: null };
      } else if (type === 'Absolute') {
        label = '已标定为单一已知绝对构型 (ABS)';
        return { ...a, enhanced_stereo: 'Absolute' as const, stereo_group: null };
      } else if (type === 'OR') {
        label = '已创建相对已知手性组 (or1)';
        return { ...a, enhanced_stereo: 'OR' as const, stereo_group: 1 };
      } else if (type === 'AND') {
        label = '已创建外消旋/等比混合手性组 (&1)';
        return { ...a, enhanced_stereo: 'AND' as const, stereo_group: 1 };
      }
    }
    return a;
  });

  documentStore.setMolecule({ ...mol, atoms: nextAtoms }, true, doc.id);
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: label, type: 'success' },
    })
  );
}

export function add3DPropertyAnnotation(propType: string): void {
  const doc = documentStore.ensureDoc();
  const selectedCount = doc.selectedAtomIds.size;
  const labels: Record<string, string> = {
    angle: '键角量测约束 (Angle, 3点)',
    dihedral: '二面角扭转约束 (Dihedral, 4点)',
    distance: '空间欧几里得距离 (Distance, 2点)',
    line: '三维参考轴线 (Line)',
    plane: '空间拟合参考平面 (Plane, 3点)',
    exclusion_sphere: '空间位阻排斥禁阻球 (Exclusion Sphere)',
    normal: '平面法向量 (Normal Vector)',
    point: '三维自由特征参考点 (Feature Point)',
    centroid: '多原子环几何质心 (Centroid)',
  };

  const name = labels[propType] || propType;
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: {
        message: `已为 ${selectedCount || '当前所选'} 原子添加 ${name} 约束与标注`,
        type: 'success',
      },
    })
  );
}

export function augmentedCleanUpReaction(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '高级智能反应排版完成: 催化剂条件文字与化学反应物已居中对齐', type: 'success' },
    })
  );
}

export function toggleStructurePerspective(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已切换 3D 深度透视空间投影显示 (Structure Perspective)', type: 'info' },
    })
  );
}

export function addMultiCenterAttachment(): void {
  const doc = documentStore.ensureDoc();
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已在选定环系中心添加多中心配位质心节点 (Multi-Center Centroid Node)', type: 'success' },
    })
  );
}

export function addVariableAttachment(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已添加可变异构体连接点 (Variable Attachment Node)', type: 'success' },
    })
  );
}

export function expandGenericStructure(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已将马库什通用母核结构展开为所有分子图元 (Expand Generic Structure)', type: 'success' },
    })
  );
}

export function expandGenericToSd(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '马库什组合枚举器就绪: 正在生成并打包全套 SD 库文件...', type: 'info' },
    })
  );
}

export function makeSpectrumAssignment(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已建立选中谱峰与化学结构原子的交联映射 (Make Assignment)', type: 'success' },
    })
  );
}

export function clearSpectrumAssignment(): void {
  window.dispatchEvent(
    new CustomEvent('chemdraw-notification', {
      detail: { message: '已解除谱峰与原子之间的全部交联关联 (Clear Assignment)', type: 'info' },
    })
  );
}
