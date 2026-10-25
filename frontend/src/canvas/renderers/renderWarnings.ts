import type { Molecule, Atom } from '../../types/chem';
import { analyzeChemicalWarnings } from '@plugins/structure/ui/chemicalWarnings';

export function renderChemicalWarnings(
  ctx: CanvasRenderingContext2D,
  mol: Molecule,
  atomMap: Map<number, Atom>
): void {
  const warnings = analyzeChemicalWarnings(mol);
  for (const warn of warnings) {
    if (warn.atomId != null) {
      const a = atomMap.get(warn.atomId);
      if (a) {
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.6;
        // Red squiggly underline under atom
        const wy = a.pos[1] + 12;
        const wx = a.pos[0] - 8;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.quadraticCurveTo(wx + 4, wy - 3, wx + 8, wy);
        ctx.quadraticCurveTo(wx + 12, wy + 3, wx + 16, wy);
        ctx.stroke();

        // Warning badge dot
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(a.pos[0] + 10, a.pos[1] - 10, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }
}
