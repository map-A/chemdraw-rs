// WGPU Generic Hardware Accelerated Rendering Engine Bridge (via crates/chem-render)
import init, { WgpuChemCanvas } from './wasm/chem_render.js';
import wasmUrl from './wasm/chem_render_bg.wasm?url';
export type { WgpuChemCanvas };
export * from './gpuBufferPool';
export * from './gpuDataPacker';

let wasmInitPromise: Promise<unknown> | null = null;

export async function ensureWgpuEngineInit(): Promise<void> {
  if (!wasmInitPromise) {
    wasmInitPromise = init(wasmUrl);
  }
  await wasmInitPromise;
}

export async function createWgpuChemRenderer(
  canvas: HTMLCanvasElement
): Promise<WgpuChemCanvas | null> {
  try {
    await ensureWgpuEngineInit();
    return await WgpuChemCanvas.create(canvas);
  } catch (err) {
    console.warn('[WgpuChemRenderer] Fallback: WebGPU not available or failed to init:', err);
    return null;
  }
}
