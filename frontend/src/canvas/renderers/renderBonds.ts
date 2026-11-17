import type { Atom, Bond } from '../../types/chem';
import {
  renderGenericEdges,
  type Generic2DEdge,
  type GenericEdgeLineStyle,
} from './renderGenericGraph';
import { computeDepthRange, calculateDepthFadedColor } from './depthPerspective';

export interface RenderBondsOptions {
  bonds: Bond[];
  atomMap: Map<number, Atom>;
  selectedBondIds: Set<number>;
  hoveredBondId?: number | null;
  viewBounds: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
}

export function mapBondTypeToLineStyle(bType?: string): GenericEdgeLineStyle {
  switch (bType) {
    case 'Double': return 'double';
    case 'Triple': return 'triple';
    case 'Quadruple': return 'quadruple';
    case 'Wedge': return 'wedge';
    case 'Hash': return 'hash';
    case 'HashedLine': return 'hashed_line';
    case 'Bold': return 'bold';
    case 'Wavy': return 'wavy';
    case 'Dative': return 'dative';
    case 'HollowWedge': return 'hollow_wedge';
    case 'Aromatic': return 'aromatic';
    default: return 'solid';
  }
}

/**
 * Compiles domain chemical bonds into generic 2D graph edges.
 */
export function compileBondsToGenericEdges(
  bonds: Bond[],
  atomMap: Map<number, Atom>,
  selectedBondIds: Set<number>,
  hoveredBondId?: number | null
): Generic2DEdge[] {
  const edges: Generic2DEdge[] = [];
  const atoms = Array.from(atomMap.values());
  const depthRange = computeDepthRange(atoms);

  for (const bond of bonds) {
    const a1 = atomMap.get(bond.source);
    const a2 = atomMap.get(bond.target);
    if (!a1 || !a2) continue;

    let bondColor = bond.color;
    if (depthRange.hasDepth && (bond.showPerspective ?? true)) {
      const z1 = a1.pos_z ?? 0;
      const z2 = a2.pos_z ?? 0;
      const midZ = (z1 + z2) / 2;
      bondColor = calculateDepthFadedColor(bondColor || '#0f172a', midZ, depthRange.minZ, depthRange.maxZ);
    }

    edges.push({
      id: bond.id,
      p1: a1.pos,
      p2: a2.pos,
      style: mapBondTypeToLineStyle(bond.bond_type),
      color: bondColor,
      doublePosition: bond.double_position || undefined,
      isSelected: selectedBondIds.has(bond.id),
      isHovered: hoveredBondId === bond.id,
    });
  }
  return edges;
}

export function renderBonds2DFallback(
  ctx: CanvasRenderingContext2D,
  options: RenderBondsOptions
): void {
  const edges = compileBondsToGenericEdges(
    options.bonds,
    options.atomMap,
    options.selectedBondIds,
    options.hoveredBondId
  );
  renderGenericEdges(ctx, edges, options.viewBounds);
}
