import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useDocumentStore } from '@/store';
import { addRing } from './ringGeometry';
import { useToolboxStore, type DockPosition } from '@/store/toolboxStore';
import type { ChemTool, ElementSymbol } from '@/types/chem';
import { ChemIcon } from '@/components/ui/ChemIcon';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';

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
  subToolbarId?: string;
  isFloatingTool?: boolean; // If true, clicking or flyout header can launch a floating window (e.g. templates)
  variants?: SubToolItem[];
}

// 56 authentic ChemDraw arrows extracted from Arrows_Toolbar.xml
const CHEMDRAW_ARROWS: SubToolItem[] = [
  // Linear reaction arrows
  { id: 'arrow_reaction', label: 'Solid Arrow (Large)', graphic: 'Arrow_Large_Solid' },
  { id: 'arrow_reaction', label: 'Bold Arrow (Large)', graphic: 'Arrow_Large_Bold' },
  { id: 'arrow_dashed', label: 'Dashed Arrow (Large)', graphic: 'Arrow_Large_Dashed' },
  { id: 'arrow_reaction', label: 'One-Sided Left (Large)', graphic: 'Arrow_Large_OneSided_Left' },
  { id: 'arrow_reaction', label: 'One-Sided Right (Large)', graphic: 'Arrow_Large_OneSided_Right' },
  { id: 'arrow_resonance', label: 'Resonance Arrow (Large)', graphic: 'Arrow_Large_Resonance' },
  { id: 'arrow_failed', label: 'No Go Cross (Large)', graphic: 'Arrow_Large_NoGo_Cross' },
  { id: 'arrow_failed', label: 'No Go Hash (Large)', graphic: 'Arrow_Large_NoGo_Hash' },
  // Medium arrows
  { id: 'arrow_reaction', label: 'Solid Arrow (Medium)', graphic: 'Arrow_Medium_Solid' },
  { id: 'arrow_reaction', label: 'Bold Arrow (Medium)', graphic: 'Arrow_Medium_Bold' },
  { id: 'arrow_dashed', label: 'Dashed Arrow (Medium)', graphic: 'Arrow_Medium_Dashed' },
  { id: 'arrow_reaction', label: 'One-Sided Left (Medium)', graphic: 'Arrow_Medium_OneSided_Left' },
  { id: 'arrow_reaction', label: 'One-Sided Right (Medium)', graphic: 'Arrow_Medium_OneSided_Right' },
  { id: 'arrow_resonance', label: 'Resonance Arrow (Medium)', graphic: 'Arrow_Medium_Resonance' },
  { id: 'arrow_failed', label: 'No Go Cross (Medium)', graphic: 'Arrow_Medium_NoGo_Cross' },
  { id: 'arrow_failed', label: 'No Go Hash (Medium)', graphic: 'Arrow_Medium_NoGo_Hash' },
  // Small arrows
  { id: 'arrow_reaction', label: 'Solid Arrow (Small)', graphic: 'Arrow_Small_Solid' },
  { id: 'arrow_reaction', label: 'Bold Arrow (Small)', graphic: 'Arrow_Small_Bold' },
  { id: 'arrow_dashed', label: 'Dashed Arrow (Small)', graphic: 'Arrow_Small_Dashed' },
  { id: 'arrow_reaction', label: 'One-Sided Left (Small)', graphic: 'Arrow_Small_OneSided_Left' },
  { id: 'arrow_reaction', label: 'One-Sided Right (Small)', graphic: 'Arrow_Small_OneSided_Right' },
  { id: 'arrow_resonance', label: 'Resonance Arrow (Small)', graphic: 'Arrow_Small_Resonance' },
  { id: 'arrow_failed', label: 'No Go Cross (Small)', graphic: 'Arrow_Small_NoGo_Cross' },
  { id: 'arrow_failed', label: 'No Go Hash (Small)', graphic: 'Arrow_Small_NoGo_Hash' },
  // Hollow / Retrosynthetic / Equilibrium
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
  // Curved mechanism arrows (90°, 120°, 180°, 270°)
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

// All 32 ChemDraw template libraries
const CHEMDRAW_TEMPLATE_LIBRARIES = [
  { id: 'Aromatics', name: '芳香环 (Aromatics)' },
  { id: 'Cycloalkanes', name: '环烷烃 (Cycloalkanes)' },
  { id: 'Amino Acids', name: '天然氨基酸 (Amino Acids)' },
  { id: 'Amino Acid Side Chains', name: '氨基酸侧链 (Side Chains)' },
  { id: 'Hexoses', name: '单糖/己糖 (Hexoses)' },
  { id: 'Functional Groups', name: '常用官能团 (Functional Groups)' },
  { id: 'Bicyclics', name: '二环/桥环 (Bicyclics)' },
  { id: 'DNA Templates', name: 'DNA 结构模板 (DNA Templates)' },
  { id: 'RNA Templates', name: 'RNA 结构模板 (RNA Templates)' },
  { id: 'Stereocenters', name: '立体中心/手性 (Stereocenters)' },
  { id: 'Cp Rings', name: '环戊二烯基金属配体 (Cp Rings)' },
  { id: 'Metallocenes', name: '茂金属 (Metallocenes)' },
  { id: 'Conformers', name: '构象图元 (Conformers)' },
  { id: 'Supramolecules', name: '超分子化学 (Supramolecules)' },
  { id: 'Nanotubes', name: '碳纳米管/富勒烯 (Nanotubes)' },
  { id: 'Polyhedra', name: '配位多面体 (Polyhedra)' },
  { id: 'Polypeptides', name: '多肽二级结构 (Polypeptides)' },
  { id: 'Shapes', name: '科研图表形状 (Shapes)' },
  { id: 'Advanced BioDraw', name: '高级生物绘制 (Advanced BioDraw)' },
  { id: 'Bio Instruments', name: '生物实验仪器 (Bio Instruments)' },
  { id: 'BioArt', name: '生物艺术图元 (BioArt)' },
  { id: 'Anatomy', name: '解剖学图元 (Anatomy)' },
  { id: 'Animals', name: '实验动物模型 (Animals)' },
  { id: 'Bugs', name: '昆虫与寄生虫 (Bugs)' },
  { id: 'Microorganisms', name: '微生物/细菌 (Microorganisms)' },
  { id: 'Organelles', name: '细胞器 (Organelles)' },
  { id: 'Clipware, part 1', name: '化学实验剪贴画 1' },
  { id: 'Clipware, part 2', name: '化学实验剪贴画 2' },
];

// Complete 18×2 ChemDraw Professional Main Tools specification
const CHEMDRAW_MAIN_BUTTONS: ChemDrawButtonDef[] = [
  // --- Col 1 ---
  {
    col: 1, row: 1, id: 'Lasso_ButtonID', title: 'Lasso (套索框选)',
    defaultTool: 'lasso', graphic: 'Main_Lasso',
  },
  {
    col: 1, row: 2, id: 'Marquee_ButtonID', title: 'Marquee (矩形框选)',
    defaultTool: 'marquee', graphic: 'Main_Marquee',
  },

  // --- Col 2 ---
  {
    col: 2, row: 1, id: 'StructurePerspective_ButtonID', title: 'Structure Perspective / 3D Orbit (三维透视)',
    defaultTool: 'rotate_3d', graphic: 'Main_Structure_Perspective',
  },
  {
    col: 2, row: 2, id: 'Fragmentation_ButtonID', title: 'Fragmentation Tools (质谱裂解与断裂)',
    defaultTool: 'eraser', graphic: 'Fragmentation_MassFrag',
    variants: [
      { id: 'eraser', label: 'Mass Fragmentation (质谱断裂线)', graphic: 'Fragmentation_MassFrag' },
      { id: 'eraser', label: 'Synthesis Cut (合成切断分析)', graphic: 'Fragmentation_Synthesis' },
      { id: 'eraser', label: 'Retrosynthesis Cut (逆合成切断)', graphic: 'Fragmentation_RetroSynth' },
    ],
  },

  // --- Col 3 ---
  {
    col: 3, row: 1, id: 'SolidBond_ButtonID', title: 'Solid Bond (标准实线单键)',
    defaultTool: 'bond_single', graphic: 'Main_Solid_Bond',
  },
  {
    col: 3, row: 2, id: 'Eraser_ButtonID', title: 'Eraser (橡皮擦图元删除)',
    defaultTool: 'eraser', graphic: 'Main_Eraser',
  },

  // --- Col 4 ---
  {
    col: 4, row: 1, id: 'MultipBonds_ButtonID', title: 'Multiple Bonds (双键/三键/多重键)',
    defaultTool: 'bond_double', graphic: 'MB_DoubleBond',
    variants: [
      { id: 'bond_double', label: 'Double Bond (双键)', graphic: 'MB_DoubleBond' },
      { id: 'bond_triple', label: 'Triple Bond (三键)', graphic: 'MB_TripleBond' },
      { id: 'bond_quadruple', label: 'Quadruple Bond (四键)', graphic: 'MB_QuadrupleBond' },
      { id: 'bond_bold', label: 'Bold Double Bond (加粗双键)', graphic: 'MB_BoldDoubleBond' },
      { id: 'bond_double', label: 'Dashed Double Bond (虚线双键)', graphic: 'MB_DashedDoubleBond' },
      { id: 'bond_double', label: 'Double Dashed Double Bond', graphic: 'MB_DoubleDashedDoubleBond' },
      { id: 'bond_double', label: 'Double Either Bond (顺反未知双键)', graphic: 'MB_DoubleEitherBond' },
      { id: 'bond_dative', label: 'Dative Bond (配位配体键)', graphic: 'MB_DativeBond' },
      { id: 'bond_single', label: 'Single or Double Query Bond', graphic: 'MB_SingleOrDoubleBond' },
      { id: 'bond_single', label: 'Single or Aromatic Query Bond', graphic: 'MB_SingleOrAromaticBond' },
      { id: 'bond_double', label: 'Double or Aromatic Query Bond', graphic: 'MB_DoubleOrAromaticBond' },
      { id: 'bond_single', label: 'Any Bond (任意查询键)', graphic: 'MB_AnyBond' },
    ],
  },
  {
    col: 4, row: 2, id: 'Text_ButtonID', title: 'Text / Atom Label (文本标注与化学式)',
    defaultTool: 'text', graphic: 'Main_Text',
  },

  // --- Col 5 ---
  {
    col: 5, row: 1, id: 'DottedDashed_ButtonID', title: 'Dotted & Dashed Bonds (虚线键/氢键)',
    defaultTool: 'bond_hashed_line', graphic: 'Main_Dashed_Bond',
    variants: [
      { id: 'bond_hashed_line', label: 'Dashed Bond (普通虚线键)', graphic: 'Main_Dashed_Bond' },
      { id: 'bond_hashed_line', label: 'Dotted Hydrogen Bond (氢键点线)', graphic: 'Main_Dotted_Bond' },
    ],
  },
  {
    col: 5, row: 2, id: 'Pen_ButtonID', title: 'Pen Tools (贝塞尔自由曲线画笔)',
    defaultTool: 'pen_curve', graphic: 'Pen_DrawCurve',
    variants: [
      { id: 'pen_curve', label: 'Draw Freehand Curve (绘制贝塞尔曲线)', graphic: 'Pen_DrawCurve' },
      { id: 'pen_curve', label: 'Edit Curve Nodes (编辑贝塞尔控制点)', graphic: 'Pen_EditCurve' },
    ],
  },

  // --- Col 6 ---
  {
    col: 6, row: 1, id: 'HashedBond_ButtonID', title: 'Hashed Bond (平行虚线键)',
    defaultTool: 'bond_hashed_line', graphic: 'Main_Hashed_Bond',
  },
  {
    col: 6, row: 2, id: 'Arrow_ButtonID', title: 'Arrows (56种反应与电子转移箭头)',
    defaultTool: 'arrow_reaction', graphic: 'Arrow_Large_Equilibrium',
    variants: CHEMDRAW_ARROWS,
  },

  // --- Col 7 ---
  {
    col: 7, row: 1, id: 'HashedWedgedBond_ButtonID', title: 'Hashed Wedged Bond (背向立体楔形虚键)',
    defaultTool: 'bond_hash', graphic: 'Main_Hashed_Wedged_Bond',
  },
  {
    col: 7, row: 2, id: 'Orbitals_ButtonID', title: 'Orbitals (s/p/d/sp3 分子轨道图元)',
    defaultTool: 'template', graphic: 'Orbitals_p_Shaded',
    variants: [
      { id: 'template', label: 'p 轨道 (Shaded)', graphic: 'Orbitals_p_Shaded' },
      { id: 'template', label: 'p 轨道 (Solid)', graphic: 'Orbitals_p_Solid' },
      { id: 'template', label: 's 轨道 (Open)', graphic: 'Orbitals_s_Open' },
      { id: 'template', label: 's 轨道 (Shaded)', graphic: 'Orbitals_s_Shaded' },
      { id: 'template', label: 's 轨道 (Solid)', graphic: 'Orbitals_s_Solid' },
      { id: 'template', label: 'sp3 杂化 (Shaded)', graphic: 'Orbitals_sp3_Shaded' },
      { id: 'template', label: 'sp3 杂化 (Solid)', graphic: 'Orbitals_sp3_Solid' },
      { id: 'template', label: 'dxy 轨道 (Shaded)', graphic: 'Orbitals_dxy_Shaded' },
      { id: 'template', label: 'dz2 轨道 (Shaded)', graphic: 'Orbitals_dz2_Shaded' },
      { id: 'template', label: 'Sigma 轨道 (Shaded)', graphic: 'Orbitals_Sigma_Shaded' },
    ],
  },

  // --- Col 8 ---
  {
    col: 8, row: 1, id: 'BoldBond_ButtonID', title: 'Bold Bond (粗实线加重共价键)',
    defaultTool: 'bond_bold', graphic: 'Main_Bold_Bond',
  },
  {
    col: 8, row: 2, id: 'Drawing_ButtonID', title: 'Drawing Elements (32种几何与指示图元)',
    defaultTool: 'shape_rect', graphic: 'Draw_Rectangle_Hollow',
    variants: [
      { id: 'shape_rect', label: 'Hollow Rectangle (空心矩形)', graphic: 'Draw_Rectangle_Hollow' },
      { id: 'shape_rect', label: 'Solid Rectangle (实心矩形)', graphic: 'Draw_Rectangle_Solid' },
      { id: 'shape_rect', label: 'Dashed Rectangle (虚线矩形)', graphic: 'Draw_Rectangle_Dashed' },
      { id: 'shape_rect', label: 'Shadowed Rectangle (阴影矩形)', graphic: 'Draw_Rectangle_Shadowed' },
      { id: 'shape_oval', label: 'Hollow Oval (空心椭圆)', graphic: 'Draw_Oval_Hollow' },
      { id: 'shape_oval', label: 'Solid Oval (实心椭圆)', graphic: 'Draw_Oval_Solid' },
      { id: 'shape_oval', label: 'Dashed Oval (虚线椭圆)', graphic: 'Draw_Oval_Dashed' },
      { id: 'shape_oval', label: 'Hollow Circle (空心正圆)', graphic: 'Draw_Circle_Hollow' },
      { id: 'shape_rect', label: 'Solid Line (直线段)', graphic: 'Draw_Line' },
      { id: 'shape_rect', label: 'Dashed Line (虚线段)', graphic: 'Draw_Line_Dashed' },
      { id: 'shape_rect', label: 'Bold Line (粗线段)', graphic: 'Draw_Line_Bold' },
      { id: 'shape_rect', label: 'Wavy Line (波浪线)', graphic: 'Draw_Line_Wavy' },
    ],
  },

  // --- Col 9 ---
  {
    col: 9, row: 1, id: 'WedgedBond_ButtonID', title: 'Wedged Bond (指向立体实线楔形键)',
    defaultTool: 'bond_wedge', graphic: 'Main_Wedged_Bond',
  },
  {
    col: 9, row: 2, id: 'Bracket_ButtonID', title: 'Brackets & Polymers (聚合体/离子方圆括号)',
    defaultTool: 'bracket_polymer', graphic: 'Bracket_SquareBrackets',
    variants: [
      { id: 'bracket_polymer', label: 'Polymer Bracket [ ]n (聚合物括号)', graphic: 'Bracket_SquareBrackets' },
      { id: 'bracket_square', label: 'Square Bracket [ ] (方括号)', graphic: 'Bracket_SquareBrackets' },
      { id: 'bracket_curve', label: 'Parenthesis ( ) (圆括号)', graphic: 'Bracket_Parenthesis' },
      { id: 'bracket_curve', label: 'Curly Brackets { } (花括号)', graphic: 'Bracket_CurlyBrackets' },
      { id: 'bracket_square', label: 'Left Square Bracket [', graphic: 'Bracket_LeftSquareBracket' },
      { id: 'bracket_curve', label: 'Left Parenthesis (', graphic: 'Bracket_LeftParenthesis' },
      { id: 'bracket_curve', label: 'Double Dagger ‡', graphic: 'Bracket_DoubleDagger' },
    ],
  },

  // --- Col 10 ---
  {
    col: 10, row: 1, id: 'HollowWedgedBond_ButtonID', title: 'Hollow Wedged Bond (空心楔形键)',
    defaultTool: 'bond_hollow_wedge', graphic: 'Main_Hollow_Wedged_Bond',
  },
  {
    col: 10, row: 2, id: 'ChemicalSymbols_ButtonID', title: 'Chemical Symbols (电荷/自由基/孤对电子)',
    defaultTool: 'charge_plus', graphic: 'Symbol_Plus',
    variants: [
      { id: 'charge_plus', label: 'Plus Charge (+) (正电荷)', graphic: 'Symbol_Plus' },
      { id: 'charge_minus', label: 'Minus Charge (-) (负电荷)', graphic: 'Symbol_Minus' },
      { id: 'charge_plus', label: 'Circled Plus ⊕', graphic: 'Symbol_CirclePlus' },
      { id: 'charge_minus', label: 'Circled Minus ⊖', graphic: 'Symbol_CircleMinus' },
      { id: 'radical', label: 'Radical Dot · (单电子自由基)', graphic: 'Symbol_Radical' },
      { id: 'lone_pair', label: 'Lone Pair : (孤对电子对)', graphic: 'Symbol_DoubleRadical' },
      { id: 'charge_plus', label: 'Radical Cation •+', graphic: 'Symbol_RadicalCation' },
      { id: 'charge_minus', label: 'Radical Anion •−', graphic: 'Symbol_RadicalAnion' },
      { id: 'delta_plus', label: 'Partial Positive δ+', graphic: 'Symbol_CirclePlus' },
      { id: 'delta_minus', label: 'Partial Negative δ−', graphic: 'Symbol_CircleMinus' },
    ],
  },

  // --- Col 11 ---
  {
    col: 11, row: 1, id: 'WavyBond_ButtonID', title: 'Wavy Bond (波浪键 / 未知构型键)',
    defaultTool: 'bond_wavy', graphic: 'Main_Wavy_Bond',
  },
  {
    col: 11, row: 2, id: 'Query_ButtonID', title: 'Query Tools (Markush 结构与立体搜索查询)',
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

  // --- Col 12 ---
  {
    col: 12, row: 1, id: 'Table_ButtonID', title: 'Table Tool (化合物数据与反应物料表格)',
    defaultTool: 'table', graphic: 'TableTool',
  },
  {
    col: 12, row: 2, id: 'ChromatographyToolsButtonID', title: 'TLC Chromatography (薄层色谱板绘制)',
    defaultTool: 'tlc_plate', graphic: 'TLCPlateTool',
  },

  // --- Col 13 ---
  {
    col: 13, row: 1, id: 'Chain_ButtonID', title: 'Chains (烷烃碳链工具)',
    defaultTool: 'chain_acyclic', graphic: 'Main_Acyclic_Chain',
    variants: [
      { id: 'chain_acyclic', label: 'Acyclic Chain (无环烷烃锯齿链)', graphic: 'Main_Acyclic_Chain' },
      { id: 'chain_snaking', label: 'Snaking Chain (蛇形弯曲长链)', graphic: 'Main_Snaking_Chain' },
    ],
  },
  {
    col: 13, row: 2, id: 'Templates_ButtonID', title: 'Templates Library (化学/生物模板库)',
    defaultTool: 'template', graphic: 'Main_Templates',
    subToolbarId: 'templates_plugin',
    isFloatingTool: true,
  },

  // --- Col 14 ---
  {
    col: 14, row: 1, id: 'Cyclopropane_ButtonID', title: 'Cyclopropane 3-Ring (环丙烷)',
    defaultTool: 'ring_cyclopropane', graphic: 'Main_Cyclopropane',
  },
  {
    col: 14, row: 2, id: 'Cyclobutane_ButtonID', title: 'Cyclobutane 4-Ring (环丁烷)',
    defaultTool: 'ring_cyclobutane', graphic: 'Main_Cyclobutane',
  },

  // --- Col 15 ---
  {
    col: 15, row: 1, id: 'Cyclopentane_ButtonID', title: 'Cyclopentane 5-Ring (环戊烷)',
    defaultTool: 'ring_cyclopentane', graphic: 'Main_Cyclopentane',
  },
  {
    col: 15, row: 2, id: 'Cyclohexane_ButtonID', title: 'Cyclohexane 6-Ring (环己烷)',
    defaultTool: 'ring_cyclohexane', graphic: 'Main_Cyclohexane',
  },

  // --- Col 16 ---
  {
    col: 16, row: 1, id: 'Cycloheptane_ButtonID', title: 'Cycloheptane 7-Ring (环庚烷)',
    defaultTool: 'ring_cycloheptane', graphic: 'Main_Cycloheptane',
  },
  {
    col: 16, row: 2, id: 'Cyclooctane_ButtonID', title: 'Cyclooctane 8-Ring (环辛烷)',
    defaultTool: 'ring_cyclooctane', graphic: 'Main_Cyclooctane',
  },

  // --- Col 17 ---
  {
    col: 17, row: 1, id: 'ChairCyclohexane1_ButtonID', title: 'Chair Cyclohexane 1 (椅式构象 1)',
    defaultTool: 'ring_chair', graphic: 'Main_Chair_Cyclohexane1',
  },
  {
    col: 17, row: 2, id: 'ChairCyclohexane2_ButtonID', title: 'Chair Cyclohexane 2 (椅式构象 2)',
    defaultTool: 'ring_chair2', graphic: 'Main_Chair_Cyclohexane2',
  },

  // --- Col 18 ---
  {
    col: 18, row: 1, id: 'Cyclopentadiene_ButtonID', title: 'Cyclopentadiene Ring (环戊二烯环)',
    defaultTool: 'ring_cyclopentadiene', graphic: 'Main_Cyclopentadiene',
  },
  {
    col: 18, row: 2, id: 'Benzene_ButtonID', title: 'Benzene Ring (芳香苯环)',
    defaultTool: 'ring_benzene', graphic: 'Main_Benzene',
  },
];

const ELEMENTS: ElementSymbol[] = ['C', 'H', 'O', 'N', 'S', 'P', 'F', 'Cl', 'Br', 'I'];

interface ChemToolsBoxProps {
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

export const ChemToolsBox: React.FC<ChemToolsBoxProps> = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();

  const toolbarConfig = toolbox.getToolbar('main');
  const dock = toolbarConfig?.dock || 'floating';
  const isVertical = dock === 'left' || dock === 'right' || dock === 'floating';

  const [openFlyout, setOpenFlyout] = useState<string | null>(null);
  const [flyoutCoords, setFlyoutCoords] = useState<{ top: number; left: number } | null>(null);
  const [activeVariants, setActiveVariants] = useState<Record<string, { tool: ChemTool; graphic: string }>>({});

  const flyoutRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (flyoutRef.current && !flyoutRef.current.contains(e.target as Node)) {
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
    };
  }, []);

  const openButtonFlyout = (btnId: string, triggerEl: HTMLElement) => {
    const rect = triggerEl.getBoundingClientRect();
    const popupHeight = 320;
    const top = Math.max(8, Math.min(rect.top - 20, window.innerHeight - popupHeight - 16));
    const left = Math.min(rect.right + 6, window.innerWidth - 320);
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
    }, 200); // 200ms dwell time as requested
  };

  const handleTriangleMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleSelectTool = async (toolId: ChemTool, isDoubleClick = false) => {
    store.setActiveTool(toolId);
    setOpenFlyout(null);

    if (isDoubleClick) {
      const targetDocId = store.activeDocId;
      if (toolId.startsWith('ring_')) {
        let sides = 6;
        let aromatic = false;
        let radius = 42;
        if (toolId === 'ring_benzene') { sides = 6; aromatic = true; radius = 42; }
        else if (toolId === 'ring_cyclohexane') { sides = 6; radius = 42; }
        else if (toolId === 'ring_cyclopentane') { sides = 5; radius = 38; }
        else if (toolId === 'ring_cyclopentadiene') { sides = 5; radius = 38; }
        else if (toolId === 'ring_cyclobutane') { sides = 4; radius = 32; }
        else if (toolId === 'ring_cyclopropane') { sides = 3; radius = 28; }
        else if (toolId === 'ring_chair' || toolId === 'ring_chair2') { sides = 6; radius = 42; }
        else if (toolId === 'ring_cycloheptane') { sides = 7; radius = 45; }
        else if (toolId === 'ring_cyclooctane') { sides = 8; radius = 48; }

        await addRing([400, 300], sides, aromatic, radius, toolId);
      } else if (toolId.startsWith('atom_')) {
        const handled = await store.applyToolActionWithBackend(toolId, [400, 300], undefined, undefined, undefined, targetDocId);
        if (!handled) {
          const elem = toolId.replace('atom_', '').toUpperCase() as ElementSymbol;
          store.addAtom(elem, [400, 300], targetDocId);
        }
      }
    }
  };

  const handleVariantSelect = (btnId: string, variant: SubToolItem) => {
    setActiveVariants(prev => ({
      ...prev,
      [btnId]: { tool: variant.id, graphic: variant.graphic || '' },
    }));
    handleSelectTool(variant.id);
  };

  // Render individual ChemDraw Button
  const renderChemDrawButton = (btn: ChemDrawButtonDef) => {
    const current = activeVariants[btn.id] || { tool: btn.defaultTool, graphic: btn.graphic };
    const isTemplateBtn = btn.id === 'Templates_ButtonID';
    const hasFlyout = (btn.variants && btn.variants.length > 0) || isTemplateBtn;
    const isToolActive = store.activeTool === current.tool || (btn.variants && btn.variants.some(v => v.id === store.activeTool));
    const isOpen = openFlyout === btn.id;

    return (
      <div key={btn.id} className="relative inline-flex flex-shrink-0">
        <button
          onClick={() => {
            if (btn.isFloatingTool && btn.subToolbarId) {
              // Templates button toggles the floating template library window
              toolbox.toggleToolbar(btn.subToolbarId);
            }
            handleSelectTool(current.tool);
          }}
          onDoubleClick={() => handleSelectTool(current.tool, true)}
          onContextMenu={e => {
            e.preventDefault();
            if (hasFlyout) {
              toggleFlyout(btn.id, e.currentTarget);
            }
          }}
          title={`${btn.title}${hasFlyout ? ' (右键或角标停留展开)' : ' (双击在画布中心放置)'}`}
          className={`w-[26px] h-[26px] relative rounded flex items-center justify-center transition-all border ${
            isToolActive
              ? 'bg-sky-500 text-white border-sky-600 shadow-inner'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200/90 shadow-2xs'
          }`}
        >
          {/* Authentic ChemDraw Icon */}
          <ChemIcon name={current.graphic || current.tool} size={18} />

          {/* Subtoolbar triangle indicator with hover dwell support */}
          {hasFlyout && (
            <span
              className={`absolute bottom-0 right-0 w-2.5 h-2.5 cursor-pointer flex items-center justify-center text-[7px] leading-none select-none hover:bg-black/10 rounded-br ${
                isToolActive ? 'text-white' : 'text-slate-500'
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

        {/* Flyout Subtoolbar Menu */}
        {isOpen && flyoutCoords && createPortal(
          <div
            ref={flyoutRef}
            style={{
              position: 'fixed',
              top: `${flyoutCoords.top}px`,
              left: `${flyoutCoords.left}px`,
            }}
            className="z-50 bg-white border border-slate-200/90 rounded-xl shadow-2xl p-2 min-w-56 max-w-72 text-xs select-none animate-in fade-in zoom-in-95 duration-100 backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 px-2 py-1 mb-1.5 border-b border-slate-100">
              <span className="truncate">{btn.title}</span>
              {btn.isFloatingTool && btn.subToolbarId && (
                <button
                  onClick={() => {
                    toolbox.setToolbarVisible(btn.subToolbarId!, true);
                    setOpenFlyout(null);
                  }}
                  className="text-sky-600 hover:text-sky-700 hover:underline normal-case font-medium text-[10px] shrink-0 ml-2"
                  title="在独立浮动窗口中打开"
                >
                  独立窗口 ↗
                </button>
              )}
            </div>

            {/* Template Library Categories */}
            {isTemplateBtn && (
              <div className="flex flex-col gap-0.5 max-h-72 overflow-y-auto">
                <div className="text-[10px] text-slate-400 px-2 py-0.5">选择模板库 (可点击打开浮动窗口):</div>
                {CHEMDRAW_TEMPLATE_LIBRARIES.map(lib => (
                  <button
                    key={lib.id}
                    onClick={() => {
                      toolbox.setToolbarVisible('templates_plugin', true);
                      window.dispatchEvent(
                        new CustomEvent('chemdraw-select-template-category', { detail: lib.id })
                      );
                      setOpenFlyout(null);
                    }}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors"
                  >
                    <span className="font-medium truncate">{lib.name}</span>
                    <span className="text-[10px] text-slate-400">打开 ↗</span>
                  </button>
                ))}
              </div>
            )}

            {/* Regular Variants Grid or List */}
            {btn.variants && !isTemplateBtn && (
              <div
                className={
                  btn.variants.length > 12
                    ? 'grid grid-cols-4 gap-1 max-h-72 overflow-y-auto p-1'
                    : 'flex flex-col gap-0.5 max-h-72 overflow-y-auto'
                }
              >
                {btn.variants.map((v, idx) => {
                  const isSelected = current.graphic === v.graphic;
                  if (btn.variants!.length > 12) {
                    // Dense grid tile for 56 arrows
                    return (
                      <button
                        key={`${v.graphic}-${idx}`}
                        onClick={() => handleVariantSelect(btn.id, v)}
                        className={`w-9 h-9 rounded flex items-center justify-center border transition-all hover:scale-105 active:scale-95 ${
                          isSelected
                            ? 'bg-sky-500 text-white border-sky-600 shadow-xs'
                            : 'bg-slate-50 hover:bg-sky-50 border-slate-200/80 text-slate-700'
                        }`}
                        title={v.label}
                      >
                        <ChemIcon name={v.graphic} size={20} />
                      </button>
                    );
                  }
                  // Normal item row for other subtoolbars
                  return (
                    <button
                      key={`${v.graphic}-${idx}`}
                      onClick={() => handleVariantSelect(btn.id, v)}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors ${
                        isSelected
                          ? 'bg-sky-500 text-white font-medium shadow-xs'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <ChemIcon name={v.graphic || v.id} size={18} />
                      <span className="truncate">{v.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>,
          document.body
        )}
      </div>
    );
  };

  // Group buttons into ChemDraw 18 columns
  const cols = Array.from({ length: 18 }, (_, i) => i + 1);

  return (
    <DockableToolbarFrame
      toolbarId="main"
      title="ChemDraw 主工具栏 (Main Tools)"
      minWidth={68}
      contentClassName="p-0.5"
    >
      <div className={`flex ${isVertical ? 'flex-col items-center gap-1.5 w-full h-fit' : 'flex-row items-center gap-1.5 h-fit'}`}>
        {/* 1. ChemDraw Standard 2-Row / 2-Column Matrix */}
        <div
          className={
            isVertical
              ? 'grid grid-cols-2 gap-0.5 w-[56px] justify-items-center'
              : 'grid grid-rows-2 grid-flow-col gap-0.5 justify-items-center'
          }
        >
          {isVertical ? (
            cols.map(c => {
              const b1 = CHEMDRAW_MAIN_BUTTONS.find(b => b.col === c && b.row === 1);
              const b2 = CHEMDRAW_MAIN_BUTTONS.find(b => b.col === c && b.row === 2);
              return (
                <React.Fragment key={c}>
                  {b1 && renderChemDrawButton(b1)}
                  {b2 && renderChemDrawButton(b2)}
                </React.Fragment>
              );
            })
          ) : (
            CHEMDRAW_MAIN_BUTTONS.map(btn => renderChemDrawButton(btn))
          )}
        </div>

        {/* Separator */}
        {isVertical ? (
          <div className="w-full h-px bg-slate-200 my-0.5 shrink-0" />
        ) : (
          <span className="w-px h-6 bg-slate-200 mx-0.5 shrink-0" />
        )}

        {/* 2. Elements Palette Strip */}
        <div
          className={
            isVertical
              ? 'grid grid-cols-2 gap-0.5 w-[56px] justify-items-center'
              : 'flex flex-wrap items-center gap-0.5 shrink-0'
          }
        >
          {ELEMENTS.map(elem => {
            const toolId = `atom_${elem.toLowerCase()}` as ChemTool;
            const isActive = store.activeTool === toolId;
            return (
              <button
                key={elem}
                onClick={() => handleSelectTool(toolId)}
                onDoubleClick={() => handleSelectTool(toolId, true)}
                title={`原子元素: ${elem} (双击在画布中心添加原子)`}
                className={`w-[26px] h-[26px] rounded font-mono font-bold text-xs flex items-center justify-center transition-all border shrink-0 ${
                  isActive
                    ? 'bg-sky-500 text-white border-sky-600 shadow-inner'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200/90 shadow-2xs'
                }`}
              >
                {elem}
              </button>
            );
          })}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
