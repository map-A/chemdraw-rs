/**
 * ChemDraw-RS Layout Engine Types
 * Aligned with GPUI CAD layout engine (chem-bridge/chemdraw-gpui/src/layout/types.rs).
 */

export type PaneId = string | number;
export type DocumentId = string;
export type SurfaceId = string;

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type SplitDirection = 'horizontal' | 'vertical';

export type DockSlot = 'PrimarySidebar' | 'CentralArea' | 'SecondarySidebar' | 'BottomPanel';

export type DockPosition = 'left' | 'right' | 'top' | 'bottom' | 'center';

export interface LayoutNodeLeaf {
  type: 'leaf';
  id: PaneId;
  viewId: string;
  title: string;
  closable?: boolean;
}

export interface LayoutNodeBranch {
  type: 'branch';
  direction: SplitDirection;
  ratio: number; // 0..1 split ratio
  children: [LayoutNode, LayoutNode];
}

export type LayoutNode = LayoutNodeLeaf | LayoutNodeBranch;

export interface SerializedDockLayout {
  version: number;
  root?: LayoutNode;
  activePaneId?: PaneId;
  sidebarVisible?: boolean;
  secondarySidebarVisible?: boolean;
  bottomPanelVisible?: boolean;
}
