import { primitiveRegistry } from './primitiveRegistry';
import { getElement } from '@/constants';
import type { ElementSymbol, BondType, Atom, Bond } from '../../types/chem';
import type { ToolContext } from './toolTypes';

export function parseBondType(tool: string): BondType {
  const bKey = tool.startsWith('bond_') ? tool.replace('bond_', '') : tool;
  if (bKey === 'double') return 'Double';
  if (bKey === 'triple') return 'Triple';
  if (bKey === 'quadruple') return 'Quadruple';
  if (bKey === 'wedge') return 'Wedge';
  if (bKey === 'hash') return 'Hash';
  if (bKey === 'hashed_line') return 'HashedLine';
  if (bKey === 'bold') return 'Bold';
  if (bKey === 'wavy') return 'Wavy';
  if (bKey === 'dative') return 'Dative';
  if (bKey === 'hollow_wedge') return 'HollowWedge';
  return 'Single';
}

/**
 * Universal primitive placement handler.
 * Dispatches to primitiveRegistry without hardcoding ring geometries or plugin internals.
 */
export async function handlePrimitivePlacement(
  primitiveId: string,
  wx: number,
  wy: number,
  ctx: ToolContext,
  rotationAngle = 0,
  scale = 1.0
): Promise<boolean> {
  const placed = await primitiveRegistry.placePrimitive(
    primitiveId,
    [Math.round(wx), Math.round(wy)],
    rotationAngle,
    scale
  );
  if (placed) {
    ctx.requestRepaint();
    return true;
  }
  return false;
}

export async function handleStructureToolClick(
  tool: string,
  wx: number,
  wy: number,
  ctx: ToolContext,
  rotationAngle = 0,
  scale = 1.0
): Promise<void> {
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = !hitAtom ? ctx.findBondNear(wx, wy) : null;

  let target: { type: 'BlankSpace'; id: [number, number] } | { type: 'Atom'; id: number } | { type: 'Bond'; id: number };

  if (hitBond) {
    target = { type: 'Bond', id: hitBond.id };
  } else if (hitAtom) {
    target = { type: 'Atom', id: hitAtom.id };
  } else {
    target = { type: 'BlankSpace', id: [Math.round(wx), Math.round(wy)] };
  }

  const success = await ctx.store.applyStructureTool(tool, target, rotationAngle, scale, ctx.targetDocId);
  if (success) {
    ctx.requestRepaint();
  }
}

export function isStructureTool(tool: string): boolean {
  return tool.startsWith('ring_') || tool.startsWith('chain_') || tool.startsWith('template_');
}

export const handleRingToolClick = handleStructureToolClick;

export async function handleChargeToolClick(
  tool: string,
  atomId: number,
  wx: number,
  wy: number,
  ctx: ToolContext
): Promise<void> {
  // Map tool to backend SymbolType: 'charge_plus', 'charge_minus', 'radical', 'lone_pair', 'delta_plus', 'delta_minus'
  let symbolType = tool;
  if (tool.startsWith('symbol_')) {
    symbolType = tool.replace('symbol_', '');
  }

  const success = await ctx.store.applyChemTool(
    {
      action: 'ApplySymbol',
      payload: {
        atom_id: atomId,
        symbol_type: symbolType,
      },
    },
    ctx.targetDocId
  );

  if (!success) {
    const handled = await ctx.store.applyToolActionWithBackend(
      tool,
      [wx, wy],
      atomId,
      undefined,
      undefined,
      ctx.targetDocId
    );

    if (!handled) {
      const mol = ctx.store.getMolecule(ctx.targetDocId);
      const updated = mol.atoms.map((a: Atom) => {
        if (a.id !== atomId) return a;
        if (tool === 'charge_plus') return { ...a, charge: a.charge + 1 };
        if (tool === 'charge_minus') return { ...a, charge: a.charge - 1 };
        if (tool === 'delta_plus') {
          return {
            ...a,
            partial_charge: a.partial_charge === 'delta_plus' ? undefined : ('delta_plus' as const),
          };
        }
        if (tool === 'delta_minus') {
          return {
            ...a,
            partial_charge: a.partial_charge === 'delta_minus' ? undefined : ('delta_minus' as const),
          };
        }
        if (tool === 'radical') {
          return { ...a, has_radical: !a.has_radical };
        }
        if (tool === 'lone_pair') {
          return { ...a, has_lone_pair: !a.has_lone_pair };
        }
        return a;
      });
      ctx.store.setMolecule({ ...mol, atoms: updated }, true, ctx.targetDocId);
    }
  }
  ctx.requestRepaint();
}

export async function handleAtomToolClick(
  tool: string,
  hitAtomId: number | undefined,
  wx: number,
  wy: number,
  ctx: ToolContext
): Promise<void> {
  const handled = await ctx.store.applyToolActionWithBackend(
    tool,
    [Math.round(wx), Math.round(wy)],
    hitAtomId,
    undefined,
    undefined,
    ctx.targetDocId
  );

  if (!handled) {
    const raw = tool.replace('atom_', '');
    const elem = (getElement(raw)?.symbol ||
      (raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase())) as ElementSymbol;

    if (hitAtomId != null) {
      const mol = ctx.store.getMolecule(ctx.targetDocId);
      const updated = mol.atoms.map((a: Atom) => (a.id === hitAtomId ? { ...a, element: elem } : a));
      ctx.store.setMolecule({ ...mol, atoms: updated }, true, ctx.targetDocId);
    } else {
      ctx.store.addAtom(elem, [Math.round(wx), Math.round(wy)], ctx.targetDocId);
    }
  }
  ctx.requestRepaint();
}

export async function handleBondToolClick(
  tool: string,
  hitBondId: number,
  wx: number,
  wy: number,
  ctx: ToolContext
): Promise<void> {
  const bType = parseBondType(tool);
  const success = await ctx.store.applyChemTool(
    {
      action: 'ModifyBond',
      payload: {
        bond_id: hitBondId,
        new_bond_type: bType,
      },
    },
    ctx.targetDocId
  );

  if (!success) {
    const handled = await ctx.store.applyToolActionWithBackend(
      tool,
      [wx, wy],
      undefined,
      hitBondId,
      undefined,
      ctx.targetDocId
    );
    if (!handled) {
      const mol = ctx.store.getMolecule(ctx.targetDocId);
      const updated = mol.bonds.map((b: Bond) => (b.id === hitBondId ? { ...b, bond_type: bType } : b));
      ctx.store.setMolecule({ ...mol, bonds: updated }, true, ctx.targetDocId);
    }
  }
  ctx.requestRepaint();
}
