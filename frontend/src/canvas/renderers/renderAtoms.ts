import type { Atom } from '../../types/chem';
import { getElementColor } from '@/constants';
import { renderGenericNodes, type Generic2DNode } from './renderGenericGraph';

export const ELEMENT_COLORS: Partial<Record<string, string>> = {
  H: '#64748b',
  C: '#0f172a',
  N: '#2563eb',
  O: '#dc2626',
  F: '#16a34a',
  P: '#ea580c',
  S: '#d97706',
  Cl: '#16a34a',
  Br: '#991b1b',
  I: '#9333ea',
  B: '#db2777',
  Si: '#475569',
  Fe: '#b45309',
  Zn: '#0284c7',
};

export interface RenderAtomsOptions {
  atoms: Atom[];
  selectedAtomIds: Set<number>;
  hoveredAtomId?: number | null;
  atomDegreeMap: Map<number, number>;
  zoom: number;
  isWgpuActive: boolean;
  defaultFont: { family?: string; size?: number; bold?: boolean; italic?: boolean };
  defaultColor?: string;
  viewBounds: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
}

/**
 * Compiles domain chemical atoms into generic 2D graph nodes.
 */
export function compileAtomsToGenericNodes(
  atoms: Atom[],
  selectedAtomIds: Set<number>,
  hoveredAtomId: number | null | undefined,
  atomDegreeMap: Map<number, number>,
  zoom: number,
  defaultFont: { family?: string; size?: number; bold?: boolean; italic?: boolean },
  defaultColor?: string
): Generic2DNode[] {
  const isUltraLarge = atoms.length > 2000;
  const skipLabels = isUltraLarge && zoom < 0.4;
  const nodes: Generic2DNode[] = [];

  for (const atom of atoms) {
    const isSelected = selectedAtomIds.has(atom.id);
    const isHovered = hoveredAtomId === atom.id;
    const connectedBonds = atomDegreeMap.get(atom.id) || 0;
    const isIsolated = connectedBonds === 0;

    const showLabel =
      (atom.element !== 'C' ||
        atom.charge !== 0 ||
        isIsolated ||
        atom.custom_label ||
        atom.partial_charge ||
        atom.has_radical ||
        atom.has_lone_pair) &&
      !skipLabels;

    let label: string | undefined = undefined;
    let subLabel: string | undefined = undefined;

    if (showLabel) {
      label = atom.custom_label || atom.element;
      let suffix = '';
      if (atom.charge === 1) suffix += '+';
      else if (atom.charge === -1) suffix += '−';
      else if (atom.charge > 1) suffix += `+${atom.charge}`;
      else if (atom.charge < -1) suffix += `−${Math.abs(atom.charge)}`;
      if (atom.partial_charge === 'delta_plus') suffix += ' δ+';
      else if (atom.partial_charge === 'delta_minus') suffix += ' δ−';
      if (atom.has_radical) suffix += ' •';
      if (atom.has_lone_pair) suffix += ' :';
      subLabel = suffix;
    }

    const fontFam = atom.fontFamily || defaultFont.family || 'Arial';
    const fontSize = atom.fontSize || defaultFont.size || 14;
    const fontBold = defaultFont.bold ? 'bold ' : 'normal ';
    const fontItalic = defaultFont.italic ? 'italic ' : 'normal ';
    const font = `${fontItalic}${fontBold}${fontSize}px ${fontFam}, -apple-system, sans-serif`;

    const color =
      atom.color ||
      ELEMENT_COLORS[atom.element] ||
      getElementColor(atom.element) ||
      defaultColor ||
      '#0f172a';

    nodes.push({
      id: atom.id,
      pos: atom.pos,
      radius: showLabel ? 11 : 3,
      label,
      subLabel,
      color,
      textColor: color,
      font,
      cutoutBg: true,
      isSelected,
      isHovered,
    });
  }

  return nodes;
}

export function renderAtoms(
  ctx: CanvasRenderingContext2D,
  options: RenderAtomsOptions
): void {
  const nodes = compileAtomsToGenericNodes(
    options.atoms,
    options.selectedAtomIds,
    options.hoveredAtomId,
    options.atomDegreeMap,
    options.zoom,
    options.defaultFont,
    options.defaultColor
  );
  renderGenericNodes(ctx, nodes, options.viewBounds, options.isWgpuActive);
}
