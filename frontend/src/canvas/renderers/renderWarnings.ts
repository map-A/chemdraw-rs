import type { Molecule, Atom } from '../../types/chem';
import { analyzeChemicalWarnings } from './chemicalWarnings';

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
}
