import type {
  ActiveBracketPreset,
  ActiveShapePreset,
  ChemTool,
  OrbitalPresetId,
} from '@/types/chem';
import type { DocumentManager } from '@/store/documentStore';

export interface SubToolVariantDef {
  variantKey: string;
  tool: ChemTool;
  labelKey: string;
  labelFallback: string;
  graphic: string;
  categoryKey?: string;
  categoryFallback?: string;
  hotkeyHint?: string;
  preset?: {
    shape?: ActiveShapePreset;
    bracket?: ActiveBracketPreset;
    orbital?: OrbitalPresetId;
    arrowStroke?: 'plain' | 'dashed' | 'bold';
  };
}

export type SemanticToolSectionId =
  | 'select_edit'
  | 'bonds_chains'
  | 'rings_templates'
  | 'reactions_graphics'
  | 'orbitals_lab';

export interface MasterToolSlotDef {
  slotId: string;
  section: SemanticToolSectionId;
  titleKey: string;
  titleFallback: string;
  hotkey?: string;
  defaultTool: ChemTool;
  defaultGraphic: string;
  isTemplateLibrary?: boolean;
  variants?: SubToolVariantDef[];
}

export const MODERN_CHEM_TOOL_SLOTS: MasterToolSlotDef[] = [
  // =========================================================================
  // 1. Select & Edit (4 slots -> 2 rows x 2 cols)
  // =========================================================================
  {
    slotId: 'slot_select',
    section: 'select_edit',
    titleKey: 'chem_dock.slot_select',
    titleFallback: 'Selection Tools',
    hotkey: 'V',
    defaultTool: 'marquee',
    defaultGraphic: 'Main_Marquee',
    variants: [
      {
        variantKey: 'sel_marquee',
        tool: 'marquee',
        labelKey: 'chem_dock.var.marquee',
        labelFallback: 'Marquee Rectangular Select',
        graphic: 'Main_Marquee',
        hotkeyHint: 'V',
      },
      {
        variantKey: 'sel_lasso',
        tool: 'lasso',
        labelKey: 'chem_dock.var.lasso',
        labelFallback: 'Freehand Lasso Select',
        graphic: 'Main_Lasso',
        hotkeyHint: 'V',
      },
    ],
  },
  {
    slotId: 'slot_perspective',
    section: 'select_edit',
    titleKey: 'chem_main.StructurePerspective_ButtonID',
    titleFallback: '3D Perspective Rotate',
    defaultTool: 'rotate_3d',
    defaultGraphic: 'Main_Structure_Perspective',
  },
  {
    slotId: 'slot_text',
    section: 'select_edit',
    titleKey: 'chem_main.Text_ButtonID',
    titleFallback: 'Text / Atom Label',
    hotkey: 'T',
    defaultTool: 'text',
    defaultGraphic: 'Main_Text',
  },
  {
    slotId: 'slot_eraser',
    section: 'select_edit',
    titleKey: 'chem_main.Eraser_ButtonID',
    titleFallback: 'Eraser',
    hotkey: 'E',
    defaultTool: 'eraser',
    defaultGraphic: 'Main_Eraser',
  },

  // =========================================================================
  // 2. Bonds & Carbon Chains (4 slots -> 2 rows x 2 cols)
  // =========================================================================
  {
    slotId: 'slot_bond_single',
    section: 'bonds_chains',
    titleKey: 'chem_main.SolidBond_ButtonID',
    titleFallback: 'Solid Single Bond',
    hotkey: '1',
    defaultTool: 'bond_single',
    defaultGraphic: 'Main_Solid_Bond',
  },
  {
    slotId: 'slot_bond_multiple',
    section: 'bonds_chains',
    titleKey: 'chem_main.MultipBonds_ButtonID',
    titleFallback: 'Multiple & Query Bonds',
    hotkey: '2',
    defaultTool: 'bond_double',
    defaultGraphic: 'MB_DoubleBond',
    variants: [
      {
        variantKey: 'mb_double',
        tool: 'bond_double',
        labelKey: 'chem_variant.MB_DoubleBond',
        labelFallback: 'Double Bond',
        graphic: 'MB_DoubleBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
        hotkeyHint: '2',
      },
      {
        variantKey: 'mb_triple',
        tool: 'bond_triple',
        labelKey: 'chem_variant.MB_TripleBond',
        labelFallback: 'Triple Bond',
        graphic: 'MB_TripleBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
      },
      {
        variantKey: 'mb_quadruple',
        tool: 'bond_quadruple',
        labelKey: 'chem_variant.MB_QuadrupleBond',
        labelFallback: 'Quadruple Bond',
        graphic: 'MB_QuadrupleBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
      },
      {
        variantKey: 'mb_dative',
        tool: 'bond_dative',
        labelKey: 'chem_variant.MB_DativeBond',
        labelFallback: 'Dative / Coordinate Bond',
        graphic: 'MB_DativeBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
      },
      {
        variantKey: 'mb_bold_double',
        tool: 'bond_bold_double',
        labelKey: 'chem_variant.MB_BoldDoubleBond',
        labelFallback: 'Bold Double Bond',
        graphic: 'MB_BoldDoubleBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
      },
      {
        variantKey: 'mb_dashed_double',
        tool: 'bond_dashed_double',
        labelKey: 'chem_variant.MB_DashedDoubleBond',
        labelFallback: 'Aromatic / Delocalized Double',
        graphic: 'MB_DashedDoubleBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
      },
      {
        variantKey: 'mb_double_either',
        tool: 'bond_double_either',
        labelKey: 'chem_variant.MB_DoubleEitherBond',
        labelFallback: 'Cis/Trans Either Double',
        graphic: 'MB_DoubleEitherBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
      },
      {
        variantKey: 'mb_tautomeric',
        tool: 'bond_double_dashed',
        labelKey: 'chem_variant.MB_DoubleDashedDoubleBond',
        labelFallback: 'Tautomeric Double Bond',
        graphic: 'MB_DoubleDashedDoubleBond',
        categoryKey: 'chem_dock.cat.covalent',
        categoryFallback: 'Multiple & Coordination',
      },
      {
        variantKey: 'mb_any',
        tool: 'bond_any',
        labelKey: 'chem_variant.MB_AnyBond',
        labelFallback: 'Any Bond (Query)',
        graphic: 'MB_AnyBond',
        categoryKey: 'chem_dock.cat.query_bonds',
        categoryFallback: 'Substructure Query',
      },
      {
        variantKey: 'mb_s_or_d',
        tool: 'bond_single_or_double',
        labelKey: 'chem_variant.MB_SingleOrDoubleBond',
        labelFallback: 'Single or Double',
        graphic: 'MB_SingleOrDoubleBond',
        categoryKey: 'chem_dock.cat.query_bonds',
        categoryFallback: 'Substructure Query',
      },
      {
        variantKey: 'mb_s_or_a',
        tool: 'bond_single_or_aromatic',
        labelKey: 'chem_variant.MB_SingleOrAromaticBond',
        labelFallback: 'Single or Aromatic',
        graphic: 'MB_SingleOrAromaticBond',
        categoryKey: 'chem_dock.cat.query_bonds',
        categoryFallback: 'Substructure Query',
      },
      {
        variantKey: 'mb_d_or_a',
        tool: 'bond_double_or_aromatic',
        labelKey: 'chem_variant.MB_DoubleOrAromaticBond',
        labelFallback: 'Double or Aromatic',
        graphic: 'MB_DoubleOrAromaticBond',
        categoryKey: 'chem_dock.cat.query_bonds',
        categoryFallback: 'Substructure Query',
      },
    ],
  },
  {
    slotId: 'slot_bond_stereo',
    section: 'bonds_chains',
    titleKey: 'chem_dock.slot_stereo_bonds',
    titleFallback: 'Stereo & Weak Bonds',
    hotkey: 'W',
    defaultTool: 'bond_wedged',
    defaultGraphic: 'Main_Wedged_Bond',
    variants: [
      {
        variantKey: 'st_wedged',
        tool: 'bond_wedged',
        labelKey: 'chem_main.WedgedBond_ButtonID',
        labelFallback: 'Solid Wedge (Up)',
        graphic: 'Main_Wedged_Bond',
        categoryKey: 'chem_dock.cat.stereo',
        categoryFallback: '3D Stereochemistry',
        hotkeyHint: 'W',
      },
      {
        variantKey: 'st_hashed_wedged',
        tool: 'bond_hashed_wedged',
        labelKey: 'chem_main.HashedWedgedBond_ButtonID',
        labelFallback: 'Hashed Wedge (Down)',
        graphic: 'Main_Hashed_Wedged_Bond',
        categoryKey: 'chem_dock.cat.stereo',
        categoryFallback: '3D Stereochemistry',
      },
      {
        variantKey: 'st_bold',
        tool: 'bond_bold',
        labelKey: 'chem_main.BoldBond_ButtonID',
        labelFallback: 'Bold Projection Bond',
        graphic: 'Main_Bold_Bond',
        categoryKey: 'chem_dock.cat.stereo',
        categoryFallback: '3D Stereochemistry',
      },
      {
        variantKey: 'st_hashed',
        tool: 'bond_hashed',
        labelKey: 'chem_main.HashedBond_ButtonID',
        labelFallback: 'Hashed Projection Bond',
        graphic: 'Main_Hashed_Bond',
        categoryKey: 'chem_dock.cat.stereo',
        categoryFallback: '3D Stereochemistry',
      },
      {
        variantKey: 'st_hollow_wedge',
        tool: 'bond_hollow_wedge',
        labelKey: 'chem_main.HollowWedgedBond_ButtonID',
        labelFallback: 'Hollow Wedge',
        graphic: 'Main_Hollow_Wedged_Bond',
        categoryKey: 'chem_dock.cat.stereo',
        categoryFallback: '3D Stereochemistry',
      },
      {
        variantKey: 'st_wavy',
        tool: 'bond_wavy',
        labelKey: 'chem_main.WavyBond_ButtonID',
        labelFallback: 'Wavy (Unknown Stereo)',
        graphic: 'Main_Wavy_Bond',
        categoryKey: 'chem_dock.cat.stereo',
        categoryFallback: '3D Stereochemistry',
      },
      {
        variantKey: 'st_dotted',
        tool: 'bond_dotted',
        labelKey: 'chem_variant.Main_Dotted_Bond',
        labelFallback: 'Hydrogen / Dotted Bond',
        graphic: 'Main_Dotted_Bond',
        categoryKey: 'chem_dock.cat.weak_bonds',
        categoryFallback: 'Hydrogen & Dashed',
      },
      {
        variantKey: 'st_dashed',
        tool: 'bond_dashed',
        labelKey: 'chem_variant.Main_Dashed_Bond',
        labelFallback: 'Dashed Coordination Bond',
        graphic: 'Main_Dashed_Bond',
        categoryKey: 'chem_dock.cat.weak_bonds',
        categoryFallback: 'Hydrogen & Dashed',
      },
    ],
  },
  {
    slotId: 'slot_chains',
    section: 'bonds_chains',
    titleKey: 'chem_main.Chain_ButtonID',
    titleFallback: 'Carbon Chains',
    hotkey: '⇧X',
    defaultTool: 'chain_acyclic',
    defaultGraphic: 'Main_Acyclic_Chain',
    variants: [
      {
        variantKey: 'ch_acyclic',
        tool: 'chain_acyclic',
        labelKey: 'chem_variant.Main_Acyclic_Chain',
        labelFallback: 'Acyclic Zigzag Chain',
        graphic: 'Main_Acyclic_Chain',
        hotkeyHint: '⇧X',
      },
      {
        variantKey: 'ch_snaking',
        tool: 'chain_snaking',
        labelKey: 'chem_variant.Main_Snaking_Chain',
        labelFallback: 'Freeform Snaking Chain',
        graphic: 'Main_Snaking_Chain',
      },
    ],
  },

  // =========================================================================
  // 3. Rings & Structure Templates (4 slots -> 2 rows x 2 cols)
  // =========================================================================
  {
    slotId: 'slot_ring_benzene',
    section: 'rings_templates',
    titleKey: 'chem_main.Benzene_ButtonID',
    titleFallback: 'Benzene Ring',
    defaultTool: 'ring_benzene',
    defaultGraphic: 'Main_Benzene',
  },
  {
    slotId: 'slot_ring_cyclohexane',
    section: 'rings_templates',
    titleKey: 'chem_main.Cyclohexane_ButtonID',
    titleFallback: 'Cyclohexane Ring',
    defaultTool: 'ring_cyclohexane',
    defaultGraphic: 'Main_Cyclohexane',
  },
  {
    slotId: 'slot_rings_more',
    section: 'rings_templates',
    titleKey: 'chem_dock.slot_rings_more',
    titleFallback: 'Ring Systems & Chairs',
    hotkey: 'R',
    defaultTool: 'ring_cyclopentane',
    defaultGraphic: 'Main_Cyclopentane',
    variants: [
      {
        variantKey: 'rg_5',
        tool: 'ring_cyclopentane',
        labelKey: 'chem_main.Cyclopentane_ButtonID',
        labelFallback: 'Cyclopentane (5-Ring)',
        graphic: 'Main_Cyclopentane',
        categoryKey: 'chem_dock.cat.carbocycles',
        categoryFallback: 'Carbocycles (3–8)',
        hotkeyHint: 'R',
      },
      {
        variantKey: 'rg_3',
        tool: 'ring_cyclopropane',
        labelKey: 'chem_main.Cyclopropane_ButtonID',
        labelFallback: 'Cyclopropane (3-Ring)',
        graphic: 'Main_Cyclopropane',
        categoryKey: 'chem_dock.cat.carbocycles',
        categoryFallback: 'Carbocycles (3–8)',
      },
      {
        variantKey: 'rg_4',
        tool: 'ring_cyclobutane',
        labelKey: 'chem_main.Cyclobutane_ButtonID',
        labelFallback: 'Cyclobutane (4-Ring)',
        graphic: 'Main_Cyclobutane',
        categoryKey: 'chem_dock.cat.carbocycles',
        categoryFallback: 'Carbocycles (3–8)',
      },
      {
        variantKey: 'rg_7',
        tool: 'ring_cycloheptane',
        labelKey: 'chem_main.Cycloheptane_ButtonID',
        labelFallback: 'Cycloheptane (7-Ring)',
        graphic: 'Main_Cycloheptane',
        categoryKey: 'chem_dock.cat.carbocycles',
        categoryFallback: 'Carbocycles (3–8)',
      },
      {
        variantKey: 'rg_8',
        tool: 'ring_cyclooctane',
        labelKey: 'chem_main.Cyclooctane_ButtonID',
        labelFallback: 'Cyclooctane (8-Ring)',
        graphic: 'Main_Cyclooctane',
        categoryKey: 'chem_dock.cat.carbocycles',
        categoryFallback: 'Carbocycles (3–8)',
      },
      {
        variantKey: 'rg_cp',
        tool: 'ring_cyclopentadiene',
        labelKey: 'chem_main.Cyclopentadiene_ButtonID',
        labelFallback: 'Cyclopentadiene',
        graphic: 'Main_Cyclopentadiene',
        categoryKey: 'chem_dock.cat.carbocycles',
        categoryFallback: 'Carbocycles (3–8)',
      },
      {
        variantKey: 'rg_chair1',
        tool: 'ring_chair',
        labelKey: 'chem_main.ChairCyclohexane1_ButtonID',
        labelFallback: 'Chair Cyclohexane (Left)',
        graphic: 'Main_Chair_Cyclohexane1',
        categoryKey: 'chem_dock.cat.conformers',
        categoryFallback: '3D Chair Conformers',
      },
      {
        variantKey: 'rg_chair2',
        tool: 'ring_chair2',
        labelKey: 'chem_main.ChairCyclohexane2_ButtonID',
        labelFallback: 'Chair Cyclohexane (Right)',
        graphic: 'Main_Chair_Cyclohexane2',
        categoryKey: 'chem_dock.cat.conformers',
        categoryFallback: '3D Chair Conformers',
      },
    ],
  },
  {
    slotId: 'slot_templates',
    section: 'rings_templates',
    titleKey: 'chem_main.Templates_ButtonID',
    titleFallback: 'Templates Library',
    defaultTool: 'template',
    defaultGraphic: 'Main_Templates',
    isTemplateLibrary: true,
  },

  // =========================================================================
  // 4. Reactions, Brackets, Charges & CAD Shapes (4 slots -> 2 rows x 2 cols)
  // =========================================================================
  {
    slotId: 'slot_arrows',
    section: 'reactions_graphics',
    titleKey: 'chem_main.Arrow_ButtonID',
    titleFallback: 'Reaction & Mechanism Arrows',
    hotkey: 'A',
    defaultTool: 'arrow_reaction',
    defaultGraphic: 'Arrow_Large_Solid',
    variants: [
      {
        variantKey: 'ar_solid',
        tool: 'arrow_reaction',
        labelKey: 'chem_dock.var.arrow_solid',
        labelFallback: 'Reaction Arrow (→)',
        graphic: 'Arrow_Large_Solid',
        categoryKey: 'chem_dock.cat.rxn_arrows',
        categoryFallback: 'Reaction Arrows',
        hotkeyHint: 'A',
        preset: { arrowStroke: 'plain' },
      },
      {
        variantKey: 'ar_bold',
        tool: 'arrow_reaction',
        labelKey: 'chem_dock.var.arrow_bold',
        labelFallback: 'Bold Emphasis Arrow',
        graphic: 'Arrow_Large_Bold',
        categoryKey: 'chem_dock.cat.rxn_arrows',
        categoryFallback: 'Reaction Arrows',
        preset: { arrowStroke: 'bold' },
      },
      {
        variantKey: 'ar_dashed',
        tool: 'arrow_dashed',
        labelKey: 'chem_dock.var.arrow_dashed',
        labelFallback: 'Theoretical / Dashed (⇢)',
        graphic: 'Arrow_Large_Dashed',
        categoryKey: 'chem_dock.cat.rxn_arrows',
        categoryFallback: 'Reaction Arrows',
        preset: { arrowStroke: 'dashed' },
      },
      {
        variantKey: 'ar_failed',
        tool: 'arrow_failed',
        labelKey: 'chem_dock.var.arrow_failed',
        labelFallback: 'Failed Reaction (↛)',
        graphic: 'Arrow_Large_NoGo_Cross',
        categoryKey: 'chem_dock.cat.rxn_arrows',
        categoryFallback: 'Reaction Arrows',
        preset: { arrowStroke: 'plain' },
      },
      {
        variantKey: 'ar_retro',
        tool: 'arrow_retrosynthetic',
        labelKey: 'chem_dock.var.arrow_retro',
        labelFallback: 'Retrosynthetic (⇒)',
        graphic: 'Arrow_Large_Retrosynthetic',
        categoryKey: 'chem_dock.cat.rxn_arrows',
        categoryFallback: 'Reaction Arrows',
        preset: { arrowStroke: 'plain' },
      },
      {
        variantKey: 'ar_eq',
        tool: 'arrow_equilibrium',
        labelKey: 'chem_dock.var.arrow_eq',
        labelFallback: 'Equilibrium (⇌)',
        graphic: 'Arrow_Large_Equilibrium',
        categoryKey: 'chem_dock.cat.mech_arrows',
        categoryFallback: 'Equilibrium & Electron Flow',
        preset: { arrowStroke: 'plain' },
      },
      {
        variantKey: 'ar_res',
        tool: 'arrow_resonance',
        labelKey: 'chem_dock.var.arrow_res',
        labelFallback: 'Resonance (↔)',
        graphic: 'Arrow_Large_Resonance',
        categoryKey: 'chem_dock.cat.mech_arrows',
        categoryFallback: 'Equilibrium & Electron Flow',
        preset: { arrowStroke: 'plain' },
      },
      {
        variantKey: 'ar_curved_2e',
        tool: 'arrow_curved',
        labelKey: 'chem_dock.var.arrow_2e',
        labelFallback: '2e⁻ Electron Pair Push (↷)',
        graphic: 'Arrow_120_Solid_CW',
        categoryKey: 'chem_dock.cat.mech_arrows',
        categoryFallback: 'Equilibrium & Electron Flow',
        preset: { arrowStroke: 'plain' },
      },
      {
        variantKey: 'ar_curved_1e',
        tool: 'arrow_curved_half',
        labelKey: 'chem_dock.var.arrow_1e',
        labelFallback: '1e⁻ Radical Fishhook (⤻)',
        graphic: 'Arrow_120_Single_CW',
        categoryKey: 'chem_dock.cat.mech_arrows',
        categoryFallback: 'Equilibrium & Electron Flow',
        preset: { arrowStroke: 'plain' },
      },
    ],
  },
  {
    slotId: 'slot_brackets',
    section: 'reactions_graphics',
    titleKey: 'chem_main.Bracket_ButtonID',
    titleFallback: 'Brackets & Polymers',
    defaultTool: 'bracket_polymer',
    defaultGraphic: 'Bracket_SquareBrackets',
    variants: [
      {
        variantKey: 'br_polymer',
        tool: 'bracket_polymer',
        labelKey: 'chem_variant.Bracket_Polymer',
        labelFallback: 'Polymer Repeat [ ]ₙ',
        graphic: 'Bracket_SquareBrackets',
        preset: { bracket: { bracketType: 'polymer', subscript: 'n' } },
      },
      {
        variantKey: 'br_square',
        tool: 'bracket_square',
        labelKey: 'chem_variant.Bracket_SquareBrackets',
        labelFallback: 'Square Brackets [ ]',
        graphic: 'Bracket_SquareBrackets',
        preset: { bracket: { bracketType: 'square', subscript: '' } },
      },
      {
        variantKey: 'br_round',
        tool: 'bracket_curve',
        labelKey: 'chem_variant.Bracket_Parenthesis',
        labelFallback: 'Parentheses ( )',
        graphic: 'Bracket_Parenthesis',
        preset: { bracket: { bracketType: 'curve', subscript: '' } },
      },
      {
        variantKey: 'br_curly',
        tool: 'bracket_curve',
        labelKey: 'chem_variant.Bracket_CurlyBrackets',
        labelFallback: 'Curly Braces { }',
        graphic: 'Bracket_CurlyBrackets',
        preset: { bracket: { bracketType: 'curly', subscript: '' } },
      },
    ],
  },
  {
    slotId: 'slot_symbols',
    section: 'reactions_graphics',
    titleKey: 'chem_main.ChemicalSymbols_ButtonID',
    titleFallback: 'Charges & Radicals',
    defaultTool: 'charge_plus',
    defaultGraphic: 'Symbol_Plus',
    variants: [
      {
        variantKey: 'sym_plus',
        tool: 'charge_plus',
        labelKey: 'chem_variant.Symbol_Plus',
        labelFallback: 'Positive Charge (+)',
        graphic: 'Symbol_Plus',
        categoryKey: 'chem_dock.cat.charges',
        categoryFallback: 'Charges',
      },
      {
        variantKey: 'sym_minus',
        tool: 'charge_minus',
        labelKey: 'chem_variant.Symbol_Minus',
        labelFallback: 'Negative Charge (−)',
        graphic: 'Symbol_Minus',
        categoryKey: 'chem_dock.cat.charges',
        categoryFallback: 'Charges',
      },
      {
        variantKey: 'sym_dplus',
        tool: 'delta_plus',
        labelKey: 'chem_dock.var.delta_plus',
        labelFallback: 'Partial Positive (δ+)',
        graphic: 'Symbol_CirclePlus',
        categoryKey: 'chem_dock.cat.charges',
        categoryFallback: 'Charges',
      },
      {
        variantKey: 'sym_dminus',
        tool: 'delta_minus',
        labelKey: 'chem_dock.var.delta_minus',
        labelFallback: 'Partial Negative (δ−)',
        graphic: 'Symbol_CircleMinus',
        categoryKey: 'chem_dock.cat.charges',
        categoryFallback: 'Charges',
      },
      {
        variantKey: 'sym_radical',
        tool: 'radical',
        labelKey: 'chem_variant.Symbol_Radical',
        labelFallback: 'Radical Electron (•)',
        graphic: 'Symbol_Radical',
        categoryKey: 'chem_dock.cat.radicals',
        categoryFallback: 'Radicals & Lone Pairs',
      },
      {
        variantKey: 'sym_lonepair',
        tool: 'lone_pair',
        labelKey: 'chem_variant.Symbol_DoubleRadical',
        labelFallback: 'Lone Pair (:)',
        graphic: 'Symbol_DoubleRadical',
        categoryKey: 'chem_dock.cat.radicals',
        categoryFallback: 'Radicals & Lone Pairs',
      },
    ],
  },
  {
    slotId: 'slot_shapes',
    section: 'reactions_graphics',
    titleKey: 'chem_main.Drawing_ButtonID',
    titleFallback: 'CAD Shapes & Curves',
    hotkey: 'G',
    defaultTool: 'shape_rect',
    defaultGraphic: 'Draw_Rectangle_Hollow',
    variants: [
      {
        variantKey: 'sh_rect_hollow',
        tool: 'shape_rect',
        labelKey: 'chem_variant.Draw_Rectangle_Hollow',
        labelFallback: 'Hollow Rectangle',
        graphic: 'Draw_Rectangle_Hollow',
        categoryKey: 'chem_dock.cat.closed_shapes',
        categoryFallback: 'Boxes & Ovals',
        hotkeyHint: 'G',
        preset: { shape: { shapeType: 'rectangle', filled: false, dashed: false } },
      },
      {
        variantKey: 'sh_rect_round',
        tool: 'shape_rect',
        labelKey: 'chem_dock.var.round_rect',
        labelFallback: 'Rounded Rectangle',
        graphic: 'Draw_Rectangle_Shadowed',
        categoryKey: 'chem_dock.cat.closed_shapes',
        categoryFallback: 'Boxes & Ovals',
        preset: { shape: { shapeType: 'round_rectangle', filled: false, dashed: false } },
      },
      {
        variantKey: 'sh_rect_filled',
        tool: 'shape_rect',
        labelKey: 'chem_variant.Draw_Rectangle_Solid',
        labelFallback: 'Filled Rectangle',
        graphic: 'Draw_Rectangle_Solid',
        categoryKey: 'chem_dock.cat.closed_shapes',
        categoryFallback: 'Boxes & Ovals',
        preset: { shape: { shapeType: 'rectangle', filled: true, dashed: false } },
      },
      {
        variantKey: 'sh_rect_dashed',
        tool: 'shape_rect',
        labelKey: 'chem_variant.Draw_Rectangle_Dashed',
        labelFallback: 'Dashed Frame Box',
        graphic: 'Draw_Rectangle_Dashed',
        categoryKey: 'chem_dock.cat.closed_shapes',
        categoryFallback: 'Boxes & Ovals',
        preset: { shape: { shapeType: 'rectangle', filled: false, dashed: true } },
      },
      {
        variantKey: 'sh_oval_hollow',
        tool: 'shape_oval',
        labelKey: 'chem_variant.Draw_Oval_Hollow',
        labelFallback: 'Hollow Oval',
        graphic: 'Draw_Oval_Hollow',
        categoryKey: 'chem_dock.cat.closed_shapes',
        categoryFallback: 'Boxes & Ovals',
        preset: { shape: { shapeType: 'oval', filled: false, dashed: false } },
      },
      {
        variantKey: 'sh_oval_filled',
        tool: 'shape_oval',
        labelKey: 'chem_variant.Draw_Oval_Solid',
        labelFallback: 'Filled Oval',
        graphic: 'Draw_Oval_Solid',
        categoryKey: 'chem_dock.cat.closed_shapes',
        categoryFallback: 'Boxes & Ovals',
        preset: { shape: { shapeType: 'oval', filled: true, dashed: false } },
      },
      {
        variantKey: 'sh_circle',
        tool: 'shape_oval',
        labelKey: 'chem_variant.Draw_Circle_Hollow',
        labelFallback: 'Exact Circle',
        graphic: 'Draw_Circle_Hollow',
        categoryKey: 'chem_dock.cat.closed_shapes',
        categoryFallback: 'Boxes & Ovals',
        preset: { shape: { shapeType: 'circle', filled: false, dashed: false } },
      },
      {
        variantKey: 'sh_line_solid',
        tool: 'shape_rect',
        labelKey: 'chem_variant.Draw_Line',
        labelFallback: 'Solid Line Segment',
        graphic: 'Draw_Line',
        categoryKey: 'chem_dock.cat.lines_curves',
        categoryFallback: 'Lines & Bezier Curves',
        preset: { shape: { shapeType: 'line', filled: false, dashed: false } },
      },
      {
        variantKey: 'sh_line_dashed',
        tool: 'shape_rect',
        labelKey: 'chem_variant.Draw_Line_Dashed',
        labelFallback: 'Dashed Guide Line',
        graphic: 'Draw_Line_Dashed',
        categoryKey: 'chem_dock.cat.lines_curves',
        categoryFallback: 'Lines & Bezier Curves',
        preset: { shape: { shapeType: 'line', filled: false, dashed: true } },
      },
      {
        variantKey: 'sh_bezier',
        tool: 'pen_curve',
        labelKey: 'chem_variant.Pen_DrawCurve',
        labelFallback: 'Smooth Bezier Spline',
        graphic: 'Pen_DrawCurve',
        categoryKey: 'chem_dock.cat.lines_curves',
        categoryFallback: 'Lines & Bezier Curves',
      },
    ],
  },

  // =========================================================================
  // 5. Atomic/Molecular Orbitals & Lab/Query Tools (2 slots -> 1 row x 2 cols)
  // =========================================================================
  {
    slotId: 'slot_orbitals',
    section: 'orbitals_lab',
    titleKey: 'chem_main.Orbitals_ButtonID',
    titleFallback: 'Molecular Orbitals',
    defaultTool: 'orbital',
    defaultGraphic: 'Orbitals_p_Shaded',
    variants: [
      {
        variantKey: 'orb_pz',
        tool: 'orbital',
        labelKey: 'plugin_orbitals.pv_name',
        labelFallback: 'pz Vertical Dumbbell',
        graphic: 'Orbitals_p_Shaded',
        preset: { orbital: 'p_orbital_v' },
      },
      {
        variantKey: 'orb_px',
        tool: 'orbital',
        labelKey: 'plugin_orbitals.ph_name',
        labelFallback: 'px Horizontal Dumbbell',
        graphic: 'Orbitals_p_Solid',
        preset: { orbital: 'p_orbital_h' },
      },
      {
        variantKey: 'orb_s',
        tool: 'orbital',
        labelKey: 'plugin_orbitals.s_name',
        labelFallback: 's Spherical Orbital',
        graphic: 'Orbitals_s_Shaded',
        preset: { orbital: 's_orbital' },
      },
      {
        variantKey: 'orb_sp3',
        tool: 'orbital',
        labelKey: 'plugin_orbitals.sp3_name',
        labelFallback: 'sp³ Hybrid Lobe',
        graphic: 'Orbitals_sp3_Shaded',
        preset: { orbital: 'single_lobe' },
      },
      {
        variantKey: 'orb_dxy',
        tool: 'orbital',
        labelKey: 'plugin_orbitals.d_clover_name',
        labelFallback: 'dxy Four-Lobe Clover',
        graphic: 'Orbitals_dxy_Shaded',
        preset: { orbital: 'd_orbital_clover' },
      },
      {
        variantKey: 'orb_dz2',
        tool: 'orbital',
        labelKey: 'plugin_orbitals.dz2_name',
        labelFallback: 'dz² Axial Torus Orbital',
        graphic: 'Orbitals_dz2_Shaded',
        preset: { orbital: 'd_z2' },
      },
    ],
  },
  {
    slotId: 'slot_lab_query',
    section: 'orbitals_lab',
    titleKey: 'chem_dock.slot_lab_query',
    titleFallback: 'Table, TLC & Query',
    defaultTool: 'table',
    defaultGraphic: 'TableTool',
    variants: [
      {
        variantKey: 'lab_table',
        tool: 'table',
        labelKey: 'chem_main.Table_ButtonID',
        labelFallback: 'Table Grid',
        graphic: 'TableTool',
      },
      {
        variantKey: 'lab_tlc',
        tool: 'tlc_plate',
        labelKey: 'chem_variant.TLCPlateTool',
        labelFallback: 'TLC Chromatography Plate',
        graphic: 'TLCPlateTool',
      },
      {
        variantKey: 'lab_query',
        tool: 'query_atom',
        labelKey: 'chem_main.Query_ButtonID',
        labelFallback: 'Query Atom Properties',
        graphic: 'Query_FreeSite',
      },
    ],
  },
];

