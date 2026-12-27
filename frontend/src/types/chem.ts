export type BondType =
  | 'Single'
  | 'Double'
  | 'Triple'
  | 'Quadruple'
  | 'Wedge'
  | 'Hash'
  | 'HashParallel'
  | 'HashedLine'
  | 'Dotted'
  | 'Bold'
  | 'Wavy'
  | 'HollowWedge'
  | 'Dative'
  | 'Aromatic'
  | 'DoubleEither'
  | 'BoldDouble'
  | 'DashedDouble'
  | 'DoubleDashed'
  | 'Any'
  | 'SingleOrDouble'
  | 'SingleOrAromatic'
  | 'DoubleOrAromatic';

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
  underline?: boolean;
  formula?: boolean;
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
  stereo_group?: number | null;
  stereo?: 'R' | 'S' | 'None' | null;
  color?: string | [number, number, number];
  fontFamily?: string;
  fontSize?: number;
  custom_label?: string;
  partial_charge?: 'delta_plus' | 'delta_minus';
  has_radical?: boolean;
  has_lone_pair?: boolean;
  // ChemDraw query attributes
  substituents?: string | null;
  free_sites?: number | null;
  implicit_hydrogens?: 'allowed' | 'not_allowed' | null;
  ring_bond_count?: string | null;
  unsaturation?: string | null;
  abnormal_valence?: boolean | null;
  reaction_change?: string | null;
  reaction_stereo?: string | null;
  translation?: string | null;
  isotopic_abundance?: string | null;
  pos_z?: number | null;
  showPerspective?: boolean | null;
  visible?: boolean;
  label_bbox?: [number, number, number, number] | null;
}

export interface Bond {
  id: number;
  source: number; // Atom id
  target: number; // Atom id
  bond_type: BondType;
  showPerspective?: boolean | null;
  stereo?: 'None' | 'Cis' | 'Trans' | 'Wedge' | 'Hash' | null;
  topology?: 'Ring' | 'Chain' | 'Any' | 'Unspecified' | null;
  reaction_center?: 'Center' | 'MakeOrBreak' | 'Change' | 'MakeAndChange' | 'NotCenter' | 'NotModified' | 'Unmapped' | 'Unspecified' | null;
  position?: 'auto' | 'left' | 'center' | 'right' | null;
  double_position?: string | null;
  color?: string | [number, number, number];
}

export interface ReactionArrow {
  id: number;
  start_pos: [number, number];
  end_pos: [number, number];
  arrow_type: 'reaction' | 'equilibrium' | 'resonance' | 'curved' | 'curved_half' | 'retrosynthetic' | 'failed' | 'dashed';
  stroke_style?: 'plain' | 'dashed' | 'bold' | 'doubled' | 'solid';
  arrowhead_start?: 'none' | 'full' | 'half_left' | 'half_right';
  arrowhead_end?: 'none' | 'full' | 'half_left' | 'half_right';
  fill_style?: 'plain' | 'closed' | 'filled' | 'shaded' | 'faded';
  color?: string;
  line_width?: number;
}

export interface DrawingBracket {
  id: number;
  start_pos: [number, number];
  end_pos: [number, number];
  bracket_type: 'square' | 'curve' | 'curly' | 'polymer';
  subscript?: string;
  usage?: string;
  repeat_pattern?: 'HeadToTail' | 'HeadToHead' | 'Either' | null;
  flip_type?: 'NoFlip' | 'Flip' | 'Unspecified' | null;
  color?: string;
  line_width?: number;
}

export interface TextRun {
  text: string;
  font_family?: string;
  font_size?: number;
  is_subscript?: boolean;
  is_superscript?: boolean;
  is_bold?: boolean;
  is_italic?: boolean;
  is_underline?: boolean;
  color?: string;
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
  alignment?: 'left' | 'center' | 'right' | 'justify';
  line_spacing?: number;
  max_width?: number;
  boundingBox?: [number, number, number, number];
  rotation_angle?: number;
  runs?: TextRun[];
}

