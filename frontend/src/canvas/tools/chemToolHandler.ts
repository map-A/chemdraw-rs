import { primitiveRegistry } from './primitiveRegistry';
import { getElement } from '@/constants';
import type { ElementSymbol, BondType, Atom, Bond } from '../../types/chem';
import type { ToolContext } from './toolTypes';
import type { StructureTargetDto } from '../../api/modules/documentSession';

export function parseBondType(tool: string): BondType {
  const bKey = tool.startsWith('bond_') ? tool.replace('bond_', '') : tool;
  if (bKey === 'double') return 'Double';
  if (bKey === 'bold_double' || bKey === 'bolddouble') return 'BoldDouble';
  if (bKey === 'dashed_double' || bKey === 'dasheddouble') return 'DashedDouble';
  if (bKey === 'double_dashed' || bKey === 'doubledashed') return 'DoubleDashed';
  if (bKey === 'double_either' || bKey === 'doubleeither') return 'DoubleEither';
  if (bKey === 'triple') return 'Triple';
  if (bKey === 'quadruple') return 'Quadruple';
  if (bKey === 'dative') return 'Dative';
  if (bKey === 'any') return 'Any';
  if (bKey === 'single_or_double') return 'SingleOrDouble';
  if (bKey === 'single_or_aromatic') return 'SingleOrAromatic';
  if (bKey === 'double_or_aromatic') return 'DoubleOrAromatic';
  if (bKey === 'wedge' || bKey === 'wedged') return 'Wedge';
  if (bKey === 'hashed' || bKey === 'hash_parallel' || bKey === 'hashparallel') return 'HashParallel';
  if (bKey === 'hashed_wedged' || bKey === 'hash' || bKey === 'hashedwedged') return 'Hash';
  if (bKey === 'dashed' || bKey === 'hashed_line') return 'HashedLine';
  if (bKey === 'dotted' || bKey === 'hydrogen') return 'Dotted';
  if (bKey === 'bold') return 'Bold';
  if (bKey === 'wavy' || bKey === 'wave') return 'Wavy';
  if (bKey === 'hollow_wedge' || bKey === 'hollowwedge' || bKey === 'hollow_wedged' || bKey === 'hollowwedged') return 'HollowWedge';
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

export function resolveStructureTarget(
  wx: number,
  wy: number,
  ctx: ToolContext
): StructureTargetDto {
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);

  if (hitAtom && hitBond) {
    const currentMol = ctx.store.getMolecule(ctx.targetDocId);
    const a1 = currentMol.atoms.find(a => a.id === hitBond.source);
    const a2 = currentMol.atoms.find(a => a.id === hitBond.target);
    const distAtom = Math.hypot(wx - hitAtom.pos[0], wy - hitAtom.pos[1]);
    let distBond = Infinity;
    if (a1 && a2) {
      const dx = a2.pos[0] - a1.pos[0];
      const dy = a2.pos[1] - a1.pos[1];
      const lenSq = dx * dx + dy * dy;
      if (lenSq > 1e-4) {
        const t = Math.max(0, Math.min(1, ((wx - a1.pos[0]) * dx + (wy - a1.pos[1]) * dy) / lenSq));
        const projX = a1.pos[0] + t * dx;
        const projY = a1.pos[1] + t * dy;
        distBond = Math.hypot(wx - projX, wy - projY);
      }
    }
    // If clearly closer to bond than atom, pick bond; otherwise pick atom
    if (distBond < distAtom - 2) {
      return { type: 'Bond', id: hitBond.id };
    }
    return { type: 'Atom', id: hitAtom.id };
  }

  if (hitBond) {
    return { type: 'Bond', id: hitBond.id };
  }
  if (hitAtom) {
    return { type: 'Atom', id: hitAtom.id };
  }
  return { type: 'BlankSpace', id: [Math.round(wx), Math.round(wy)] };
}

