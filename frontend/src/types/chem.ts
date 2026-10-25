export type BondType =
  | 'Single'
  | 'Double'
  | 'Triple'
  | 'Quadruple'
  | 'Wedge'
  | 'Hash'
  | 'HashedLine'
  | 'Bold'
  | 'Wavy'
  | 'HollowWedge'
  | 'Dative'
  | 'Aromatic';

export type ElementSymbol =
  | 'H' | 'He' | 'Li' | 'Be' | 'B' | 'C' | 'N' | 'O' | 'F' | 'Ne'
  | 'Na' | 'Mg' | 'Al' | 'Si' | 'P' | 'S' | 'Cl' | 'Ar' | 'K' | 'Ca'
  | 'Sc' | 'Ti' | 'V' | 'Cr' | 'Mn' | 'Fe' | 'Co' | 'Ni' | 'Cu' | 'Zn'
  | 'Ga' | 'Ge' | 'As' | 'Se' | 'Br' | 'Kr' | 'Rb' | 'Sr' | 'Y' | 'Zr'
  | 'Nb' | 'Mo' | 'Tc' | 'Ru' | 'Rh' | 'Pd' | 'Ag' | 'Cd' | 'In' | 'Sn'
  | 'Sb' | 'Te' | 'I' | 'Xe' | 'Cs' | 'Ba' | 'La' | 'Ce' | 'Pr' | 'Nd'
  | 'Pm' | 'Sm' | 'Eu' | 'Gd' | 'Tb' | 'Dy' | 'Ho' | 'Er' | 'Tm' | 'Yb'
  | 'Lu' | 'Hf' | 'Ta' | 'W' | 'Re' | 'Os' | 'Ir' | 'Pt' | 'Au' | 'Hg'
  | 'Tl' | 'Pb' | 'Bi' | 'Po' | 'At' | 'Rn' | 'Fr' | 'Ra' | 'Ac' | 'Th'
  | 'Pa' | 'U' | 'Np' | 'Pu' | 'Am' | 'Cm' | 'Bk' | 'Cf' | 'Es' | 'Fm'
  | 'Md' | 'No' | 'Lr' | 'Rf' | 'Db' | 'Sg' | 'Bh' | 'Hs' | 'Mt' | 'Ds'
  | 'Rg' | 'Cn' | 'Nh' | 'Fl' | 'Mc' | 'Lv' | 'Ts' | 'Og';

export interface FontSettings {
  family: string;
  size: number;
  bold: boolean;
  italic: boolean;
  subscript: boolean;
  superscript: boolean;
  alignment?: 'left' | 'center' | 'right' | 'justify' | 'stacked_above' | 'automatic';
  lineSpacing?: number;
}

export interface CurveSettings {
  strokeStyle: 'plain' | 'dashed' | 'bold' | 'doubled';
  arrowheadStart: 'none' | 'full' | 'half_left' | 'half_right';
  arrowheadEnd: 'none' | 'full' | 'half_left' | 'half_right';
  fillStyle: 'plain' | 'closed' | 'filled' | 'shaded' | 'faded';
}

export interface ColorSettings {
  primaryColor: string;
  palette: string[];
}

export interface Atom {
  id: number;
  element: ElementSymbol;
  pos: [number, number];
  charge: number;
  explicit_hydrogens?: number | null;
  isotope?: number | null;
  enhanced_stereo?: 'AND' | 'OR' | 'Absolute' | null;
  stereo?: 'R' | 'S' | 'None' | null;
  color?: string;
  fontFamily?: string;
  fontSize?: number;
  custom_label?: string;
  partial_charge?: 'delta_plus' | 'delta_minus';
  has_radical?: boolean;
  has_lone_pair?: boolean;
}

export interface Bond {
  id: number;
  source: number; // Atom id
  target: number; // Atom id
  bond_type: BondType;
  stereo?: 'None' | 'Cis' | 'Trans' | 'Wedge' | 'Hash' | null;
  topology?: 'Ring' | 'Chain' | 'Any' | null;
  color?: string;
}

export interface ReactionArrow {
  id: number;
  start_pos: [number, number];
  end_pos: [number, number];
  arrow_type: 'reaction' | 'equilibrium' | 'resonance' | 'curved' | 'curved_half' | 'retrosynthetic' | 'failed' | 'dashed';
  stroke_style?: 'plain' | 'dashed' | 'bold' | 'doubled';
  arrowhead_start?: 'none' | 'full' | 'half_left' | 'half_right';
  arrowhead_end?: 'none' | 'full' | 'half_left' | 'half_right';
  fill_style?: 'plain' | 'closed' | 'filled' | 'shaded' | 'faded';
}

export interface DrawingBracket {
  id: number;
  start_pos: [number, number];
  end_pos: [number, number];
  bracket_type: 'square' | 'curve' | 'polymer';
  subscript?: string;
}

export interface TextAnnotation {
  id: number;
  pos: [number, number];
  text: string;
  format?: 'plain' | 'formula';
  fontFamily?: string;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  color?: string;
  alignment?: 'left' | 'center' | 'right';
}