export interface DrawingShape {
  id: number;
  shape_type: 'rectangle' | 'round_rectangle' | 'oval' | 'circle' | 'line' | 'path' | 'table';
  start_pos: [number, number];
  end_pos: [number, number];
  stroke_color?: string;
  fill_color?: string;
  line_width?: number;
  line_style?: 'solid' | 'dashed' | 'dotted';
  svg_path?: string;
  corner_radius?: number;
  fill?: boolean;
  fill_type?: string;
  rows?: number;
  cols?: number;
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
  boundingBox?: [number, number, number, number];
  cdxml_settings?: Record<string, unknown>;
  cdxml_style?: Record<string, unknown>;
  color_table?: [number, number, number][];
  font_table?: Record<string, string>;
  page?: Record<string, unknown>;
}

// Feature-specific types decoupled to authoritative backend DTOs
export type {
  ChemicalPropertyReport,
} from '@/store/structureAnalysis';
export type {
  NmrPeakDto as NmrPeak,
  NmrSpectrumResultDto as NmrSpectrumResult,
} from '@/api/modules/domainCalculations';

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
  | 'bond_solid'
  | 'bond_dotted'
  | 'bond_dashed'
  | 'bond_double'
  | 'bond_bold_double'
  | 'bond_dashed_double'
  | 'bond_double_dashed'
  | 'bond_double_either'
  | 'bond_triple'
  | 'bond_quadruple'
  | 'bond_dative'
  | 'bond_any'
  | 'bond_single_or_double'
  | 'bond_single_or_aromatic'
  | 'bond_double_or_aromatic'
  | 'bond_wedge'
  | 'bond_wedged'
  | 'bond_hash'
  | 'bond_hashed'
  | 'bond_hashed_wedged'
  | 'bond_hash_parallel'
  | 'bond_hashed_line'
  | 'bond_bold'
  | 'bond_wavy'
  | 'bond_hollow_wedge'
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
  // Curves / Shapes / Orbitals
  | 'curve_freehand'
  | 'curve_spline'
  | 'shape_rect'
  | 'shape_oval'
  | 'orbital'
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

export type OrbitalPresetId =
  | 'p_orbital_v'
  | 'p_orbital_h'
  | 's_orbital'
  | 'single_lobe'
  | 'd_orbital_clover'
  | 'd_z2'
  | 'pi_cloud';

export interface ActiveShapePreset {
  shapeType: 'rectangle' | 'round_rectangle' | 'oval' | 'circle' | 'line';
  filled: boolean;
  dashed: boolean;
}

export interface ActiveBracketPreset {
  bracketType: DrawingBracket['bracket_type'];
  subscript?: string;
}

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

// ==========================================
// Document Settings, Styling & Page Setup Models
// ==========================================

export type JournalPreset =
  | 'ACS1996'
  | 'AdvSynthCatal'
  | 'DarkMode'
  | 'IDrawStyles'
  | 'JChinChemSoc'
  | 'JHetChem'
  | 'JMolMod1Col'
  | 'JMolMod2Col'
  | 'LabeledMonomers'
  | 'NatureResearch'
  | 'Nature'
  | 'NewA4'
  | 'A4'
  | 'NewDocument'
  | 'NewSlide'
  | 'Slide'
  | 'Phytomedicine'
  | 'RSC1Col'
  | 'RSC2Col'
  | 'RSC'
  | 'ScienceOfSynthesis'
  | 'ShowTerminalCarbons'
  | 'SynthesisSynlett'
  | 'VerlagHelvChimActa'
  | 'Wiley'
  | 'Custom';

export interface StationeryPresetMeta {
  id: JournalPreset;
  name: string;
  category: 'ACS/JACS' | 'Nature' | 'RSC' | 'Wiley' | 'Thieme' | 'Specialist' | 'General';
  description: string;
  bondLengthPt: number;
  bondLengthPx: number;
  lineWidthPt: number;
  boldWidthPt: number;
  showTerminalCarbons: boolean;
  atomFont: string;
  captionFont: string;
  cdsFileName: string;
}

