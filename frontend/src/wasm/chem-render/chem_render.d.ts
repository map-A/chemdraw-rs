/* tslint:disable */
/* eslint-disable */

export class WgpuChemCanvas {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  atom_count(): number;
  bond_count(): number;
  set_viewport(pan_x: number, pan_y: number, zoom: number): void;
  update_geometry(atoms_data: Float32Array, bonds_data: Float32Array): void;
  static create(canvas: HTMLCanvasElement): Promise<WgpuChemCanvas>;
  render(): void;
  resize(width: number, height: number): void;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
  readonly memory: WebAssembly.Memory;
  readonly __wbg_wgpuchemcanvas_free: (a: number, b: number) => void;
  readonly wgpuchemcanvas_atom_count: (a: number) => number;
  readonly wgpuchemcanvas_bond_count: (a: number) => number;
  readonly wgpuchemcanvas_create: (a: any) => any;
  readonly wgpuchemcanvas_render: (a: number) => [number, number];
  readonly wgpuchemcanvas_resize: (a: number, b: number, c: number) => void;
  readonly wgpuchemcanvas_set_viewport: (a: number, b: number, c: number, d: number) => void;
  readonly wgpuchemcanvas_update_geometry: (a: number, b: number, c: number, d: number, e: number) => void;
  readonly wasm_bindgen__convert__closures_____invoke__h8d490a29083cc0df: (a: number, b: number, c: any) => void;
  readonly wasm_bindgen__closure__destroy__hfb2033b9f7a60983: (a: number, b: number) => void;
  readonly wasm_bindgen__convert__closures_____invoke__hb63f8e84cab51362: (a: number, b: number, c: any, d: any) => void;
  readonly __wbindgen_malloc: (a: number, b: number) => number;
  readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
  readonly __wbindgen_exn_store: (a: number) => void;
  readonly __externref_table_alloc: () => number;
  readonly __wbindgen_externrefs: WebAssembly.Table;
  readonly __wbindgen_free: (a: number, b: number, c: number) => void;
  readonly __externref_table_dealloc: (a: number) => void;
  readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
* Instantiates the given `module`, which can either be bytes or
* a precompiled `WebAssembly.Module`.
*
* @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
*
* @returns {InitOutput}
*/
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
* If `module_or_path` is {RequestInfo} or {URL}, makes a request and
* for everything else, calls `WebAssembly.instantiate` directly.
*
* @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
*
* @returns {Promise<InitOutput>}
*/
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
