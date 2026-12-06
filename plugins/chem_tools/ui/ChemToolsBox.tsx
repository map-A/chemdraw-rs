import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useDocumentStore } from '@/store';
import { useToolboxStore, type DockPosition } from '@/store/toolboxStore';
import type { ChemTool, ElementSymbol } from '@/types/chem';
import { ChemIcon } from '@/components/ui/ChemIcon';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { TemplateThreeLevelMenu } from './TemplateThreeLevelMenu';
import { useTranslation } from '@/i18n';

interface SubToolItem {
  id: ChemTool;
  label: string;
  graphic: string;
}

interface ChemDrawButtonDef {
  col: number;
  row: number;
  id: string;
  title: string;
  defaultTool: ChemTool;
  graphic: string;
  variants?: SubToolItem[];
}

// 56 authentic ChemDraw arrows extracted from Arrows_Toolbar.xml
const CHEMDRAW_ARROWS: SubToolItem[] = [
  { id: 'arrow_reaction', label: 'Solid Arrow (Large)', graphic: 'Arrow_Large_Solid' },
  { id: 'arrow_reaction', label: 'Bold Arrow (Large)', graphic: 'Arrow_Large_Bold' },
  { id: 'arrow_dashed', label: 'Dashed Arrow (Large)', graphic: 'Arrow_Large_Dashed' },
  { id: 'arrow_reaction', label: 'One-Sided Left (Large)', graphic: 'Arrow_Large_OneSided_Left' },
  { id: 'arrow_reaction', label: 'One-Sided Right (Large)', graphic: 'Arrow_Large_OneSided_Right' },
  { id: 'arrow_resonance', label: 'Resonance Arrow (Large)', graphic: 'Arrow_Large_Resonance' },
  { id: 'arrow_failed', label: 'No Go Cross (Large)', graphic: 'Arrow_Large_NoGo_Cross' },
  { id: 'arrow_failed', label: 'No Go Hash (Large)', graphic: 'Arrow_Large_NoGo_Hash' },
  { id: 'arrow_reaction', label: 'Solid Arrow (Medium)', graphic: 'Arrow_Medium_Solid' },
  { id: 'arrow_reaction', label: 'Bold Arrow (Medium)', graphic: 'Arrow_Medium_Bold' },
  { id: 'arrow_dashed', label: 'Dashed Arrow (Medium)', graphic: 'Arrow_Medium_Dashed' },
  { id: 'arrow_reaction', label: 'One-Sided Left (Medium)', graphic: 'Arrow_Medium_OneSided_Left' },
  { id: 'arrow_reaction', label: 'One-Sided Right (Medium)', graphic: 'Arrow_Medium_OneSided_Right' },
  { id: 'arrow_resonance', label: 'Resonance Arrow (Medium)', graphic: 'Arrow_Medium_Resonance' },
  { id: 'arrow_failed', label: 'No Go Cross (Medium)', graphic: 'Arrow_Medium_NoGo_Cross' },
  { id: 'arrow_failed', label: 'No Go Hash (Medium)', graphic: 'Arrow_Medium_NoGo_Hash' },
  { id: 'arrow_reaction', label: 'Solid Arrow (Small)', graphic: 'Arrow_Small_Solid' },
  { id: 'arrow_reaction', label: 'Bold Arrow (Small)', graphic: 'Arrow_Small_Bold' },
  { id: 'arrow_dashed', label: 'Dashed Arrow (Small)', graphic: 'Arrow_Small_Dashed' },
  { id: 'arrow_reaction', label: 'One-Sided Left (Small)', graphic: 'Arrow_Small_OneSided_Left' },
  { id: 'arrow_reaction', label: 'One-Sided Right (Small)', graphic: 'Arrow_Small_OneSided_Right' },
  { id: 'arrow_resonance', label: 'Resonance Arrow (Small)', graphic: 'Arrow_Small_Resonance' },
  { id: 'arrow_failed', label: 'No Go Cross (Small)', graphic: 'Arrow_Small_NoGo_Cross' },
  { id: 'arrow_failed', label: 'No Go Hash (Small)', graphic: 'Arrow_Small_NoGo_Hash' },
  { id: 'arrow_retrosynthetic', label: 'Hollow Arrow (Large)', graphic: 'Arrow_Large_Hollow' },
  { id: 'arrow_retrosynthetic', label: 'Hollow Arrow (Medium)', graphic: 'Arrow_Medium_Hollow' },
  { id: 'arrow_retrosynthetic', label: 'Retrosynthetic Arrow (Large)', graphic: 'Arrow_Large_Retrosynthetic' },
  { id: 'arrow_retrosynthetic', label: 'Retrosynthetic Arrow (Small)', graphic: 'Arrow_Small_Retrosynthetic' },
  { id: 'arrow_equilibrium', label: 'Equilibrium (Large)', graphic: 'Arrow_Large_Equilibrium' },
  { id: 'arrow_equilibrium', label: 'Unbalanced Equilibrium (Large)', graphic: 'Arrow_Large_UnbalancedE' },
  { id: 'arrow_equilibrium', label: 'Equilibrium (Medium)', graphic: 'Arrow_Medium_Equilibrium' },
  { id: 'arrow_equilibrium', label: 'Unbalanced Equilibrium (Medium)', graphic: 'Arrow_Medium_UnbalancedE' },
  { id: 'arrow_equilibrium', label: 'Equilibrium (Small)', graphic: 'Arrow_Small_Equilibrium' },
  { id: 'arrow_equilibrium', label: 'Unbalanced Equilibrium (Small)', graphic: 'Arrow_Small_UnbalancedE' },
  { id: 'arrow_curved', label: 'Curved 180° CW', graphic: 'Arrow_180_CW' },
  { id: 'arrow_curved', label: 'Curved 180° CCW', graphic: 'Arrow_180_CCW' },
  { id: 'arrow_curved_half', label: 'Curved 180° Single CW', graphic: 'Arrow_180_Single_CW' },
  { id: 'arrow_curved_half', label: 'Curved 180° Single CCW', graphic: 'Arrow_180_Single_CCW' },
  { id: 'arrow_curved', label: 'Curved 180° Double', graphic: 'Arrow_180_Double' },
  { id: 'arrow_curved', label: 'Curved 120° Solid CW', graphic: 'Arrow_120_Solid_CW' },
  { id: 'arrow_curved', label: 'Curved 120° Solid CCW', graphic: 'Arrow_120_Solid_CCW' },
  { id: 'arrow_curved_half', label: 'Curved 120° Single CW', graphic: 'Arrow_120_Single_CW' },
  { id: 'arrow_curved_half', label: 'Curved 120° Single CCW', graphic: 'Arrow_120_Single_CCW' },
  { id: 'arrow_curved', label: 'Curved 120° Double', graphic: 'Arrow_120_Double' },
  { id: 'arrow_curved', label: 'Curved 90° CW', graphic: 'Arrow_90_CW' },
  { id: 'arrow_curved', label: 'Curved 90° CCW', graphic: 'Arrow_90_CCW' },
  { id: 'arrow_curved_half', label: 'Curved 90° Single CW', graphic: 'Arrow_90_Single_CW' },
  { id: 'arrow_curved_half', label: 'Curved 90° Single CCW', graphic: 'Arrow_90_Single_CCW' },
  { id: 'arrow_curved', label: 'Curved 90° Double', graphic: 'Arrow_90_Double' },
  { id: 'arrow_curved', label: 'Curved 270° CW', graphic: 'Arrow_270_CW' },
  { id: 'arrow_curved', label: 'Curved 270° CCW', graphic: 'Arrow_270_CCW' },
  { id: 'arrow_curved_half', label: 'Curved 270° Single CW', graphic: 'Arrow_270_Single_CW' },
  { id: 'arrow_curved_half', label: 'Curved 270° Single CCW', graphic: 'Arrow_270_Single_CCW' },
  { id: 'arrow_curved', label: 'Curved 2-Sided 270°', graphic: 'Arrow_2Sided_270' },
  { id: 'arrow_curved', label: 'Curved 270° Elliptical CW', graphic: 'Arrow_270_Eliptical_CW' },
  { id: 'arrow_curved', label: 'Curved 270° Elliptical CCW', graphic: 'Arrow_270_Eliptical_CCW' },
];