export async function handleStructureToolClick(
  tool: string,
  wx: number,
  wy: number,
  ctx: ToolContext,
  rotationAngle = 0,
  scale = 1.0,
  explicitTarget?: StructureTargetDto
): Promise<void> {
  const target: StructureTargetDto = explicitTarget ?? resolveStructureTarget(wx, wy, ctx);

  if (target.type === 'Bond') {
    const curMol = ctx.store.getMolecule(ctx.targetDocId);
    const existingBond = curMol.bonds.find(b => b.id === target.id);
    if (existingBond) {
      if ((tool === 'bond_hashed_wedged' || tool === 'bond_hash') && existingBond.bond_type === 'Hash') {
        // ChemDraw rule: clicking an existing stereochemical hashed wedge bond flips its wide/narrow direction
        await ctx.store.applyChemTool(
          {
            action: 'ModifyBond',
            payload: { bond_id: target.id, new_bond_type: 'flip' },
          },
          ctx.targetDocId
        );
        ctx.requestRepaint();
        return;
      }
      if ((tool === 'bond_wedged' || tool === 'bond_wedge') && existingBond.bond_type === 'Wedge') {
        // ChemDraw rule: clicking an existing stereochemical wedged bond flips its wide/narrow direction
        await ctx.store.applyChemTool(
          {
            action: 'ModifyBond',
            payload: { bond_id: target.id, new_bond_type: 'flip' },
          },
          ctx.targetDocId
        );
        ctx.requestRepaint();
        return;
      }
      if ((tool === 'bond_hollow_wedge' || tool === 'bond_hollow_wedged') && existingBond.bond_type === 'HollowWedge') {
        // ChemDraw rule: clicking an existing stereochemical hollow wedged bond flips its wide/narrow direction
        await ctx.store.applyChemTool(
          {
            action: 'ModifyBond',
            payload: { bond_id: target.id, new_bond_type: 'flip' },
          },
          ctx.targetDocId
        );
        ctx.requestRepaint();
        return;
      }
      if ((tool === 'bond_wavy' || tool === 'bond_wave') && existingBond.bond_type === 'Wavy') {
        // ChemDraw rule: clicking an existing wavy bond is idempotent
        return;
      }
    }
  }

  const success = await ctx.store.applyStructureTool(tool, target, rotationAngle, scale, ctx.targetDocId);
  if (success) {
    ctx.requestRepaint();
  }
}

export function isStructureTool(tool: string): boolean {
  return (
    tool.startsWith('ring_') ||
    tool.startsWith('chain_') ||
    tool.startsWith('template_') ||
    tool === 'bond_solid' ||
    tool === 'bond_single' ||
    tool === 'bond_dotted' ||
    tool === 'bond_dashed' ||
    tool === 'bond_bold' ||
    tool === 'bond_wedged' ||
    tool === 'bond_wedge' ||
    tool === 'bond_hashed' ||
    tool === 'bond_hashed_wedged' ||
    tool === 'bond_hash' ||
    tool === 'bond_hash_parallel' ||
    tool === 'bond_hashed_line' ||
    tool === 'bond_double' ||
    tool === 'bond_bold_double' ||
    tool === 'bond_dashed_double' ||
    tool === 'bond_double_dashed' ||
    tool === 'bond_double_either' ||
    tool === 'bond_dative' ||
    tool === 'bond_triple' ||
    tool === 'bond_quadruple' ||
    tool === 'bond_any' ||
    tool === 'bond_single_or_double' ||
    tool === 'bond_single_or_aromatic' ||
    tool === 'bond_double_or_aromatic' ||
    tool === 'bond_hollow_wedge' ||
    tool === 'bond_hollow_wedged' ||
    tool === 'bond_wavy' ||
    tool === 'bond_wave'
  );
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
  const currentMol = ctx.store.getMolecule(ctx.targetDocId);
  const existingBond = currentMol.bonds.find((b: Bond) => b.id === hitBondId);
  let bType = parseBondType(tool);

  // ChemDraw canonical behavior: clicking with Solid Bond tool cycles Single -> Double -> Triple -> Single
  if (tool === 'bond_solid' || tool === 'bond_single' || tool === 'bond') {
    if (existingBond) {
      if (existingBond.bond_type === 'Single') {
        bType = 'Double';
      } else if (existingBond.bond_type === 'Double') {
        bType = 'Triple';
      } else {
        bType = 'Single';
      }
    }
  }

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
