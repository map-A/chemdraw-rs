/**
 * CDXML Vector Types & AST (aligned with chemdraw_bridge::model and chemdraw-gpui)
 */

export interface CdxmlTextSpan {
  text: string;
  fontFamily?: string;
  fontSize: number;
  color?: string;
  isBold: boolean;
  isItalic: boolean;
  isUnderline: boolean;
  isSubscript: boolean;
  isSuperscript: boolean;
}

export interface CdxmlPage {
  id: number;
  bounds: [number, number, number, number]; // [min_x, min_y, max_x, max_y]
  printMargins: [number, number, number, number]; // [top, left, bottom, right]
  width: number;
  height: number;
}

export interface CdxmlStyle {
  bondLength: number;
  bondStrokeWidth: number;
  boldWidth: number;
  doubleBondSpacing: number;
  hashSpacing: number;
  atomLabelMargin: number;
  atomFontSize: number;
}

export interface CdxmlAtom {
  id: number;
  element: string;
  pos: [number, number];
  charge: number;
  customLabel?: string;
  labelBbox?: [number, number, number, number];
  labelPos?: [number, number];
  formattedSpans: CdxmlTextSpan[];
  color?: string;
  nodeType?: string;
  labelAlignment?: 'left' | 'center' | 'right' | 'stacked_center';
  labelRotationDeg: number;
  visible: boolean;
  z: number;
}

export type CdxmlBondType =
  | 'Single'
  | 'Double'
  | 'Triple'
  | 'Wedge'
  | 'HollowWedge'
  | 'Hash'
  | 'HashParallel'
  | 'HashedLine'
  | 'Bold'
  | 'Wavy'
  | 'Aromatic'
  | 'Dative'
  | 'DoubleEither';

export interface CdxmlBond {
  id: number;
  source: number;
  target: number;
  bondType: CdxmlBondType;
  order: number;
  doublePosition?: 'Center' | 'Left' | 'Right';
  doubleSpacing?: number;
  hashSpacing?: number;
  crossingBondIds?: number[];
  color?: string;
  lineWidth?: number;
  boldWidth?: number;
  z: number;
}

export type ArrowType =
  | 'Full'
  | 'HalfLeft'
  | 'HalfRight'
  | 'Resonance'
  | 'Equilibrium'
  | 'Retrosynthetic'
  | 'Hollow'
  | 'Curved'
  | 'NoHead';

export type BracketType = 'Square' | 'Round' | 'Curly';

export type GraphicKind =
  | {
      type: 'line';
      id: number;
      start: [number, number];
      end: [number, number];
      strokeWidth: number;
      dashed: boolean;
      color?: string;
    }
  | {
      type: 'arrow';
      id: number;
      start: [number, number];
      end: [number, number];
      arrowType: ArrowType;
      headSize: number;
      strokeWidth: number;
      dashed: boolean;
      color?: string;
      fillColor?: string;
      headWidth?: number;
      center?: [number, number];
      angularSize?: number;
    }
  | {
      type: 'bracket';
      id: number;
      bounds: [number, number, number, number];
      bracketType: BracketType;
      chargeLabel?: string;
      color?: string;
      lipSize?: number;
      singleSided?: boolean;
    }
  | {
      type: 'textBox';
      id: number;
      pos: [number, number];
      spans: CdxmlTextSpan[];
      bounds?: [number, number, number, number];
      justification?: 'left' | 'center' | 'right';
      rotationDeg: number;
    }
  | {
      type: 'circle';
      id: number;
      center: [number, number];
      radius: number;
      strokeWidth: number;
      filled: boolean;
      color?: string;
      fillColor?: string;
    }
  | {
      type: 'rectangle';
      id: number;
      bounds: [number, number, number, number];
      strokeWidth: number;
      filled: boolean;
      color?: string;
      fillColor?: string;
    }
  | {
      type: 'curve';
      id: number;
      points: [number, number][];
      strokeWidth: number;
      color?: string;
      closed: boolean;
      filled: boolean;
      fillColor?: string;
    };

export interface CdxmlSettings {
  color: string;
  bgcolor: string;
  captionSize: number;
  labelSize: number;
  lineWidth: number;
  boldWidth: number;
  bondLength: number;
  bondSpacing: number;
  hashSpacing: number;
  marginWidth: number;
  showAtomStereo?: boolean;
  showAtomEnhancedStereo?: boolean;
}

export interface CdxmlDocument {
  page: CdxmlPage;
  style: CdxmlStyle;
  atoms: CdxmlAtom[];
  bonds: CdxmlBond[];
  graphics: GraphicKind[];
  colorTable: string[];
  fontTable: Map<string, string>;
  settings: CdxmlSettings;
  rawXml: string;
}
