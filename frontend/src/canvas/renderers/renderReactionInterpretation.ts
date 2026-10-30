import { t } from '../../i18n';
import type { Molecule } from '../../types/chem';

export function renderReactionInterpretation(
  ctx: CanvasRenderingContext2D,
  mol: Molecule
): void {
  const arrows = mol.arrows || [];
  if (arrows.length === 0 || mol.atoms.length === 0) return;

  // For each reaction arrow, split the atoms into Reactants (to the left/start of arrow)
  // and Products (to the right/end of arrow)
  for (const arrow of arrows) {
    const startX = arrow.start_pos[0];
    const startY = arrow.start_pos[1];
    const endX = arrow.end_pos[0];
    const endY = arrow.end_pos[1];
    const minArrowX = Math.min(startX, endX);
    const maxArrowX = Math.max(startX, endX);

    const reactantAtoms = mol.atoms.filter(a => a.pos[0] < minArrowX);
    const productAtoms = mol.atoms.filter(a => a.pos[0] > maxArrowX);

    // Draw Reactant region bounding box
    if (reactantAtoms.length > 0) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const a of reactantAtoms) {
        minX = Math.min(minX, a.pos[0]);
        maxX = Math.max(maxX, a.pos[0]);
        minY = Math.min(minY, a.pos[1]);
        maxY = Math.max(maxY, a.pos[1]);
      }
      const pad = 16;
      ctx.save();
      ctx.fillStyle = 'rgba(99, 102, 241, 0.08)';
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.roundRect(minX - pad, minY - pad, (maxX - minX) + pad * 2, (maxY - minY) + pad * 2, 8);
      ctx.fill();
      ctx.stroke();

      // Badge label
      ctx.setLineDash([]);
      ctx.fillStyle = '#4f46e5';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText(t('chem.reactants', 'Reactants'), minX - pad + 6, minY - pad + 12);
      ctx.restore();
    }

    // Draw Product region bounding box
    if (productAtoms.length > 0) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const a of productAtoms) {
        minX = Math.min(minX, a.pos[0]);
        maxX = Math.max(maxX, a.pos[0]);
        minY = Math.min(minY, a.pos[1]);
        maxY = Math.max(maxY, a.pos[1]);
      }
      const pad = 16;
      ctx.save();
      ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.roundRect(minX - pad, minY - pad, (maxX - minX) + pad * 2, (maxY - minY) + pad * 2, 8);
      ctx.fill();
      ctx.stroke();

      // Badge label
      ctx.setLineDash([]);
      ctx.fillStyle = '#059669';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText(t('chem.products', 'Products'), minX - pad + 6, minY - pad + 12);
      ctx.restore();
    }

    // Arrow condition highlight
    ctx.save();
    ctx.fillStyle = 'rgba(245, 158, 11, 0.1)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 2]);
    const arrowMidX = (startX + endX) / 2;
    const arrowMidY = (startY + endY) / 2;
    ctx.beginPath();
    ctx.roundRect(arrowMidX - 40, arrowMidY - 30, 80, 20, 4);
    ctx.fill();
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.fillStyle = '#d97706';
    ctx.font = '8px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('chem.conditions', 'Reagents & Conditions'), arrowMidX, arrowMidY - 17);
    ctx.restore();
  }
}
