import type { SelectionContext } from '../types';
import type { ChemDocumentSnapshot } from './chemSdk';

const ELEMENT_WEIGHTS: Record<string, number> = {
  H: 1.008, C: 12.011, N: 14.007, O: 15.999, F: 18.998,
  P: 30.974, S: 32.06, Cl: 35.45, Br: 79.904, I: 126.90,
  Fe: 55.845, B: 10.81, Si: 28.085, Na: 22.99, K: 39.098
};

/**
 * Extracts topological & geometric context of the currently active ChemDraw document.
 */
export function extractSelectionContext(doc: ChemDocumentSnapshot | null | undefined): SelectionContext {
  if (!doc || !doc.molecule) {
    return {
      hasSelection: false,
      selectedAtomCount: 0,
      selectedBondCount: 0,
      totalAtomCount: 0,
      totalBondCount: 0,
      centroid: [0, 0],
      elementsSummary: {},
      formula: '',
      approxMw: 0,
      description: '当前画布为空，无任何化学分子结构。',
    };
  }

  const mol = doc.molecule;
  const atoms = mol.atoms || [];
  const bonds = mol.bonds || [];
  const selectedIds: Set<number> = doc.selectedAtomIds || new Set();

  const isSelectionActive = selectedIds.size > 0;
  const targetAtoms = isSelectionActive
    ? atoms.filter((a) => selectedIds.has(a.id))
    : atoms;

  if (targetAtoms.length === 0) {
    return {
      hasSelection: false,
      selectedAtomCount: 0,
      selectedBondCount: 0,
      totalAtomCount: atoms.length,
      totalBondCount: bonds.length,
      centroid: [200, 150],
      elementsSummary: {},
      formula: '',
      approxMw: 0,
      description: '画布上未选择任何特定图元。',
    };
  }

  // Calculate centroid & bounding box
  const xs = targetAtoms.map((a) => a.pos[0]);
  const ys = targetAtoms.map((a) => a.pos[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const cx = Math.round(((minX + maxX) / 2) * 10) / 10;
  const cy = Math.round(((minY + maxY) / 2) * 10) / 10;

  // Element counts & formula
  const elemCounts: Record<string, number> = {};
  let mwSum = 0;
  targetAtoms.forEach((a) => {
    elemCounts[a.element] = (elemCounts[a.element] || 0) + 1;
    mwSum += ELEMENT_WEIGHTS[a.element] || 12;
  });

  const formulaParts: string[] = [];
  if (elemCounts['C']) formulaParts.push(`C${elemCounts['C'] > 1 ? elemCounts['C'] : ''}`);
  if (elemCounts['H']) formulaParts.push(`H${elemCounts['H'] > 1 ? elemCounts['H'] : ''}`);
  Object.keys(elemCounts).sort().forEach(el => {
    if (el !== 'C' && el !== 'H') {
      formulaParts.push(`${el}${elemCounts[el] > 1 ? elemCounts[el] : ''}`);
    }
  });
  const formulaStr = formulaParts.join('') || '未知';

  // Selected bonds
  const targetBonds = bonds.filter((b) => {
    if (isSelectionActive) {
      return selectedIds.has(b.source) && selectedIds.has(b.target);
    }
    return true;
  });

  // Heuristic ring / structural pattern recognition
  let structureLabel = '化学分子片段';
  const cCount = elemCounts['C'] || 0;
  const bondCount = targetBonds.length;

  if (cCount === 6 && bondCount === 6 && targetAtoms.length === 6) {
    const hasDouble = targetBonds.filter((b) => b.bond_type === 'Double').length >= 3;
    structureLabel = hasDouble ? '苯环 (Benzene Ring / Phenyl)' : '六元环烷烃 (Cyclohexane)';
  } else if (cCount === 5 && bondCount === 5) {
    structureLabel = '五元环骨架 (Cyclopentane/Cp)';
  } else if (targetAtoms.length === 1) {
    structureLabel = `单一 ${targetAtoms[0].element} 原子 (ID: ${targetAtoms[0].id})`;
  } else if (targetAtoms.length > 1) {
    structureLabel = `包含 ${targetAtoms.length} 个原子的多原子基团/化合物骨架`;
  }

  const desc = isSelectionActive
    ? `用户当前在画布上高亮选中了【${structureLabel}】。\n- 选中原子数: ${targetAtoms.length} 个 (原子 ID: ${targetAtoms.map((a) => a.id).join(', ')})\n- 选中化学键数: ${targetBonds.length} 根\n- 元素成分: ${formulaStr}\n- 几何质心坐标: (${cx}, ${cy})\n- 包围盒跨度: ${(maxX - minX).toFixed(1)} × ${(maxY - minY).toFixed(1)} pt`
    : `用户当前未在画布上单独框选，整张画布共有 ${atoms.length} 个原子，${bonds.length} 根化学键。`;

  return {
    hasSelection: isSelectionActive,
    selectedAtomCount: isSelectionActive ? targetAtoms.length : 0,
    selectedBondCount: isSelectionActive ? targetBonds.length : 0,
    totalAtomCount: atoms.length,
    totalBondCount: bonds.length,
    centroid: [cx, cy],
    elementsSummary: elemCounts,
    formula: formulaStr,
    approxMw: Math.round(mwSum * 100) / 100,
    description: desc,
  };
}
