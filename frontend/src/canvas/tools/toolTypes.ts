import type { Atom, Bond, DrawingShape, ReactionArrow, DrawingBracket, TextAnnotation, TextRun, FontSettings, Molecule } from '../../types/chem';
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
    initialRuns?: TextRun[];
    maxWidth?: number | null;
    initialAlignment?: FontSettings['alignment'];
    initialLineSpacing?: number;
    rotationDeg?: number | null;
  }) => void;
  openInputPopover?: (params: {
    wx: number;
    wy: number;
    type: 'table' | 'chain';
    chainType?: 'chain_acyclic' | 'chain_snaking';
  }) => void;
}

export interface DragTableState {
  start: [number, number];
  current: [number, number];
  rows: number;
  cols: number;
}

export interface DragChainState {
  start: [number, number];
  current: [number, number];
  points: [number, number][];
  chainType: 'chain_acyclic' | 'chain_snaking';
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
  subscript?: string;
}

export interface DragShapeState {
  start: [number, number];
  current: [number, number];
  shapeType: 'rectangle' | 'round_rectangle' | 'oval' | 'circle' | 'line';
  filled?: boolean;
  dashed?: boolean;
}

export interface DragTextBoxState {
  start: [number, number];
  current: [number, number];
}

export interface SelectionTransformDragState {
  mode: 'scale' | 'rotate';
  pivot: [number, number];
  startDist: number;
  startAngle: number;
  scale: number;
  angleRad: number;
}

export interface DragPlacementState {
  start: [number, number];
  current: [number, number];
  startScreen?: [number, number];
  tool: string;
  template?: {
    id?: string;
    name?: string;
    category?: string;
    cdxml?: string;
    previewSvg?: string;
    isFigure?: boolean;
    molecule: Molecule;
  };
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