// Shared reactive memory of selected variant per master slot (synced between hotkey cycling, main dock, and pinned pods)
const activeSlotVariantMemory = new Map<string, SubToolVariantDef>();
const slotMemoryListeners = new Set<() => void>();

export function getRememberedSlotVariant(slot: MasterToolSlotDef): SubToolVariantDef | null {
  return activeSlotVariantMemory.get(slot.slotId) ?? slot.variants?.[0] ?? null;
}

export function setRememberedSlotVariant(slotId: string, variant: SubToolVariantDef) {
  activeSlotVariantMemory.set(slotId, variant);
  slotMemoryListeners.forEach((cb) => cb());
}

export function subscribeSlotVariantMemory(cb: () => void): () => void {
  slotMemoryListeners.add(cb);
  return () => slotMemoryListeners.delete(cb);
}

export function isVariantCurrentlyActive(v: SubToolVariantDef, store: DocumentManager): boolean {
  if (store.activeTool !== v.tool) return false;
  if (v.preset?.orbital) {
    return store.activeOrbitalPreset === v.preset.orbital;
  }
  if (v.preset?.shape) {
    const cur = store.activeShapePreset;
    return (
      cur.shapeType === v.preset.shape.shapeType &&
      cur.filled === v.preset.shape.filled &&
      cur.dashed === v.preset.shape.dashed
    );
  }
  if (v.preset?.bracket) {
    const cur = store.activeBracketPreset;
    return (
      cur.bracketType === v.preset.bracket.bracketType &&
      (cur.subscript || '') === (v.preset.bracket.subscript || '')
    );
  }
  if (v.preset?.arrowStroke && v.tool === 'arrow_reaction') {
    return store.currentCurveSettings.strokeStyle === v.preset.arrowStroke;
  }
  return true;
}