export const STATIONERY_OFFICIAL_PRESETS: StationeryPresetMeta[] = [
  {
    id: 'ACS1996',
    name: 'ACS Document 1996 (JACS)',
    category: 'ACS/JACS',
    description: '14.4 pt (42.0 px) bond length, 0.60 pt line width, 2.0 pt bold width, JACS/JOC standard',
    bondLengthPt: 14.4,
    bondLengthPx: 42.0,
    lineWidthPt: 0.60,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Times New Roman 10 pt',
    cdsFileName: 'ACS Document 1996.cds',
  },
  {
    id: 'AdvSynthCatal',
    name: 'Adv. Synth. Catal. Document',
    category: 'Wiley',
    description: '17.0 pt (49.6 px) bond length, 0.99 pt line width, Advanced Synthesis & Catalysis standard',
    bondLengthPt: 17.01,
    bondLengthPx: 49.6,
    lineWidthPt: 0.99,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Times New Roman 12 pt',
    cdsFileName: 'Adv. Synth. Catal. Document.cds',
  },
  {
    id: 'DarkMode',
    name: 'Dark Mode',
    category: 'General',
    description: '14.4 pt (42.0 px) bond length, high-contrast dark theme canvas',
    bondLengthPt: 14.4,
    bondLengthPx: 42.0,
    lineWidthPt: 1.62,
    boldWidthPt: 2.72,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Arial 10 pt',
    cdsFileName: 'Dark Mode.cds',
  },
  {
    id: 'IDrawStyles',
    name: 'I Draw Styles (Modern Minimalist)',
    category: 'General',
    description: '30.0 pt (87.5 px) bond length, 0.99 pt line width, explicit methyls & modern lines',
    bondLengthPt: 29.99,
    bondLengthPx: 87.5,
    lineWidthPt: 0.99,
    boldWidthPt: 4.00,
    showTerminalCarbons: true,
    atomFont: 'Arial 10 pt',
    captionFont: 'Times New Roman 12 pt',
    cdsFileName: 'I Draw Styles.cds',
  },
  {
    id: 'JChinChemSoc',
    name: 'J. Chin. Chem. Soc. Document',
    category: 'Specialist',
    description: '18.0 pt (52.5 px) bond length, 0.99 pt line width, Chinese Chemical Society specification',
    bondLengthPt: 18.0,
    bondLengthPx: 52.5,
    lineWidthPt: 0.99,
    boldWidthPt: 2.49,
    showTerminalCarbons: false,
    atomFont: 'Arial 12 pt',
    captionFont: 'Arial 12 pt',
    cdsFileName: 'J. Chin. Chem. Soc. Doc.cds',
  },
  {
    id: 'JHetChem',
    name: 'J. Het. Chem (Heterocyclic Chemistry)',
    category: 'Specialist',
    description: '10.8 pt (31.5 px) bond length, 0.60 pt line width, compact heterocyclic standard',
    bondLengthPt: 10.8,
    bondLengthPx: 31.5,
    lineWidthPt: 0.60,
    boldWidthPt: 2.07,
    showTerminalCarbons: false,
    atomFont: 'Times New Roman 7 pt',
    captionFont: 'Times New Roman 7 pt',
    cdsFileName: 'J. Het. Chem.cds',
  },
  {
    id: 'JMolMod1Col',
    name: 'J. Mol. Mod. (1 Column)',
    category: 'Specialist',
    description: '14.4 pt (42.0 px) bond length, 8.2 cm single column width',
    bondLengthPt: 14.4,
    bondLengthPx: 42.0,
    lineWidthPt: 0.60,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Times New Roman 10 pt',
    captionFont: 'Times New Roman 10 pt',
    cdsFileName: 'J. Mol. Mod. (1 Column).cds',
  },
  {
    id: 'JMolMod2Col',
    name: 'J. Mol. Mod. (2 Column)',
    category: 'Specialist',
    description: '14.4 pt (42.0 px) bond length, 17.0 cm double column width',
    bondLengthPt: 14.4,
    bondLengthPx: 42.0,
    lineWidthPt: 0.60,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Times New Roman 10 pt',
    captionFont: 'Times New Roman 10 pt',
    cdsFileName: 'J. Mol. Mod. (2 Column).cds',
  },
  {
    id: 'LabeledMonomers',
    name: 'Labeled Monomers',
    category: 'General',
    description: '14.4 pt (42.0 px) bond length, suitable for peptide/nucleotide monomers & labels',
    bondLengthPt: 14.4,
    bondLengthPx: 42.0,
    lineWidthPt: 0.60,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Arial 10 pt',
    cdsFileName: 'Labeled Monomers.cds',
  },
  {
    id: 'NatureResearch',
    name: 'Nature Research Document',
    category: 'Nature',
    description: '10.8 pt (31.5 px) / 15 pt compact bond length, 0.60 pt line width, Nature publishing standard',
    bondLengthPt: 10.8,
    bondLengthPx: 44.0,
    lineWidthPt: 0.60,
    boldWidthPt: 1.56,
    showTerminalCarbons: false,
    atomFont: 'Helvetica 8 pt',
    captionFont: 'Helvetica 8 pt',
    cdsFileName: 'Nature Research Document.cds',
  },
  {
    id: 'NewA4',
    name: 'New A4 Document',
    category: 'General',
    description: '30.0 pt (87.5 px) bond length, standard A4 (210 x 297 mm) document',
    bondLengthPt: 29.99,
    bondLengthPx: 87.5,
    lineWidthPt: 0.99,
    boldWidthPt: 4.00,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Times New Roman 12 pt',
    cdsFileName: 'New A4 Document.cds',
  },
  {
    id: 'NewDocument',
    name: 'New Document',
    category: 'General',
    description: '30.0 pt (87.5 px) bond length, standard ChemDraw document',
    bondLengthPt: 29.99,
    bondLengthPx: 87.5,
    lineWidthPt: 0.99,
    boldWidthPt: 4.00,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Times New Roman 12 pt',
    cdsFileName: 'New Document.cds',
  },
  {
    id: 'NewSlide',
    name: 'New Slide (Presentation 16:9)',
    category: 'General',
    description: '30.0 pt (87.5 px) bond length, 1.59 pt thick lines, 12/16 pt font for presentations',
    bondLengthPt: 29.99,
    bondLengthPx: 87.5,
    lineWidthPt: 1.59,
    boldWidthPt: 4.00,
    showTerminalCarbons: false,
    atomFont: 'Arial 12 pt',
    captionFont: 'Times New Roman 16 pt',
    cdsFileName: 'New Slide.cds',
  },
  {
    id: 'Phytomedicine',
    name: 'Phytomedicine Document',
    category: 'Specialist',
    description: '20.0 pt (58.3 px) bond length, 0.99 pt line width, natural products standard',
    bondLengthPt: 20.01,
    bondLengthPx: 58.3,
    lineWidthPt: 0.99,
    boldWidthPt: 1.33,
    showTerminalCarbons: false,
    atomFont: 'Arial 12 pt',
    captionFont: 'Arial 12 pt',
    cdsFileName: 'Phytomedicine Document.cds',
  },
  {
    id: 'RSC1Col',
    name: 'RSC (1 Column) Document',
    category: 'RSC',
    description: '12.2 pt (35.5 px) bond length, 0.45 pt line width, 8.3 cm single column',
    bondLengthPt: 12.19,
    bondLengthPx: 35.5,
    lineWidthPt: 0.45,
    boldWidthPt: 1.59,
    showTerminalCarbons: false,
    atomFont: 'Arial 7 pt',
    captionFont: 'Arial 7 pt',
    cdsFileName: 'RSC (1 Column) Document.cds',
  },
  {
    id: 'RSC2Col',
    name: 'RSC (2 Column) Document',
    category: 'RSC',
    description: '12.2 pt (35.5 px) bond length, 0.45 pt line width, 17.1 cm double column',
    bondLengthPt: 12.19,
    bondLengthPx: 35.5,
    lineWidthPt: 0.45,
    boldWidthPt: 1.59,
    showTerminalCarbons: false,
    atomFont: 'Arial 7 pt',
    captionFont: 'Arial 7 pt',
    cdsFileName: 'RSC (2 Column) Document.cds',
  },
  {
    id: 'ScienceOfSynthesis',
    name: 'Science of Synthesis (Thieme)',
    category: 'Thieme',
    description: '17.0 pt (49.6 px) bond length, 0.79 pt line width, Thieme specification',
    bondLengthPt: 17.01,
    bondLengthPx: 49.6,
    lineWidthPt: 0.79,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Arial 10 pt',
    cdsFileName: 'Science of Synthesis.cds',
  },
  {
    id: 'ShowTerminalCarbons',
    name: 'Show Terminal Carbon Labels',
    category: 'General',
    description: '30.0 pt (87.5 px) bond length, explicitly label all terminal methyls -CH3',
    bondLengthPt: 29.99,
    bondLengthPx: 87.5,
    lineWidthPt: 0.99,
    boldWidthPt: 4.00,
    showTerminalCarbons: true,
    atomFont: 'Arial 10 pt',
    captionFont: 'Times New Roman 12 pt',
    cdsFileName: 'Show Terminal Carbon Labels.cds',
  },
  {
    id: 'SynthesisSynlett',
    name: 'SYNTHESIS, SYNLETT Document',
    category: 'Thieme',
    description: '17.0 pt (49.6 px) bond length, 0.79 pt line width, Thieme journal standard',
    bondLengthPt: 17.01,
    bondLengthPx: 49.6,
    lineWidthPt: 0.79,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Arial 10 pt',
    cdsFileName: 'SYNTHESIS, SYNLETT Document.cds',
  },
  {
    id: 'VerlagHelvChimActa',
    name: 'Verlag Helv. Chim. Acta Document',
    category: 'Specialist',
    description: '17.0 pt (49.6 px) bond length, 0.60 pt line width, Helvetica Chimica Acta specification',
    bondLengthPt: 17.01,
    bondLengthPx: 49.6,
    lineWidthPt: 0.60,
    boldWidthPt: 2.01,
    showTerminalCarbons: false,
    atomFont: 'Arial 10 pt',
    captionFont: 'Arial 12 pt',
    cdsFileName: 'Verlag Helv. Chim. Acta Doc.cds',
  },
  {
    id: 'Wiley',
    name: 'Wiley Document (Angewandte Chemie)',
    category: 'Wiley',
    description: '17.0 pt (49.6 px) bond length, 0.74 pt line width, 2.61 pt bold width, Angewandte Chemie standard',
    bondLengthPt: 17.01,
    bondLengthPx: 49.6,
    lineWidthPt: 0.74,
    boldWidthPt: 2.61,
    showTerminalCarbons: false,
    atomFont: 'Arial 12 pt',
    captionFont: 'Arial 12 pt',
    cdsFileName: 'Wiley Document.cds',
  },
];