// Exact ChemDraw Professional 36 Main Tools in Authentic 18x2 Column Order
const CHEMDRAW_MAIN_BUTTONS: ChemDrawButtonDef[] = [
  {
    col: 1, row: 1, id: 'Lasso_ButtonID', title: 'Lasso Tool',
    defaultTool: 'lasso', graphic: 'Main_Lasso',
  },
  {
    col: 1, row: 2, id: 'Marquee_ButtonID', title: 'Marquee Tool',
    defaultTool: 'marquee', graphic: 'Main_Marquee',
  },
  {
    col: 2, row: 1, id: 'StructurePerspective_ButtonID', title: 'Structure Perspective',
    defaultTool: 'rotate_3d', graphic: 'Main_Structure_Perspective',
  },
  {
    col: 2, row: 2, id: 'Fragmentation_ButtonID', title: 'Fragmentation Tools',
    defaultTool: 'eraser', graphic: 'Fragmentation_MassFrag',
    variants: [
      { id: 'eraser', label: 'Mass Fragmentation', graphic: 'Fragmentation_MassFrag' },
      { id: 'eraser', label: 'Synthesis Cut', graphic: 'Fragmentation_Synthesis' },
      { id: 'eraser', label: 'Retrosynthesis Cut', graphic: 'Fragmentation_RetroSynth' },
    ],
  },
  {
    col: 3, row: 1, id: 'SolidBond_ButtonID', title: 'Solid Bond',
    defaultTool: 'bond_single', graphic: 'Main_Solid_Bond',
  },
  {
    col: 3, row: 2, id: 'Eraser_ButtonID', title: 'Eraser',
    defaultTool: 'eraser', graphic: 'Main_Eraser',
  },
  {
    col: 4, row: 1, id: 'MultipBonds_ButtonID', title: 'Multiple Bonds',
    defaultTool: 'bond_double', graphic: 'MB_DoubleBond',
    variants: [
      { id: 'bond_double', label: 'Double Bond', graphic: 'MB_DoubleBond' },
      { id: 'bond_dashed_double', label: 'Dashed Double Bond', graphic: 'MB_DashedDoubleBond' },
      { id: 'bond_double_either', label: 'Double Either Bond', graphic: 'MB_DoubleEitherBond' },
      { id: 'bond_triple', label: 'Triple Bond', graphic: 'MB_TripleBond' },
      { id: 'bond_bold_double', label: 'Bold Double Bond', graphic: 'MB_BoldDoubleBond' },
      { id: 'bond_double_dashed', label: 'Tautomeric Double Bond', graphic: 'MB_DoubleDashedDoubleBond' },
      { id: 'bond_dative', label: 'Dative Bond', graphic: 'MB_DativeBond' },
      { id: 'bond_quadruple', label: 'Quadruple Bond', graphic: 'MB_QuadrupleBond' },
      { id: 'bond_any', label: 'Any Bond', graphic: 'MB_AnyBond' },
      { id: 'bond_single_or_double', label: 'Single or Double Query Bond', graphic: 'MB_SingleOrDoubleBond' },
      { id: 'bond_single_or_aromatic', label: 'Single or Aromatic Query Bond', graphic: 'MB_SingleOrAromaticBond' },
      { id: 'bond_double_or_aromatic', label: 'Double or Aromatic Query Bond', graphic: 'MB_DoubleOrAromaticBond' },
    ],
  },
  {
    col: 4, row: 2, id: 'Text_ButtonID', title: 'Text / Atom Label',
    defaultTool: 'text', graphic: 'Main_Text',
  },
  {
    col: 5, row: 1, id: 'DottedDashed_ButtonID', title: 'Dotted & Dashed Bonds',
    defaultTool: 'bond_dashed', graphic: 'Main_Dashed_Bond',
    variants: [
      { id: 'bond_dotted', label: 'Hydrogen Bond (Dotted)', graphic: 'Main_Dotted_Bond' },
      { id: 'bond_dashed', label: 'Dashed Bond', graphic: 'Main_Dashed_Bond' },
    ],
  },
  {
    col: 5, row: 2, id: 'Pen_ButtonID', title: 'Pen Tools',
    defaultTool: 'pen_curve', graphic: 'Pen_DrawCurve',
    variants: [
      { id: 'pen_curve', label: 'Draw Bezier Curve', graphic: 'Pen_DrawCurve' },
      { id: 'pen_curve', label: 'Edit Curve Nodes', graphic: 'Pen_EditCurve' },
    ],
  },
  {
    col: 6, row: 1, id: 'HashedBond_ButtonID', title: 'Hashed Bond (Shift+H)',
    defaultTool: 'bond_hashed', graphic: 'Main_Hashed_Bond',
  },
  {
    col: 6, row: 2, id: 'Arrow_ButtonID', title: 'Arrow Tools',
    defaultTool: 'arrow_reaction', graphic: 'Arrow_Large_Equilibrium',
    variants: CHEMDRAW_ARROWS,
  },
  {
    col: 7, row: 1, id: 'HashedWedgedBond_ButtonID', title: 'Hashed Wedged Bond (H)',
    defaultTool: 'bond_hashed_wedged', graphic: 'Main_Hashed_Wedged_Bond',
  },
  {
    col: 7, row: 2, id: 'Orbitals_ButtonID', title: 'Orbitals',
    defaultTool: 'template', graphic: 'Orbitals_p_Shaded',
    variants: [
      { id: 'template', label: 'p Orbital (Shaded)', graphic: 'Orbitals_p_Shaded' },
      { id: 'template', label: 'p Orbital (Solid)', graphic: 'Orbitals_p_Solid' },
      { id: 'template', label: 's Orbital (Open)', graphic: 'Orbitals_s_Open' },
      { id: 'template', label: 's Orbital (Shaded)', graphic: 'Orbitals_s_Shaded' },
      { id: 'template', label: 's Orbital (Solid)', graphic: 'Orbitals_s_Solid' },
      { id: 'template', label: 'sp3 Hybrid (Shaded)', graphic: 'Orbitals_sp3_Shaded' },
      { id: 'template', label: 'sp3 Hybrid (Solid)', graphic: 'Orbitals_sp3_Solid' },
      { id: 'template', label: 'dxy Orbital (Shaded)', graphic: 'Orbitals_dxy_Shaded' },
      { id: 'template', label: 'dz2 Orbital (Shaded)', graphic: 'Orbitals_dz2_Shaded' },
      { id: 'template', label: 'Sigma Orbital (Shaded)', graphic: 'Orbitals_Sigma_Shaded' },
    ],
  },
  {
    col: 8, row: 1, id: 'BoldBond_ButtonID', title: 'Bold Bond (B)',
    defaultTool: 'bond_bold', graphic: 'Main_Bold_Bond',
  },
  {
    col: 8, row: 2, id: 'Drawing_ButtonID', title: 'Drawing Elements',
    defaultTool: 'shape_rect', graphic: 'Draw_Rectangle_Hollow',
    variants: [
      { id: 'shape_rect', label: 'Hollow Rectangle', graphic: 'Draw_Rectangle_Hollow' },
      { id: 'shape_rect', label: 'Solid Rectangle', graphic: 'Draw_Rectangle_Solid' },
      { id: 'shape_rect', label: 'Dashed Rectangle', graphic: 'Draw_Rectangle_Dashed' },
      { id: 'shape_rect', label: 'Shadowed Rectangle', graphic: 'Draw_Rectangle_Shadowed' },
      { id: 'shape_oval', label: 'Hollow Oval', graphic: 'Draw_Oval_Hollow' },
      { id: 'shape_oval', label: 'Solid Oval', graphic: 'Draw_Oval_Solid' },
      { id: 'shape_oval', label: 'Dashed Oval', graphic: 'Draw_Oval_Dashed' },
      { id: 'shape_oval', label: 'Hollow Circle', graphic: 'Draw_Circle_Hollow' },
      { id: 'shape_rect', label: 'Solid Line', graphic: 'Draw_Line' },
      { id: 'shape_rect', label: 'Dashed Line', graphic: 'Draw_Line_Dashed' },
      { id: 'shape_rect', label: 'Bold Line', graphic: 'Draw_Line_Bold' },
      { id: 'shape_rect', label: 'Wavy Line', graphic: 'Draw_Line_Wavy' },
    ],
  },
  {
    col: 9, row: 1, id: 'WedgedBond_ButtonID', title: 'Wedged Bond (W)',
    defaultTool: 'bond_wedged', graphic: 'Main_Wedged_Bond',
  },
  {
    col: 9, row: 2, id: 'Bracket_ButtonID', title: 'Brackets & Polymers',
    defaultTool: 'bracket_polymer', graphic: 'Bracket_SquareBrackets',
    variants: [
      { id: 'bracket_polymer', label: 'Polymer Bracket [ ]n', graphic: 'Bracket_SquareBrackets' },
      { id: 'bracket_square', label: 'Square Bracket [ ]', graphic: 'Bracket_SquareBrackets' },
      { id: 'bracket_curve', label: 'Parenthesis ( )', graphic: 'Bracket_Parenthesis' },
      { id: 'bracket_curve', label: 'Curly Brackets { }', graphic: 'Bracket_CurlyBrackets' },
      { id: 'bracket_square', label: 'Left Square Bracket [', graphic: 'Bracket_LeftSquareBracket' },
      { id: 'bracket_curve', label: 'Left Parenthesis (', graphic: 'Bracket_LeftParenthesis' },
      { id: 'bracket_curve', label: 'Double Dagger ‡', graphic: 'Bracket_DoubleDagger' },
    ],
  },
  {
    col: 10, row: 1, id: 'HollowWedgedBond_ButtonID', title: 'Hollow Wedged Bond',
    defaultTool: 'bond_hollow_wedge', graphic: 'Main_Hollow_Wedged_Bond',
  },
  {
    col: 10, row: 2, id: 'ChemicalSymbols_ButtonID', title: 'Chemical Symbols',
    defaultTool: 'charge_plus', graphic: 'Symbol_Plus',
    variants: [
      { id: 'charge_plus', label: 'Plus Charge (+)', graphic: 'Symbol_Plus' },
      { id: 'charge_minus', label: 'Minus Charge (-)', graphic: 'Symbol_Minus' },
      { id: 'charge_plus', label: 'Circled Plus ⊕', graphic: 'Symbol_CirclePlus' },
      { id: 'charge_minus', label: 'Circled Minus ⊖', graphic: 'Symbol_CircleMinus' },
      { id: 'radical', label: 'Radical Dot ·', graphic: 'Symbol_Radical' },
      { id: 'lone_pair', label: 'Lone Pair :', graphic: 'Symbol_DoubleRadical' },
      { id: 'charge_plus', label: 'Radical Cation •+', graphic: 'Symbol_RadicalCation' },
      { id: 'charge_minus', label: 'Radical Anion •−', graphic: 'Symbol_RadicalAnion' },
      { id: 'delta_plus', label: 'Partial Positive δ+', graphic: 'Symbol_CirclePlus' },
      { id: 'delta_minus', label: 'Partial Negative δ−', graphic: 'Symbol_CircleMinus' },
    ],
  },
  {
    col: 11, row: 1, id: 'WavyBond_ButtonID', title: 'Wavy Bond (Y)',
    defaultTool: 'bond_wavy', graphic: 'Main_Wavy_Bond',
  },
  {
    col: 11, row: 2, id: 'Query_ButtonID', title: 'Query Tools',
    defaultTool: 'query_atom', graphic: 'Query_ReactAtomAtomMap',
    variants: [
      { id: 'query_atom', label: 'Reaction Atom-Atom Map', graphic: 'Query_ReactAtomAtomMap' },
      { id: 'query_atom', label: 'Alternative Group', graphic: 'Query_AlternativeGroup' },
      { id: 'query_atom', label: 'Free Site', graphic: 'Query_FreeSite' },
      { id: 'query_atom', label: 'Absolute Stereochemistry', graphic: 'Query_AbsoluteStereo' },
      { id: 'query_atom', label: 'Racemic Stereochemistry', graphic: 'Query_RacemicStereo' },
      { id: 'query_atom', label: 'Relative Stereochemistry', graphic: 'Query_RelativeStereo' },
    ],
  },
  {
    col: 12, row: 1, id: 'Table_ButtonID', title: 'Table Tool',
    defaultTool: 'table', graphic: 'TableTool',
  },
  {
    col: 12, row: 2, id: 'ChromatographyToolsButtonID', title: 'Chromatography Tools',
    defaultTool: 'tlc_plate', graphic: 'TLCPlateTool',
    variants: [
      { id: 'tlc_plate', label: 'TLC Plate Tool', graphic: 'TLCPlateTool' },
      { id: 'tlc_plate', label: 'Gel Electrophoresis (GEP)', graphic: 'GEPPlateTool' },
    ],
  },
  {
    col: 13, row: 1, id: 'Chain_ButtonID', title: 'Chain Tools',
    defaultTool: 'chain_acyclic', graphic: 'Main_Acyclic_Chain',
    variants: [
      { id: 'chain_acyclic', label: 'Acyclic Chain', graphic: 'Main_Acyclic_Chain' },
      { id: 'chain_snaking', label: 'Snaking Chain', graphic: 'Main_Snaking_Chain' },
    ],
  },
  {
    col: 13, row: 2, id: 'Templates_ButtonID', title: 'Templates Library',
    defaultTool: 'template', graphic: 'Main_Templates',
  },
  {
    col: 14, row: 1, id: 'Cyclopropane_ButtonID', title: 'Cyclopropane Ring',
    defaultTool: 'ring_cyclopropane', graphic: 'Main_Cyclopropane',
  },
  {
    col: 14, row: 2, id: 'Cyclobutane_ButtonID', title: 'Cyclobutane Ring',
    defaultTool: 'ring_cyclobutane', graphic: 'Main_Cyclobutane',
  },
  {
    col: 15, row: 1, id: 'Cyclopentane_ButtonID', title: 'Cyclopentane Ring',
    defaultTool: 'ring_cyclopentane', graphic: 'Main_Cyclopentane',
  },
  {
    col: 15, row: 2, id: 'Cyclohexane_ButtonID', title: 'Cyclohexane Ring',
    defaultTool: 'ring_cyclohexane', graphic: 'Main_Cyclohexane',
  },
  {
    col: 16, row: 1, id: 'Cycloheptane_ButtonID', title: 'Cycloheptane Ring',
    defaultTool: 'ring_cycloheptane', graphic: 'Main_Cycloheptane',
  },
  {
    col: 16, row: 2, id: 'Cyclooctane_ButtonID', title: 'Cyclooctane Ring',
    defaultTool: 'ring_cyclooctane', graphic: 'Main_Cyclooctane',
  },
  {
    col: 17, row: 1, id: 'ChairCyclohexane1_ButtonID', title: 'Chair Cyclohexane 1',
    defaultTool: 'ring_chair', graphic: 'Main_Chair_Cyclohexane1',
  },
  {
    col: 17, row: 2, id: 'ChairCyclohexane2_ButtonID', title: 'Chair Cyclohexane 2',
    defaultTool: 'ring_chair2', graphic: 'Main_Chair_Cyclohexane2',
  },
  {
    col: 18, row: 1, id: 'Cyclopentadiene_ButtonID', title: 'Cyclopentadiene Ring',
    defaultTool: 'ring_cyclopentadiene', graphic: 'Main_Cyclopentadiene',
  },
  {
    col: 18, row: 2, id: 'Benzene_ButtonID', title: 'Benzene Ring',
    defaultTool: 'ring_benzene', graphic: 'Main_Benzene',
  },
];

