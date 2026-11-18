import type { Molecule, Atom } from '../../types/chem';

/**
 * Standard IUPAC maximum normal valence limits matching chemdraw-bridge (core_bridge.rs / writer.rs).
 */
export function getStandardMaxValence(element: string, charge = 0): number {
  switch (element) {
    case 'H':
    case 'F':
    case 'Cl':
    case 'Br':
    case 'I':
      return 1;
    case 'O':
      return charge > 0 ? 3 : 2;
    case 'N':
      return 4;
    case 'C':
      return 4;
    case 'P':
      return 5;
    case 'S':
      return 6;
    default:
      return 8;
  }
}

/**
 * Identify atom IDs with valence abnormalities according to IUPAC / periodic table rules.
 * Aligned with chemdraw-bridge (core_bridge / cdxml writer) valence verification.
 */
export function getWarningAtomIds(mol: Molecule): Set<number> {
  const warningIds = new Set<number>();
  if (!mol.atoms || mol.atoms.length === 0) return warningIds;

  const bondOrderMap = new Map<number, number>();
  for (const b of mol.bonds) {
    const order =
      b.bond_type === 'Double'
        ? 2
        : b.bond_type === 'Triple'
        ? 3
        : b.bond_type === 'Quadruple'
        ? 4
        : 1;
    bondOrderMap.set(b.source, (bondOrderMap.get(b.source) || 0) + order);
    bondOrderMap.set(b.target, (bondOrderMap.get(b.target) || 0) + order);
  }

  for (const a of mol.atoms) {
    if (a.abnormal_valence) {
      warningIds.add(a.id);
      continue;
    }
    const used = bondOrderMap.get(a.id) || 0;
    const maxAllowed = getStandardMaxValence(a.element, a.charge);

    if (used > maxAllowed) {
      warningIds.add(a.id);
    }
  }

  return warningIds;
}

export function renderChemicalWarnings(
  ctx: CanvasRenderingContext2D,
  mol: Molecule,
  atomMap: Map<number, Atom>
): void {
  const warningIds = getWarningAtomIds(mol);
  for (const atomId of warningIds) {
    const a = atomMap.get(atomId);
    if (a) {
      ctx.save();

      // 1. ChemDraw Classic Semi-transparent Red Warning Box
      const boxSize = 24;
      const half = boxSize / 2;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.12)';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 2]);

      ctx.beginPath();
      ctx.roundRect(a.pos[0] - half, a.pos[1] - half, boxSize, boxSize, 4);
      ctx.fill();
      ctx.stroke();

      // 2. Red squiggly underline under atom
      ctx.setLineDash([]);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.5;
      const wy = a.pos[1] + 13;
      const wx = a.pos[0] - 8;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 4, wy - 2.5, wx + 8, wy);
      ctx.quadraticCurveTo(wx + 12, wy + 2.5, wx + 16, wy);
      ctx.stroke();

      // 3. Mini Exclamation Warning Badge
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(a.pos[0] + 10, a.pos[1] - 10, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 6px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('!', a.pos[0] + 10, a.pos[1] - 9.5);

      ctx.restore();
    }
  }
}