export interface ChemicalStyle {
  preset: JournalPreset;
  atom_font_size: number;
  bond_length: number;
  bond_stroke_width: number;
  bold_width: number;
  double_bond_spacing: number;
  hash_spacing: number;
  atom_label_margin: number;
  chain_angle_deg: number;
  show_terminal_carbons: boolean;
  show_atom_numbers: boolean;
  show_stereochemistry: boolean;
  bg_color: string;
  fg_color: string;
  atom_font_family?: string;
  caption_font_family?: string;
  caption_font_size?: number;
}

export const DEFAULT_CHEMICAL_STYLE: ChemicalStyle = {
  preset: 'ACS1996',
  atom_font_size: 11.5,
  bond_length: 42.0,
  bond_stroke_width: 1.8,
  bold_width: 5.5,
  double_bond_spacing: 4.8,
  hash_spacing: 3.0,
  atom_label_margin: 9.5,
  chain_angle_deg: 120.0,
  show_terminal_carbons: false,
  show_atom_numbers: false,
  show_stereochemistry: true,
  bg_color: '#ffffff',
  fg_color: '#0f172a',
};

export interface PageMargins {
  top_mm: number;
  bottom_mm: number;
  left_mm: number;
  right_mm: number;
}

export type PaperSize = 'A4' | 'A3' | 'Letter' | 'Legal' | 'B5' | 'Custom' | { Custom: { width_mm: number; height_mm: number } };
export type PageOrientation = 'Portrait' | 'Landscape';

