import { addRing } from '@plugins/chem_tools/ui';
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

export async function handleRingToolClick(
  tool: string,
  wx: number,
  wy: number,
  ctx: ToolContext
): Promise<void> {
  let sides = 6;
  let aromatic = false;
  let radius = 42;

  if (tool === 'ring_cyclopropane') { sides = 3; radius = 28; }
  else if (tool === 'ring_cyclobutane') { sides = 4; radius = 32; }
  else if (tool === 'ring_cyclopentane') { sides = 5; radius = 38; }
  else if (tool === 'ring_cyclohexane') { sides = 6; radius = 42; }
  else if (tool === 'ring_benzene') { sides = 6; aromatic = true; radius = 42; }
  else if (tool === 'ring_chair') { sides = 6; radius = 42; }
  else if (tool === 'ring_cycloheptane') { sides = 7; radius = 45; }
  else if (tool === 'ring_cyclooctane') { sides = 8; radius = 48; }
  else if (tool === 'ring_cyclopentadiene') { sides = 5; radius = 38; }

  await addRing([Math.round(wx), Math.round(wy)], sides, aromatic, radius, tool);
  ctx.requestRepaint();
}

export async function handleChargeToolClick(
  tool: string,
  atomId: number,
  wx: number,
  wy: number,
  ctx: ToolContext
): Promise<void> {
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
  ctx.requestRepaint();
}