export interface DrawingShape {
  id: number;
  shape_type: 'rectangle' | 'oval' | 'line' | 'path';
  start_pos: [number, number];
  end_pos: [number, number];
  stroke_color?: string;
  fill_color?: string;
  line_width?: number;
  line_style?: 'solid' | 'dashed' | 'dotted';
  svg_path?: string;
}

export interface ElementGroup {
  id: number;
  atom_ids?: number[];
  bond_ids?: number[];
  arrow_ids?: number[];
  bracket_ids?: number[];
  text_ids?: number[];
  shape_ids?: number[];
}

export interface Molecule {
  atoms: Atom[];
  bonds: Bond[];
  arrows?: ReactionArrow[];
  brackets?: DrawingBracket[];
  texts?: TextAnnotation[];
  shapes?: DrawingShape[];
  groups?: ElementGroup[];
}

// Feature-specific types decoupled to respective plugins
export type {
  NmrPeak,
  NmrSpectrumResult,
  ChemicalPropertyReport,
} from '@plugins/spectroscopy/ui/types';

export type ChemTool =
  // Selection
  | 'marquee'
  | 'lasso'
  | 'rotate_3d'
  // Edit
  | 'eraser'
  | 'text'
  // Bonds
  | 'bond_single'
  | 'bond_double'
  | 'bond_triple'
  | 'bond_quadruple'
  | 'bond_wedge'
  | 'bond_hash'
  | 'bond_hashed_line'
  | 'bond_bold'
  | 'bond_wavy'
  | 'bond_hollow_wedge'
  | 'bond_dative'
  | 'ring_cyclopropane'
  | 'ring_cyclobutane'
  | 'ring_cyclopentane'
  | 'ring_cyclohexane'
  | 'ring_chair'
  | 'ring_chair2'
  | 'ring_cycloheptane'
  | 'ring_cyclooctane'
  | 'ring_benzene'
  | 'ring_cyclopentadiene'
  // Chains
  | 'chain_acyclic'
  | 'chain_snaking'
  // Special ChemDraw Tools
  | 'table'
  | 'pen_curve'
  | 'query_atom'
  | 'tlc_plate'
  | 'template'
  // Arrows (ChemDraw rich arrow palette)
  | 'arrow_reaction'
  | 'arrow_equilibrium'
  | 'arrow_resonance'
  | 'arrow_curved'
  | 'arrow_curved_half'
  | 'arrow_retrosynthetic'
  | 'arrow_failed'
  | 'arrow_dashed'
  // Brackets
  | 'bracket'
  | 'bracket_square'
  | 'bracket_curve'
  | 'bracket_polymer'
  // Chemical symbols / charges
  | 'charge_plus'
  | 'charge_minus'
  | 'radical'
  | 'lone_pair'
  | 'delta_plus'
  | 'delta_minus'
  // Curves / Shapes
  | 'curve_freehand'
  | 'curve_spline'
  | 'shape_rect'
  | 'shape_oval'
  // Elements
  | 'atom_c'
  | 'atom_h'
  | 'atom_n'
  | 'atom_o'
  | 'atom_s'
  | 'atom_p'
  | 'atom_f'
  | 'atom_cl'
  | 'atom_br'
  | 'atom_i';

// ==========================================
// 3D, Analysis & CAD Domain Types
// ==========================================

export interface Atom3D {
  id: number;
  element: string;
  pos: [number, number, number];
  vdw_radius: number;
  color: string;
  is_hydrogen: boolean;
}

export interface Bond3D {
  id: number;
  source: number;
  target: number;
  bond_type: string;
  order: number;
}

export interface Molecule3D {
  atoms: Atom3D[];
  bonds: Bond3D[];
  center: [number, number, number];
  radius: number;
  formula: string;
  mw: number;
}

export interface ChemicalComponent {
  id: number;
  role: 'reactant' | 'reagent' | 'product';
  formula: string;
  molecular_weight: number;
  exact_mass: number;
  mass_mg: number;
  mmol: number;
  equivalents: number;
  is_limiting: boolean;
  atom_count: number;
  bond_count: number;
  atom_ids: number[];
}

export interface StoichiometryReport {
  components: ChemicalComponent[];
  limiting_reactant_id: number | null;
  theoretical_yield_mg: number;
  theoretical_yield_mmol: number;
  isolated_yield_percent: number;
  atom_economy_percent: number;
  is_balanced: boolean;
  reaction_equation_str: string;
}

export interface ChemicalWarningDetail {
  atom_id: number | null;
  bond_id: number | null;
  severity: 'error' | 'warning' | 'info';
  code: string;
  message: string;
  suggestion: string | null;
  pos: [number, number] | null;
}

export interface CadGeometryMetrics {
  bbox: [number, number, number, number];
  width: number;
  height: number;
  center_of_mass: [number, number];
  centroid: [number, number];
  radius_of_gyration: number;
  principal_angle_deg: number;
  avg_bond_length: number;
  total_atoms: number;
  total_bonds: number;
}

export interface ViewportFitResult {
  pan: [number, number];
  zoom: number;
  content_center: [number, number];
}

export interface SnapResult {
  snapped_pos: [number, number];
  is_angle_snapped: boolean;
  snapped_angle_deg: number | null;
  is_length_snapped: boolean;
}