interface ChemToolsBoxProps {
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

export const ChemToolsBox: React.FC<ChemToolsBoxProps> = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();

  const toolbarConfig = toolbox.getToolbar('main');

  const [openFlyout, setOpenFlyout] = useState<string | null>(null);
  const [flyoutCoords, setFlyoutCoords] = useState<{ top: number; left: number } | null>(null);
  const [activeVariants, setActiveVariants] = useState<Record<string, { tool: ChemTool; graphic: string }>>({});

  const flyoutRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTriggeredRef = useRef<boolean>(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (flyoutRef.current && !flyoutRef.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement;
        if (target.closest('[data-flyout-trigger="true"]')) {
          return;
        }
        setOpenFlyout(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openFlyout) {
        setOpenFlyout(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
    };
  }, [openFlyout]);

  const openButtonFlyout = (btnId: string, triggerEl: HTMLElement) => {
    const rect = triggerEl.getBoundingClientRect();
    let estimatedWidth = 140;
    if (btnId === 'DottedDashed_ButtonID' || btnId === 'Pen_ButtonID' || btnId === 'Chain_ButtonID' || btnId === 'ChromatographyToolsButtonID') {
      estimatedWidth = 72;
    } else if (btnId === 'MultipBonds_ButtonID' || btnId === 'Drawing_ButtonID') {
      estimatedWidth = 136;
    } else if (btnId === 'Templates_ButtonID') {
      estimatedWidth = 660;
    }

    const fitsRight = rect.right + 6 + estimatedWidth <= window.innerWidth;
    const left = fitsRight ? rect.right + 6 : Math.max(8, window.innerWidth - estimatedWidth - 12);
    const top = Math.max(8, Math.min(rect.top, window.innerHeight - (btnId === 'Templates_ButtonID' ? 410 : 200)));
    setFlyoutCoords({ top, left });
    setOpenFlyout(btnId);
  };

  const toggleFlyout = (btnId: string, triggerEl: HTMLElement) => {
    if (openFlyout === btnId) {
      setOpenFlyout(null);
      setFlyoutCoords(null);
    } else {
      openButtonFlyout(btnId, triggerEl);
    }
  };

  const handleTriangleMouseEnter = (btnId: string, triggerEl: HTMLElement) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      openButtonFlyout(btnId, triggerEl);
    }, 200);
  };

  const handleTriangleMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleSelectTool = async (toolId: ChemTool, isDoubleClick = false, closeFlyout = true) => {
    store.setActiveTool(toolId);
    if (closeFlyout) {
      setOpenFlyout(null);
    }

    if (isDoubleClick) {
      const curDoc = store.activeDoc;
      if (!curDoc || curDoc.molecule.atoms.length > 0) {
        return;
      }
      const targetDocId = store.activeDocId;
      if (toolId.startsWith('ring_') || toolId.startsWith('chain_')) {
        await store.applyStructureTool(toolId, { type: 'BlankSpace', id: [400, 300] }, 0, 1.0, targetDocId);
      } else if (toolId.startsWith('atom_')) {
        const handled = await store.applyToolActionWithBackend(toolId, [400, 300], undefined, undefined, undefined, targetDocId);
        if (!handled) {
          const elem = toolId.replace('atom_', '').toUpperCase() as ElementSymbol;
          store.addAtom(elem, [400, 300], targetDocId);
        }
      } else if (toolId === 'text') {
        const pan = curDoc?.pan || [0, 0];
        const zoom = curDoc?.zoom || 1.0;
        const centerX = Math.round((450 - pan[0]) / zoom);
        const centerY = Math.round((300 - pan[1]) / zoom);
        window.dispatchEvent(
          new CustomEvent('chemdraw-open-inline-editor', {
            detail: { wx: centerX, wy: centerY, initialText: '' },
          })
        );
      }
    }
  };

  const handleVariantSelect = (btnId: string, variant: SubToolItem) => {
    setActiveVariants(prev => ({
      ...prev,
      [btnId]: { tool: variant.id, graphic: variant.graphic || '' },
    }));
    handleSelectTool(variant.id, false, true);
  };

  const renderChemDrawButton = (btn: ChemDrawButtonDef) => {
    const current = activeVariants[btn.id] || { tool: btn.defaultTool, graphic: btn.graphic };
    const isTemplateBtn = btn.id === 'Templates_ButtonID';
    const hasFlyout = (btn.variants && btn.variants.length > 0) || isTemplateBtn;
    const isToolActive = store.activeTool === current.tool || (btn.variants && btn.variants.some(v => v.id === store.activeTool));
    const isOpen = openFlyout === btn.id;
    const localizedBtnTitle = t(`chem_main.${btn.id}`, btn.title);
    const hintSuffix = hasFlyout
      ? t('chem_main.flyout_hint', 'Click to expand submenu')
      : t('chem_main.dblclick_hint', 'Double-click to place at center');

    return (
      <div key={btn.id} className="relative inline-flex flex-shrink-0">
        <button
          data-flyout-trigger={hasFlyout ? 'true' : undefined}
          onMouseDown={e => {
            if (e.button !== 0 || !hasFlyout || isTemplateBtn) return;
            longPressTriggeredRef.current = false;
            const targetEl = e.currentTarget;
            if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
            longPressTimerRef.current = setTimeout(() => {
              longPressTriggeredRef.current = true;
              openButtonFlyout(btn.id, targetEl);
            }, 240);
          }}
          onMouseUp={() => {
            if (longPressTimerRef.current) {
              clearTimeout(longPressTimerRef.current);
              longPressTimerRef.current = null;
            }
          }}
          onMouseLeave={() => {
            if (longPressTimerRef.current) {
              clearTimeout(longPressTimerRef.current);
              longPressTimerRef.current = null;
            }
          }}
          onClick={e => {
            if (longPressTriggeredRef.current) {
              longPressTriggeredRef.current = false;
              return;
            }
            if (isTemplateBtn) {
              toggleFlyout(btn.id, e.currentTarget);
              handleSelectTool(current.tool, false, false);
              return;
            }
            handleSelectTool(current.tool, false, true);
          }}
          onDoubleClick={() => handleSelectTool(current.tool, true, true)}
          onContextMenu={e => {
            e.preventDefault();
            if (hasFlyout) {
              toggleFlyout(btn.id, e.currentTarget);
            }
          }}
          title={`${localizedBtnTitle} (${hintSuffix})`}
          className={`w-7 h-7 relative rounded-md flex items-center justify-center transition-all border cursor-pointer ${
            isToolActive
              ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
              : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
          }`}
        >
          <ChemIcon name={current.graphic || current.tool} size={18} />

          {hasFlyout && (
            <span
              className={`absolute bottom-0 right-0 w-2.5 h-2.5 cursor-pointer flex items-center justify-center text-[7px] leading-none select-none hover:bg-black/5 rounded-br ${
                isToolActive ? 'text-slate-800' : 'text-slate-400'
              }`}
              onMouseEnter={e => {
                const parentBtn = (e.currentTarget as HTMLElement).closest('button');
                handleTriangleMouseEnter(btn.id, parentBtn || (e.currentTarget as HTMLElement));
              }}
              onMouseLeave={handleTriangleMouseLeave}
              onClick={e => {
                e.stopPropagation();
                const parentBtn = (e.currentTarget as HTMLElement).closest('button');
                toggleFlyout(btn.id, parentBtn || (e.currentTarget as HTMLElement));
              }}
            >
              ▾
            </span>
          )}
        </button>

        {isOpen && flyoutCoords && createPortal(
          <div
            ref={flyoutRef}
            style={{
              position: 'fixed',
              top: `${flyoutCoords.top}px`,
              left: `${flyoutCoords.left}px`,
            }}
            className={`z-50 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-lg shadow-xl overflow-hidden select-none animate-in fade-in zoom-in-95 duration-100 flex flex-col ${
              isTemplateBtn ? 'p-0 border-slate-300 shadow-2xl' : ''
            }`}
          >
            {isTemplateBtn ? (
              <TemplateThreeLevelMenu
                onSelectTemplate={(item) => {
                  store.setActiveTemplate(item.molecule, item.name, item.category, {
                    id: item.id,
                    cdxml: item.cdxml,
                    previewSvg: item.previewSvg,
                    isFigure: item.isFigure,
                  });
                  setOpenFlyout(null);
                }}
                onDoubleClickTemplate={(item) => {
                  store.stampTemplateItem(item);
                  setOpenFlyout(null);
                }}
                onClose={() => setOpenFlyout(null)}
              />
            ) : (
              <>
                <div className="h-6 px-1.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-slate-700 select-none shrink-0">
                  <span className="text-[11px] font-semibold text-slate-700 truncate tracking-tight pr-2">
                    {localizedBtnTitle}
                  </span>
                </div>

                {btn.variants && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns:
                        btn.id === 'DottedDashed_ButtonID' || btn.variants.length === 2
                          ? 'repeat(2, 28px)'
                          : btn.id === 'MultipBonds_ButtonID'
                          ? 'repeat(4, 28px)'
                          : btn.variants.length <= 4
                          ? `repeat(${btn.variants.length}, 28px)`
                          : btn.variants.length <= 12
                          ? 'repeat(4, 28px)'
                          : 'repeat(6, 28px)',
                      gap: '4px',
                      padding: '4px',
                    }}
                    className="select-none items-start content-start overflow-hidden"
                  >
                    {btn.variants.map((v, idx) => {
                      const isSelected = current.graphic === v.graphic;
                      return (
                        <button
                          key={`${v.graphic}-${idx}`}
                          onClick={() => handleVariantSelect(btn.id, v)}
                          className={`w-7 h-7 relative rounded-md flex items-center justify-center transition-all border cursor-pointer ${
                            isSelected
                              ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                              : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
                          }`}
                          title={t(`chem_variant.${v.graphic}`, v.label)}
                        >
                          <ChemIcon name={v.graphic} size={18} />
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>,
          document.body
        )}
      </div>
    );
  };

  const curWidth = toolbarConfig?.size?.width ?? 68;
  const currentCols = Math.max(1, Math.min(36, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="main"
      title={t('toolbar_title.main', 'Tools')}
      defaultWidth={68}
      minWidth={36}
      contentClassName="p-0 overflow-hidden"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(var(--toolbar-cols, ${currentCols}), 28px)`,
          gap: '4px',
          padding: '3px',
        }}
        className="w-full h-full select-none items-start content-start overflow-hidden"
      >
        {CHEMDRAW_MAIN_BUTTONS.map(btn => renderChemDrawButton(btn))}
      </div>
    </DockableToolbarFrame>
  );
};
