import { describe, expect, it } from 'vitest';
import { renderCadRuler, renderCrosshair } from './renderOverlays';

function makeMockCtx() {
  return {
    saveCalled: false,
    save(this: { saveCalled: boolean }) {
      this.saveCalled = true;
    },
    restore() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    fillRect() {},
    fillText() {},
    fill() {},
    closePath() {},
    setLineDash() {},
    translate() {},
    rotate() {},
  } as unknown as CanvasRenderingContext2D & { saveCalled: boolean };
}

describe('renderOverlays guards', () => {
  it('skips rendering when zoom is invalid or non-positive', () => {
    const ctx1 = makeMockCtx();
    renderCrosshair(ctx1, [10, 10], { minX: 0, maxX: 100, minY: 0, maxY: 100 }, 0);
    expect(ctx1.saveCalled).toBe(false);

    const ctx2 = makeMockCtx();
    renderCadRuler(ctx2, 800, 600, [0, 0], Number.NaN, [10, 10]);
    expect(ctx2.saveCalled).toBe(false);
  });

  it('draws overlays normally when zoom and viewport dimensions are valid', () => {
    const ctx1 = makeMockCtx();
    renderCrosshair(ctx1, [20, 30], { minX: 0, maxX: 200, minY: 0, maxY: 200 }, 1.0);
    expect(ctx1.saveCalled).toBe(true);

    const ctx2 = makeMockCtx();
    renderCadRuler(ctx2, 400, 300, [0, 0], 1.0, [20, 30]);
    expect(ctx2.saveCalled).toBe(true);
  });
});