export interface PageSetupConfig {
  paper_size: PaperSize;
  orientation: PageOrientation;
  margins: PageMargins;
  scale_percent: number;
  show_page_boundary: boolean;
  show_tile_grid: boolean;
  tiles_across: number;
  tiles_down: number;
  print_document_title: boolean;
  /** Authoritative printable content width in PostScript pt (matches CDXML <page> width) */
  content_width_pt?: number | null;
  /** Authoritative printable content height in PostScript pt (matches CDXML <page> height) */
  content_height_pt?: number | null;
  /** Authoritative print margins in PostScript pt: [top, left, bottom, right] */
  print_margins_pt?: [number, number, number, number] | null;
  /** Whether document uses Poster drawing space */
  is_poster?: boolean;
  /** Whether to draw corner print trim marks */
  print_trim_marks?: boolean;
}

export const DEFAULT_PAGE_SETUP: PageSetupConfig = {
  paper_size: 'Letter',
  orientation: 'Portrait',
  margins: { top_mm: 12.7, bottom_mm: 12.7, left_mm: 12.7, right_mm: 12.7 },
  scale_percent: 100.0,
  show_page_boundary: true,
  show_tile_grid: false,
  tiles_across: 1,
  tiles_down: 1,
  print_document_title: true,
  content_width_pt: 540.0,
  content_height_pt: 720.0,
  print_margins_pt: [36.0, 36.0, 36.0, 36.0],
  is_poster: false,
  print_trim_marks: false,
};

