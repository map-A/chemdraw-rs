import type { Atom, Bond } from '../../types/chem';
import {
  renderGenericEdges,
  type Generic2DEdge,
  type GenericEdgeLineStyle,
} from './renderGenericGraph';
import { computeDepthRange, calculateDepthFadedColor } from './depthPerspective';
import { MolTopology, type TopologyAtom, type TopologyBond } from '../cdxml/cdxmlRenderer';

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

  const topoAtoms: TopologyAtom[] = atoms.map((a) => ({
    id: a.id,
    pos: a.pos,
    hasLabel: a.element !== 'C' || !!a.custom_label || a.charge !== 0,
    element: a.element,
  }));
  const topoBonds: TopologyBond[] = bonds.map((b) => ({
    id: b.id,
    source: b.source,
    target: b.target,
    doublePosition: b.double_position as ('Center' | 'Left' | 'Right' | undefined),
  }));
  const topo = new MolTopology(topoAtoms, topoBonds);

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

    let dPos: 'Left' | 'Right' | 'Center' | undefined = bond.double_position as ('Left' | 'Right' | 'Center' | undefined);
    if (!dPos && bond.bond_type === 'Double') {
      const srcTopo = topo.getAtom(bond.source);
      const tgtTopo = topo.getAtom(bond.target);
      if (srcTopo && tgtTopo) {
        const layout = topo.computeDoubleBondLayout(
          { id: bond.id, source: bond.source, target: bond.target },
          srcTopo,
          tgtTopo,
          a1.pos[0],
          a1.pos[1],
          a2.pos[0],
          a2.pos[1]
        );
        if (layout.type === 'Centered') {
          dPos = 'Center';
        } else if (layout.sign > 0) {
          dPos = 'Left';
        } else {
          dPos = 'Right';
        }
      }
    }

    edges.push({
      id: bond.id,
      p1: a1.pos,
      p2: a2.pos,
      style: mapBondTypeToLineStyle(bond.bond_type),
      color: bondColor,
      doublePosition: dPos,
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
