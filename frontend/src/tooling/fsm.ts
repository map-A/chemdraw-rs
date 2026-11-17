/**
 * ChemDraw-RS Tool Finite State Machine (FSM) Base Contract
 * Aligned with GPUI tooling architecture (chem-bridge/chemdraw-gpui/src/tooling).
 */

export interface ToolPointerEvent {
  worldPos: [number, number];
  screenPos: [number, number];
  shiftKey: boolean;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  button: number;
}

export interface ToolKeyEvent {
  key: string;
  code: string;
  shiftKey: boolean;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
}

export interface ToolFsm<TState = unknown> {
  name: string;
  initialState: TState;
  onPointerDown?(state: TState, event: ToolPointerEvent): TState;
  onPointerMove?(state: TState, event: ToolPointerEvent): TState;
  onPointerUp?(state: TState, event: ToolPointerEvent): TState;
  onKeyDown?(state: TState, event: ToolKeyEvent): TState;
  onCancel?(state: TState): TState;
  reset?(state: TState): TState;
}
