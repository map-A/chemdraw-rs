import type { Atom, Bond, DrawingShape, ReactionArrow, DrawingBracket, TextAnnotation } from '../../types/chem';
import type { DocumentManager } from '../../store/documentStore';
import type { StructureTargetDto } from '../../api/modules/documentSession';

export interface ToolContext {
  store: DocumentManager;
  targetDocId: string;
  pan: [number, number];
  zoom: number;
  canvasSize?: [number, number];
  screenToWorld: (sx: number, sy: number) => [number, number];
  findAtomNear: (wx: number, wy: number, threshold?: number) => Atom | null;
  findBondNear: (wx: number, wy: number, threshold?: number) => Bond | null;
  findShapeNear: (wx: number, wy: number, threshold?: number) => DrawingShape | null;
  findTextNear: (wx: number, wy: number, threshold?: number) => TextAnnotation | null;
  findArrowNear?: (wx: number, wy: number, threshold?: number) => ReactionArrow | null;
  findBracketNear?: (wx: number, wy: number, threshold?: number) => DrawingBracket | null;
  requestRepaint: () => void;
  openInlineEditor: (params: {
    wx: number;
    wy: number;
    targetAtomId: number | null;
    targetTextId?: number | null;
    initialText: string;
  }) => void;
}

export interface DragArrowState {
  start: [number, number];
  current: [number, number];
  type: ReactionArrow['arrow_type'];
}

export interface DragBracketState {
  start: [number, number];
  current: [number, number];
  type: DrawingBracket['bracket_type'];
}

export interface DragPlacementState {
  start: [number, number];
  current: [number, number];
  startScreen?: [number, number];
  tool: string;
  template?: any;
  angle: number;
  scale: number;
  target?: StructureTargetDto;
}

export interface MarqueeBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export type LassoPolygon = [number, number][];