export function isMasterSlotActive(slot: MasterToolSlotDef, store: DocumentManager): boolean {
  if (slot.variants && slot.variants.length > 0) {
    return slot.variants.some((v) => isVariantCurrentlyActive(v, store));
  }
  return store.activeTool === slot.defaultTool;
}

const BLANK_SPACE_HOTKEY_SLOTS: Record<string, string> = {
  v: 'slot_select',
  t: 'slot_text',
  e: 'slot_eraser',
  '1': 'slot_bond_single',
  '2': 'slot_bond_multiple',
  w: 'slot_bond_stereo',
  r: 'slot_rings_more',
  a: 'slot_arrows',
  g: 'slot_shapes',
};

/**
 * Handles blank-space single-key CAD tool activation & consecutive-press sub-tool cycling.
 * Returns `true` if `key` matched a drawing tool slot.
 */
export function activateOrCycleToolByHotkey(key: string, store: DocumentManager): boolean {
  const slotId = BLANK_SPACE_HOTKEY_SLOTS[key.toLowerCase()];
  if (!slotId) return false;
  const slot = MODERN_CHEM_TOOL_SLOTS.find((s) => s.slotId === slotId);
  if (!slot) return false;

  if (!slot.variants || slot.variants.length === 0) {
    store.setActiveTool(slot.defaultTool);
    return true;
  }

  const alreadyInSlot = isMasterSlotActive(slot, store);
  const currentActiveIdx = slot.variants.findIndex((v) => isVariantCurrentlyActive(v, store));

  let targetVariant: SubToolVariantDef;
  if (alreadyInSlot && currentActiveIdx !== -1) {
    const nextIdx = (currentActiveIdx + 1) % slot.variants.length;
    targetVariant = slot.variants[nextIdx] ?? slot.variants[0]!;
  } else {
    targetVariant = getRememberedSlotVariant(slot) ?? slot.variants[0]!;
  }

  setRememberedSlotVariant(slot.slotId, targetVariant);
  store.setActiveToolWithPreset(targetVariant.tool, targetVariant.preset);
  return true;
}