export interface PageGeometryPt {
  /** Printable content area [minX, minY, maxX, maxY] in world pt (origin at 0,0) */
  contentRect: [number, number, number, number];
  /** Outer paper sheet [minX, minY, maxX, maxY] in world pt (extended outward by PrintMargins) */
  sheetRect: [number, number, number, number];
  /** Margins [top, left, bottom, right] in scaled pt */
  marginsPt: [number, number, number, number];
  cols: number;
  rows: number;
  isPoster: boolean;
  printTrimMarks: boolean;
}

/**
 * Compute authoritative paper & printable area geometry in world coordinates (pt),
 * strictly aligned with ChemDraw's <page BoundingBox="0 0 W H"> + PrintMargins.
 */
export function getPageGeometryPt(pageSetup?: PageSetupConfig): PageGeometryPt {
  const ps = pageSetup || DEFAULT_PAGE_SETUP;
  const MM_TO_PT = 72.0 / 25.4;
  const scale = (ps.scale_percent || 100.0) / 100.0;
  const cols = Math.max(1, ps.tiles_across || 1);
  const rows = Math.max(1, ps.tiles_down || 1);

  const rawMargins: [number, number, number, number] = ps.print_margins_pt
    ? [ps.print_margins_pt[0], ps.print_margins_pt[1], ps.print_margins_pt[2], ps.print_margins_pt[3]]
    : [
        (ps.margins?.top_mm ?? 12.7) * MM_TO_PT,
        (ps.margins?.left_mm ?? 12.7) * MM_TO_PT,
        (ps.margins?.bottom_mm ?? 12.7) * MM_TO_PT,
        (ps.margins?.right_mm ?? 12.7) * MM_TO_PT,
      ];

  let contentW: number;
  let contentH: number;

  if (
    typeof ps.content_width_pt === 'number' &&
    ps.content_width_pt >= 100 &&
    typeof ps.content_height_pt === 'number' &&
    ps.content_height_pt >= 100
  ) {
    contentW = ps.content_width_pt;
    contentH = ps.content_height_pt;
  } else {
    let singleW = 612.0; // Letter default
    let singleH = 792.0;
    const sz = ps.paper_size;
    if (sz === 'A4') {
      singleW = 595.28;
      singleH = 841.89;
    } else if (sz === 'A3') {
      singleW = 841.89;
      singleH = 1190.55;
    } else if (sz === 'B5') {
      singleW = 515.9;
      singleH = 728.5;
    } else if (sz === 'Legal') {
      singleW = 612.0;
      singleH = 1008.0;
    } else if (typeof sz === 'object' && sz !== null && 'Custom' in sz) {
      singleW = Math.max(100, sz.Custom.width_mm * MM_TO_PT);
      singleH = Math.max(100, sz.Custom.height_mm * MM_TO_PT);
    }

    if (ps.orientation === 'Landscape' && singleW < singleH) {
      const tmp = singleW;
      singleW = singleH;
      singleH = tmp;
    }

    const [mt, ml, mb, mr] = rawMargins;
    contentW = Math.max(100, singleW - ml - mr) * cols;
    contentH = Math.max(100, singleH - mt - mb) * rows;
  }

  const mt = rawMargins[0] * scale;
  const ml = rawMargins[1] * scale;
  const mb = rawMargins[2] * scale;
  const mr = rawMargins[3] * scale;
  const cw = contentW * scale;
  const ch = contentH * scale;

  return {
    contentRect: [0, 0, cw, ch],
    sheetRect: [-ml, -mt, cw + mr, ch + mb],
    marginsPt: [mt, ml, mb, mr],
    cols,
    rows,
    isPoster: Boolean(ps.is_poster),
    printTrimMarks: Boolean(ps.print_trim_marks),
  };
}

export interface DocumentMetadata {
  title: string;
  author: string;
  organization: string;
  comments: string;
  keywords: string[];
  created_at: number;
  updated_at: number;
  custom_properties: Record<string, string>;
}

import { t } from '../i18n';

export function getStationeryDisplayName(preset: StationeryPresetMeta): string {
  return t(`stationery.${preset.id}`, preset.name);
}

export function getStationeryDescription(preset: StationeryPresetMeta): string {
  return t(`stationery_desc.${preset.id}`, preset.description);
}
