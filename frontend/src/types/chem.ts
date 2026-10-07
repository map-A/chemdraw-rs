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
  color?: string;
  fontFamily?: string;
  fontSize?: number;
}

export interface Bond {
  id: number;
  source: number; // Atom id
  target: number; // Atom id
  bond_type: BondType;
  color?: string;
}

export interface ReactionArrow {
  id: number;
  start_pos: [number, number];
  end_pos: [number, number];
  arrow_type: 'reaction' | 'equilibrium' | 'resonance' | 'curved' | 'curved_half' | 'retrosynthetic' | 'failed' | 'dashed';
}

export interface DrawingBracket {
  id: number;
  start_pos: [number, number];
  end_pos: [number, number];
  bracket_type: 'square' | 'curve' | 'polymer';
  subscript?: string;
}

export interface Molecule {
  atoms: Atom[];
  bonds: Bond[];
  arrows?: ReactionArrow[];
  brackets?: DrawingBracket[];
}

export interface NmrPeak {
  shift_ppm: number;
  intensity: number;
  splitting: string;
  assignment: string;
}

export interface NmrSpectrumResult {
  nucleus: string;
  frequency_mhz: number;
  peaks: NmrPeak[];
  summary: string;
}

export interface ChemicalPropertyReport {
  formula: string;
  molecular_weight: number;
  exact_mass: number;
  elemental_analysis: [string, number][];
  valence_warnings: [number, string][];
}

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
  // Rings
  | 'ring_cyclopropane'
  | 'ring_cyclobutane'
  | 'ring_cyclopentane'
  | 'ring_cyclohexane'
  | 'ring_chair'
  | 'ring_cycloheptane'
  | 'ring_cyclooctane'
  | 'ring_benzene'
  | 'ring_cyclopentadiene'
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
