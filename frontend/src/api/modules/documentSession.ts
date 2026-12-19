import { invoke } from '@tauri-apps/api/core';
import { isTauri } from './common';
import type { ChemicalStyle, Molecule, PageSetupConfig } from '../../types/chem';

export type DocumentCapability = 'CadFull' | 'MoleculeOnly' | 'ReactionOnly';

export type SceneEntityKind = 'Atom' | 'Bond' | 'Graphic' | 'TextBox';

export interface SceneHitBoxDto {
  kind: SceneEntityKind;
  id: number;
  bounds: [number, number, number, number];
}

export type PathSegmentDto =
  | { MoveTo: [number, number] }
  | { LineTo: [number, number] }
  | { CubicTo: [[number, number], [number, number], [number, number]] }
  | 'Close';

export interface SceneColorDto {
  rgb: [number, number, number];
  alpha: number;
}

export interface SceneStrokeDto {
  width: number;
  color: SceneColorDto;
  dash: [number, number] | null;
  round_cap: boolean;
}

export type SceneFillDto =
  | { Solid: SceneColorDto }
  | {
      Radial: {
        center: [number, number];
        radius: number;
        inner: SceneColorDto;
        outer: SceneColorDto;
      };
    }
  | {
      Linear: {
        start: [number, number];
        end: [number, number];
        start_color: SceneColorDto;
        end_color: SceneColorDto;
      };
    };

export interface SceneSpanDto {
  text: string;
  font_family: string;
  font_size: number;
  color: [number, number, number];
  is_bold: boolean;
  is_italic: boolean;
  is_underline: boolean;
  is_subscript: boolean;
  is_superscript: boolean;
}

export interface SceneTextLineDto {
  spans: SceneSpanDto[];
  max_font_size: number;
}

export interface PositionedTextDto {
  anchor: [number, number];
  bbox: [number, number, number, number] | null;
  align: 'Left' | 'Center' | 'Right' | 'Justify';
  line_height_ratio: number;
  rotation_deg: number;
  is_stacked_center: boolean;
  is_atom_label: boolean;
  lines: SceneTextLineDto[];
}

export interface TextRunDto {
  text: string;
  fontFamily?: string | null;
  fontSize?: number | null;
  bold?: boolean | null;
  italic?: boolean | null;
  underline?: boolean | null;
  subscript?: boolean | null;
  superscript?: boolean | null;
  color?: string | null;
}

export interface SceneClipDto {
  segments: PathSegmentDto[];
  even_odd: boolean;
}

export type SceneNodeKindDto =
  | {
      Path: {
        segments: PathSegmentDto[];
        fill: SceneFillDto | null;
        stroke: SceneStrokeDto | null;
        clip: SceneClipDto | null;
      };
    }
  | {
      Image: {
        bounds: [number, number, number, number];
        width: number;
        height: number;
        rgba: number[];
      };
    }
  | {
      Text: PositionedTextDto;
    };

export interface SceneNodeDto {
  z: number;
  prio: number;
  seq: number;
  entity_kind?: SceneEntityKind | null;
  entity_id?: number | null;
  fragment_id?: number | null;
  kind: SceneNodeKindDto;
}

export interface RenderSceneDto {
  bounds: [number, number, number, number];
  bg_color: [number, number, number];
  default_color: [number, number, number];
  nodes: SceneNodeDto[];
  hit_boxes?: SceneHitBoxDto[];
}

export interface AtomHitEntryDto {
  id: number;
  fragment_id: number;
  pos: [number, number];
  bounds: [number, number, number, number];
  element: string;
}

export interface BondHitEntryDto {
  id: number;
  fragment_id: number;
  source: number;
  target: number;
  p1: [number, number];
  p2: [number, number];
  order?: number;
}

export interface GraphicHitEntryDto {
  kind: 'Atom' | 'Bond' | 'Graphic' | 'TextBox';
  id: number;
  z_index: number;
  bounds: [number, number, number, number];
}

export interface HitIndexDto {
  atoms: AtomHitEntryDto[];
  bonds: BondHitEntryDto[];
  graphics: GraphicHitEntryDto[];
}

export interface FragmentSceneBucketDto {
  fragment_id: number;
  bbox: [number, number, number, number];
  nodes: SceneNodeDto[];
}

export interface SceneDiffDto {
  is_full_replace: boolean;
  full_scene?: RenderSceneDto | null;
  upserted_fragments: FragmentSceneBucketDto[];
  removed_fragment_ids: number[];
  graphics_nodes?: SceneNodeDto[] | null;
  bounds: [number, number, number, number];
  bg_color: [number, number, number];
  default_color: [number, number, number];
  hit_index: HitIndexDto;
}

export interface FragmentPropertySummaryDto {
  fragment_id: number;
  fragment_index: number;
  smiles: string;
  formula: string;
  molecular_weight: number;
  monoisotopic_mass: number;
  atom_count: number;
  bond_count: number;
}

export interface XcdxPropertiesDto {
  fragments: FragmentPropertySummaryDto[];
}

export interface DocumentRasterDto {
  png_bytes: number[];
  bounds: [number, number, number, number];
  page_bounds: [number, number, number, number];
}

export interface DocumentStateDto {
  doc_id?: string;
  title?: string;
  molecule: Molecule;
  can_undo: boolean;
  can_redo: boolean;
  undo_count: number;
  redo_count: number;
  undo_label?: string | null;
  redo_label?: string | null;
  can_repeat?: boolean;
  repeat_label?: string | null;
  is_dirty?: boolean;
  raster?: DocumentRasterDto;
  scene?: RenderSceneDto;
  scene_diff?: SceneDiffDto;
  page_bounds?: [number, number, number, number];
  page_setup?: PageSetupConfig;
  style?: ChemicalStyle;
  properties?: XcdxPropertiesDto;
  capability?: DocumentCapability;
  format?: string;
}

export interface ChemicalAnalysisData {
  formula: string;
  molecular_weight: number;
  exact_mass: number;
  mz_positive: number;
  mz_negative: number;
  elemental_analysis: Array<{ element: string; percentage: number }>;
  formatted_text: string;
}

export interface PhysicalPropertiesData {
  log_p: number;
  clog_p: number;
  molar_refractivity: number;
  boiling_point_c: number;
  boiling_point_k: number;
  melting_point_c: number;
  melting_point_k: number;
  critical_temperature_k: number;
  critical_pressure_bar: number;
  heat_of_formation_kj: number;
  gibbs_energy_kj: number;
  henrys_law_constant: number;
  tpsa: number;
  formatted_report: string;
}

export interface ChemicalWarningDetail {
  code: string;
  category: string;
  severity: string;
  message: string;
  atom_ids: number[];
  bond_ids: number[];
  suggestion?: string;
}

export interface Molecule3D {
  atoms: Array<{ id: number; element: string; pos: [number, number, number]; charge: number }>;
  bonds: Array<{ id: number; source: number; target: number; bond_type: string }>;
  formula: string;
  molecular_weight: number;
}

export interface ClipboardExportPayload {
  cdxml: string;
  smiles: string;
  molfile: string;
  png_base64?: string;
}

export interface PasteResultDto {
  document_state: DocumentStateDto;
  added_atom_ids: number[];
  added_bond_ids: number[];
  added_graphic_ids: number[];
  added_text_ids: number[];
}

export type RingTargetDto =
  | { type: 'BlankSpace'; id: [number, number] }
  | { type: 'Atom'; id: number }
  | { type: 'AtomSubstituent'; id: number }
  | { type: 'Bond'; id: number };

export type StructureTargetDto = RingTargetDto;

export interface StructurePreviewDto {
  points: [number, number][];
  bonds: [number, number, string, string | null][];
  is_fused: boolean;
  is_spiro: boolean;
  target_id: number | null;
  bond_length?: number;
  line_width?: number;
  bond_spacing?: number;
  anchor_pos?: [number, number] | null;
  anchor_bond_ends?: [[number, number], [number, number]] | null;
}

export interface ApplyStructureResultDto {
  document_state: DocumentStateDto;
  new_atom_ids: number[];
  new_bond_ids: number[];
  modified_bond_ids: number[];
}

export interface ApplyRingResultDto {
  document_state: DocumentStateDto;
  new_atom_ids: number[];
  new_bond_ids: number[];
  modified_bond_ids: number[];
}

export type ChemToolPayloadDto =
  | {
      action: 'ChainPoints';
      payload: {
        points: [number, number][];
        attach_atom_id?: number | null;
      };
    }
  | {
      action: 'AddTable';
      payload: {
        bounds: [number, number, number, number];
        rows: number;
        cols: number;
        stroke_width?: number;
      };
    }
  | {
      action: 'Chain';
      payload: {
        chain_type: string;
        length: number;
        start_pos?: [number, number];
        attach_atom_id?: number;
      };
    }
  | {
      action: 'ModifyBond';
      payload: {
        bond_id: number;
        new_bond_type: string;
      };
    }
  | {
      action: 'ApplySymbol';
      payload: {
        atom_id: number;
        symbol: string;
      };
    }
  | {
      action: 'StampFragment';
      payload: {
        fragment_id?: string;
        fragment_type?: string;
        target_pos?: [number, number];
        pos?: [number, number];
        attach_atom_id?: number;
      };
    }
  | {
      action: 'StampSuperatom';
      payload: {
        label: string;
        target_pos?: [number, number];
        pos?: [number, number];
        attach_atom_id?: number;
      };
    }
  | {
      action: 'TextOperation';
      payload: {
        op:
          | {
              type: 'InsertText';
              payload: {
                pos: [number, number];
                text: string;
                font_family?: string;
                font_size?: number;
                color?: string;
                bold?: boolean;
                italic?: boolean;
                alignment?: string;
              };
            }
          | {
              type: 'UpdateText';
              payload: {
                id: number;
                text?: string;
                font_family?: string;
                font_size?: number;
                color?: string;
                bold?: boolean;
                italic?: boolean;
                alignment?: string;
              };
            }
          | {
              type: 'FormatFormula';
              payload: {
                text_id?: number;
                atom_id?: number;
              };
            };
      };
    };

export interface ApplyChemToolResultDto {
  document_state: DocumentStateDto;
  new_atom_ids: number[];
  new_bond_ids: number[];
  modified_atom_ids: number[];
  modified_bond_ids: number[];
  new_text_ids: number[];
  modified_text_ids: number[];
}

export interface SelectedFragmentDto {
  molecule: Molecule;
  smiles: string;
  suggested_attachment_atom_id?: number | null;
  svg_preview: string;
}

export interface NicknameRecordDto {
  id: string;
  name: string;
  category: string;
  formula?: string | null;
  smiles?: string | null;
  cdxml?: string | null;
  attachment_atom_id?: number | null;
  is_builtin: boolean;
  updated_at: number;
}

export interface NicknamePageResultDto {
  items: NicknameRecordDto[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface ElementRecordDto {
  atomic_number: number;
  symbol: string;
  name_en: string;
  name_zh: string;
  period: number;
  group_num: number;
  category: string;
  atomic_weight: number;
  monoisotopic_mass: number;
  standard_valence: number;
  electronegativity: number | null;
  cpk_hex: string;
  electron_configuration: string;
  is_favorite?: boolean;
}

export async function elementsListAll(): Promise<ElementRecordDto[]> {
  if (!isTauri) return [];
  return await invoke<ElementRecordDto[]>('elements_list_all');
}

export async function elementsListFavorites(): Promise<ElementRecordDto[]> {
  if (!isTauri) return [];
  return await invoke<ElementRecordDto[]>('elements_list_favorites');
}

export async function elementsToggleFavorite(atomicNumber: number): Promise<boolean> {
  if (!isTauri) return false;
  return await invoke<boolean>('elements_toggle_favorite', { atomicNumber });
}

export async function nicknameListAll(): Promise<NicknameRecordDto[]> {
  if (!isTauri) return [];
  return await invoke<NicknameRecordDto[]>('nickname_list_all');
}

export async function nicknameQueryPage(
  page = 1,
  pageSize = 20,
  search?: string,
  category?: string
): Promise<NicknamePageResultDto> {
  if (!isTauri) {
    return { items: [], total: 0, page: 1, page_size: pageSize, total_pages: 1 };
  }
  return await invoke<NicknamePageResultDto>('nickname_query_page', {
    search: search && search.trim() ? search.trim() : null,
    category: category && category !== 'ALL' ? category : null,
    page,
    pageSize,
  });
}

export async function nicknameListCategories(): Promise<string[]> {
  if (!isTauri) return [];
  return await invoke<string[]>('nickname_list_categories');
}

export async function nicknameSave(record: NicknameRecordDto): Promise<void> {
  if (!isTauri) return;
  await invoke('nickname_save', { record });
}

export async function nicknameDelete(id: string): Promise<boolean> {
  if (!isTauri) return false;
  return await invoke<boolean>('nickname_delete', { id });
}

export async function nicknameGetPreview(id: string): Promise<string | null> {
  if (!isTauri) return null;
  try {
    return await invoke<string>('nickname_get_preview', { id });
  } catch {
    return null;
  }
}

export async function docExtractSelectedFragment(
  docId: string,
  atomIds: number[]
): Promise<SelectedFragmentDto | null> {
  if (!isTauri) return null;
  return await invoke<SelectedFragmentDto>('doc_extract_selected_fragment', {
    docId,
    atomIds,
  });
}

export async function docApplyChemTool(
  docId: string,
  payload: ChemToolPayloadDto
): Promise<ApplyChemToolResultDto | null> {
  if (!isTauri) return null;
  return await invoke<ApplyChemToolResultDto>('doc_apply_chem_tool', {
    docId,
    payload,
  });
}

export async function docApplyRingTool(
  docId: string,
  ringType: string,
  target: RingTargetDto,
  customRotation?: number,
  customScale?: number
): Promise<ApplyRingResultDto | null> {
  if (!isTauri) return null;
  return await invoke<ApplyRingResultDto>('doc_apply_ring_tool', {
    docId,
    ringType,
    target,
    customRotation: customRotation ?? null,
    customScale: customScale ?? null,
  });
}

export async function docGetStructurePreview(
  docId: string,
  toolId: string,
  target: StructureTargetDto,
  customRotation?: number,
  customScale?: number
): Promise<StructurePreviewDto | null> {
  if (!isTauri) return null;
  return await invoke<StructurePreviewDto>('doc_get_structure_preview', {
    docId,
    toolId,
    target,
    customRotation: customRotation ?? null,
    customScale: customScale ?? null,
  });
}

export async function docApplyStructureTool(
  docId: string,
  toolId: string,
  target: StructureTargetDto,
  customRotation?: number,
  customScale?: number
): Promise<ApplyStructureResultDto | null> {
  if (!isTauri) return null;
  return await invoke<ApplyStructureResultDto>('doc_apply_structure_tool', {
    docId,
    toolId,
    target,
    customRotation: customRotation ?? null,
    customScale: customScale ?? null,
  });
}

export async function docExportSelectionClipboard(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<ClipboardExportPayload | null> {
  if (!isTauri) return null;
  return await invoke<ClipboardExportPayload>('doc_export_selection_clipboard', {
    docId,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
  });
}

export async function docCutSelected(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<ClipboardExportPayload | null> {
  if (!isTauri) return null;
  return await invoke<ClipboardExportPayload>('doc_cut_selected', {
    docId,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
  });
}

export async function docPasteText(
  docId: string,
  text: string,
  targetPos?: [number, number]
): Promise<PasteResultDto | null> {
  if (!isTauri) return null;
  return await invoke<PasteResultDto>('doc_paste_text', {
    docId,
    text,
    targetPos: targetPos ?? null,
  });
}

export interface PasteSpecialResultDto {
  status: 'pasted' | 'open_name_modal' | 'open_sequence_modal';
  prefill_text: string;
  suggested_seq_type?: string | null;
  matched_label?: string | null;
  paste_result?: PasteResultDto | null;
}

export interface FullClipboardInspectionDto {
  change_count: number;
  flavors: string[];
  primary_format: string;
  raw_text: string;
  has_image: boolean;
  png_base64?: string | null;
  image_width?: number | null;
  image_height?: number | null;
  chem_preview?: {
    detected_format: string;
    valid: boolean;
    atom_count: number;
    bond_count: number;
    formula: string;
    molecular_weight: number;
    preview_svg?: string | null;
  } | null;
}

export async function docCopySelected(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<ClipboardExportPayload | null> {
  if (!isTauri) return null;
  return await invoke<ClipboardExportPayload>('doc_copy_selected', {
    docId,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
  });
}

export async function docCopyAsFormat(
  docId: string,
  format: string,
  atomIds: number[],
  bondIds: number[],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<string | null> {
  if (!isTauri) return null;
  return await invoke<string>('doc_copy_as_format', {
    docId,
    format,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
  });
}

export async function docPasteClipboard(
  docId: string,
  targetPos?: [number, number]
): Promise<PasteResultDto | null> {
  if (!isTauri) return null;
  return await invoke<PasteResultDto>('doc_paste_clipboard', {
    docId,
    targetPos: targetPos ?? null,
  });
}

export async function docPasteSpecial(
  docId: string,
  format: string,
  targetPos?: [number, number]
): Promise<PasteSpecialResultDto | null> {
  if (!isTauri) return null;
  return await invoke<PasteSpecialResultDto>('doc_paste_special', {
    docId,
    format,
    targetPos: targetPos ?? null,
  });
}

export async function inspectSystemClipboard(): Promise<FullClipboardInspectionDto | null> {
  if (!isTauri) return null;
  return await invoke<FullClipboardInspectionDto>('inspect_system_clipboard');
}

export async function clearSystemClipboard(): Promise<void> {
  if (!isTauri) return;
  await invoke<void>('clear_system_clipboard');
}

export async function writeSystemClipboardText(text: string): Promise<void> {
  if (!isTauri) return;
  await invoke<void>('write_system_clipboard_text', { text });
}

export async function docOpen(
  docId: string,
  initialMol?: Molecule,
  format?: string,
  capability?: DocumentCapability,
  filePath?: string
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_open', {
    docId,
    initialMol: initialMol || null,
    format: format || null,
    capability: capability || null,
    filePath: filePath || null,
  });
}

export async function docPromoteToCad(docId: string): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_promote_to_cad', { docId });
}

export async function docSetPageSetup(
  docId: string,
  pageSetup: import('../../types/chem').PageSetupConfig
): Promise<void> {
  if (!isTauri) return;
  await invoke('doc_set_page_setup', { docId, pageSetup });
}

export async function docRenderRaster(
  docId: string,
  dpi = 144
): Promise<DocumentRasterDto | null> {
  if (!isTauri) return null;
  try {
    const res = await invoke<DocumentRasterDto>('doc_render_raster', {
      docId,
      dpi,
    });
    if (!res || !res.png_bytes || !Array.isArray(res.png_bytes) || res.png_bytes.length === 0) {
      return null;
    }
    return res;
  } catch (err) {
    console.warn('doc_render_raster failed:', err);
    return null;
  }
}

export async function docClose(docId: string): Promise<void> {
  if (!isTauri) return;
  await invoke('doc_close', { docId });
}

export async function docGet(docId: string): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_get', { docId });
}

export type BackendTransactionOp = Record<string, unknown>;

interface RotateDeltaItem {
  id: number;
  prevPos3d: [number, number, number];
  nextPos3d: [number, number, number];
}

interface FlattenAtomItem {
  id: number;
  prevPos3d: [number, number, number];
  nextPos2d: [number, number];
}

export function mapChemOpToBackend(op: BackendTransactionOp): BackendTransactionOp {
  if (!op || typeof op !== 'object') return op;
  const opRecord = op as Record<string, unknown>;
  switch (opRecord.type) {
    case 'add_atom':
      return { type: 'AddAtom', payload: opRecord.atom };
    case 'remove_atom':
      return {
        type: 'RemoveAtom',
        payload: {
          atom: opRecord.prevAtom,
          removed_bonds: Array.isArray(opRecord.removedBonds) ? opRecord.removedBonds : [],
        },
      };
    case 'move_atoms':
      return {
        type: 'MoveAtoms',
        payload: {
          deltas: Array.isArray(opRecord.deltas)
            ? (opRecord.deltas as Array<{ id: number; dx: number; dy: number }>).map((d) => [d.id, d.dx, d.dy])
            : [],
        },
      };
    case 'add_bond':
      return { type: 'AddBond', payload: opRecord.bond };
    case 'remove_bond':
      return { type: 'RemoveBond', payload: opRecord.prevBond };
    case 'add_arrow':
      return { type: 'AddArrow', payload: opRecord.arrow };
    case 'remove_arrow':
      return { type: 'RemoveArrow', payload: opRecord.prevArrow };
    case 'add_bracket':
      return { type: 'AddBracket', payload: opRecord.bracket };
    case 'remove_bracket':
      return { type: 'RemoveBracket', payload: opRecord.prevBracket };
    case 'add_text':
      return { type: 'AddText', payload: opRecord.text };
    case 'remove_text':
      return { type: 'RemoveText', payload: opRecord.prevText };
    case 'move_texts':
      return {
        type: 'MoveTexts',
        payload: {
          deltas: Array.isArray(opRecord.deltas)
            ? (opRecord.deltas as Array<{ id: number; dx: number; dy: number }>).map((d) => [d.id, d.dx, d.dy])
            : [],
        },
      };
    case 'add_shape':
      return { type: 'AddShape', payload: opRecord.shape };
    case 'remove_shape':
      return { type: 'RemoveShape', payload: opRecord.prevShape };
    case 'move_shapes':
      return {
        type: 'MoveShapes',
        payload: {
          deltas: Array.isArray(opRecord.deltas)
            ? (opRecord.deltas as Array<{ id: number; dx: number; dy: number }>).map((d) => [d.id, d.dx, d.dy])
            : [],
        },
      };
    case 'add_group':
      return { type: 'AddGroup', payload: opRecord.group };
    case 'remove_group':
      return { type: 'RemoveGroup', payload: opRecord.prevGroup };
    case 'set_full_molecule':
      return {
        type: 'SetFullMolecule',
        payload: { prev: opRecord.prev, next: opRecord.next },
      };
    case 'rotate_atoms_3d': {
      const deltas = Array.isArray(opRecord.deltas) ? (opRecord.deltas as RotateDeltaItem[]) : [];
      return {
        type: 'RotateAtoms3D',
        payload: {
          deltas: deltas.map((d) => [d.id, d.prevPos3d, d.nextPos3d]),
        },
      };
    }
    case 'set_perspective':
      return {
        type: 'SetPerspective',
        payload: {
          atom_ids: opRecord.atomIds as number[],
          bond_ids: opRecord.bondIds as number[],
          prev_show: Boolean(opRecord.prevShow),
          next_show: Boolean(opRecord.nextShow),
        },
      };
    case 'flatten_atoms': {
      const atoms = Array.isArray(opRecord.atoms) ? (opRecord.atoms as FlattenAtomItem[]) : [];
      return {
        type: 'FlattenAtoms',
        payload: {
          atoms: atoms.map((a) => [a.id, a.prevPos3d, a.nextPos2d]),
        },
      };
    }
    case 'update_atom':
      return {
        type: 'UpdateAtom',
        payload: { prev: opRecord.prev, next: opRecord.next },
      };
    case 'update_bond':
      return {
        type: 'UpdateBond',
        payload: { prev: opRecord.prev, next: opRecord.next },
      };
    case 'update_bracket':
      return {
        type: 'UpdateBracket',
        payload: { prev: opRecord.prev, next: opRecord.next },
      };
    case 'update_arrow':
      return {
        type: 'UpdateArrow',
        payload: { prev: opRecord.prev, next: opRecord.next },
      };
    case 'update_shape':
      return {
        type: 'UpdateShape',
        payload: { prev: opRecord.prev, next: opRecord.next },
      };
    case 'update_text':
      return {
        type: 'UpdateText',
        payload: { prev: opRecord.prev, next: opRecord.next },
      };
    case 'batch':
      return {
        type: 'Batch',
        payload: Array.isArray(opRecord.ops)
          ? (opRecord.ops as BackendTransactionOp[]).map(mapChemOpToBackend)
          : [],
      };
    default:
      return op;
  }
}

export async function docApplyOp(docId: string, op: BackendTransactionOp): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  const backendOp = mapChemOpToBackend(op);
  return await invoke<DocumentStateDto>('doc_apply_op', { docId, op: backendOp });
}

export async function docBatchOps(docId: string, ops: BackendTransactionOp[]): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  const backendOps = ops.map(mapChemOpToBackend);
  return await invoke<DocumentStateDto | null>('doc_batch_ops', { docId, ops: backendOps });
}

export async function docSetMolecule(
  docId: string,
  next: Molecule,
  commitHistory = true
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_set_molecule', { docId, next, commitHistory });
}

export async function docUndoSession(docId: string): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_undo_session', { docId });
}

export async function docRedoSession(docId: string): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_redo_session', { docId });
}

export async function docCleanUp(
  docId: string,
  targetBondLen?: number,
  iterations?: number
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_clean_up', {
    docId,
    targetBondLen: targetBondLen ?? null,
    iterations: iterations ?? null,
  });
}

export async function docAlignSelected(
  docId: string,
  mode: string,
  atomIds: number[],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_align_selected', {
    docId,
    mode,
    atomIds,
    graphicIds,
    textIds,
  });
}

export async function docDistributeSelected(
  docId: string,
  mode: string,
  atomIds: number[],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_distribute_selected', {
    docId,
    mode,
    atomIds,
    graphicIds,
    textIds,
  });
}

export async function docCenterOnPage(
  docId: string,
  atomIds: number[] = [],
  bondIds: number[] = [],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_center_on_page', {
    docId,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
  });
}

export async function docClearDocument(docId: string): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_clear_document', { docId });
}

export async function docAddFrame(
  docId: string,
  frameType: string,
  atomIds: number[] = [],
  bondIds: number[] = [],
  graphicIds: number[] = [],
  textIds: number[] = [],
  color?: string | null
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_add_frame', {
    docId,
    frameType,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
    color: color ?? null,
  });
}

export async function docFlattenEntities(
  docId: string,
  atomIds: number[] = [],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_flatten_entities', {
    docId,
    atomIds,
    graphicIds,
    textIds,
  });
}

export async function docCalculateProperties(docId: string): Promise<ChemicalAnalysisData | null> {
  if (!isTauri) return null;
  return await invoke<ChemicalAnalysisData>('doc_calculate_properties', { docId });
}

export async function docCalculatePhysicalProps(docId: string): Promise<PhysicalPropertiesData | null> {
  if (!isTauri) return null;
  return await invoke<PhysicalPropertiesData>('doc_calculate_physical_props', { docId });
}

export async function docValidateStructure(docId: string): Promise<ChemicalWarningDetail[]> {
  if (!isTauri) return [];
  return await invoke<ChemicalWarningDetail[]>('doc_validate_structure', { docId });
}

export async function docGenerate3D(docId: string): Promise<Molecule3D | null> {
  if (!isTauri) return null;
  return await invoke<Molecule3D>('doc_generate_3d', { docId });
}

export interface SelectionResultDto {
  atom_ids: number[];
  bond_ids: number[];
  graphic_ids: number[];
  text_ids: number[];
}

export async function docSelectAtPoint(
  docId: string,
  x: number,
  y: number,
  tolerance?: number
): Promise<SelectionResultDto | null> {
  if (!isTauri) return null;
  return await invoke<SelectionResultDto>('doc_select_at_point', {
    docId,
    x,
    y,
    tolerance: tolerance ?? null,
  });
}

export async function docSelectInRect(
  docId: string,
  rect: [number, number, number, number]
): Promise<SelectionResultDto | null> {
  if (!isTauri) return null;
  return await invoke<SelectionResultDto>('doc_select_in_rect', {
    docId,
    rect,
  });
}

export async function docSelectInPolygon(
  docId: string,
  polygon: [number, number][]
): Promise<SelectionResultDto | null> {
  if (!isTauri) return null;
  return await invoke<SelectionResultDto>('doc_select_in_polygon', {
    docId,
    polygon,
  });
}

export async function docTranslateSelection(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  graphicIds: number[],
  textIds: number[],
  dx: number,
  dy: number,
  txGroupId?: string
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_translate_selection', {
    docId,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
    dx,
    dy,
    txGroupId: txGroupId ?? null,
  });
}

export async function docTransformSelection(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  graphicIds: number[],
  textIds: number[],
  angleRad: number,
  scale: number,
  txGroupId?: string,
  flipX = false,
  flipY = false
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_transform_selection', {
    docId,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
    angleRad,
    scale,
    txGroupId: txGroupId ?? null,
    flipX,
    flipY,
  });
}

export interface StampCdxmlResultDto {
  document_state: DocumentStateDto;
  added_atom_ids: number[];
  added_bond_ids: number[];
  added_graphic_ids: number[];
  added_text_ids: number[];
  group_id?: number | null;
}

export async function docStampCdxmlTemplate(
  docId: string,
  cdxml: string,
  center: [number, number],
  angleRad = 0,
  scale = 1.0,
  normalizeBondLength = false,
  createGroup = true
): Promise<StampCdxmlResultDto | null> {
  if (!isTauri) return null;
  return await invoke<StampCdxmlResultDto>('doc_stamp_cdxml_template', {
    docId,
    cdxml,
    center,
    angleRad,
    scale,
    normalizeBondLength,
    createGroup,
  });
}

// ============================================================================
// Unified XCDX CommandCenter Frontend Contract (`cmd_*` + Fragment Scene Cache)
// ============================================================================

export interface FidelityWarningDto {
  code: string;
  message: string;
}

export interface ExportFidelityReportDto {
  target_format: string;
  is_lossless: boolean;
  recommended_format: string;
  warnings: FidelityWarningDto[];
}

export interface SaveReceiptDto {
  saved_path: string;
  format: string;
  fidelity: ExportFidelityReportDto;
}

export interface DocumentFragmentRecordDto {
  doc_id: string;
  fragment_id: number;
  fragment_index: number;
  formula: string;
  molecular_weight: number;
  monoisotopic_mass: number;
  smiles: string;
  atom_count: number;
  bond_count: number;
  bbox: [number, number, number, number];
}

export type XcdxCommandDto =
  | {
      cmd: 'AddAtom';
      args: {
        element: string;
        pos: [number, number];
        charge?: number;
        isotope?: number | null;
      };
    }
  | {
      cmd: 'SetAtomProps';
      args: {
        atom_id: number;
        element?: string;
        charge?: number;
        isotope?: number | null;
        radical?: boolean;
        custom_label?: string | null;
      };
    }
  | {
      cmd: 'ApplyAtomSymbol';
      args: {
        atom_id: number;
        symbol: string;
      };
    }
  | {
      cmd: 'AddOrCycleBond';
      args: {
        start_atom_id?: number | null;
        start_pos: [number, number];
        end_atom_id?: number | null;
        end_pos: [number, number];
        bond_type?: string;
      };
    }
  | {
      cmd: 'ModifyBond';
      args: {
        bond_id: number;
        bond_type: string;
        swap_direction?: boolean;
      };
    }
  | {
      cmd: 'SproutBond';
      args: {
        atom_id: number;
        bond_type?: string;
        element?: string;
        angle_rad?: number | null;
      };
    }
  | {
      cmd: 'PlaceStructure';
      args: {
        tool_id: string;
        target: StructureTargetDto;
        rotation_rad?: number | null;
        scale?: number | null;
      };
    }
  | {
      cmd: 'GrowChain';
      args: {
        chain_type: string;
        start_pos: [number, number];
        cursor_pos: [number, number];
        attach_atom_id?: number | null;
      };
    }
  | {
      cmd: 'ApplyChemTool';
      args: {
        payload: ChemToolPayloadDto;
      };
    }
  | {
      cmd: 'PasteContent';
      args: {
        content: string;
        target_pos?: [number, number] | null;
      };
    }
  | {
      cmd: 'JoinAtoms';
      args: {
        atom_a: number;
        atom_b: number;
      };
    }
  | {
      cmd: 'RemoveEntities';
      args: {
        atom_ids?: number[];
        bond_ids?: number[];
        graphic_ids?: number[];
        text_ids?: number[];
      };
    }
  | {
      cmd: 'AddGraphic';
      args: {
        entity: Record<string, unknown>;
        z_index?: number | null;
        stroke_color?: string | null;
        fill_color?: string | null;
      };
    }
  | {
      cmd: 'UpdateGraphic';
      args: {
        id: number;
        entity: Record<string, unknown>;
      };
    }
  | {
      cmd: 'UpsertTextBox';
      args: {
        id?: number | null;
        pos: [number, number];
        text: string;
        font_family?: string | null;
        font_size?: number | null;
        bold?: boolean;
        italic?: boolean;
        underline?: boolean;
        subscript?: boolean;
        superscript?: boolean;
        formula_mode?: boolean;
        justification?: string | null;
        color?: string | null;
        line_height_pt?: number | null;
        max_width?: number | null;
        rotation_deg?: number | null;
        runs?: TextRunDto[] | null;
      };
    }
  | {
      cmd: 'ReorderZ';
      args: {
        entity_ids: number[];
        bring_to_front: boolean;
      };
    }
  | {
      cmd: 'TranslateEntities';
      args: {
        atom_ids?: number[];
        bond_ids?: number[];
        graphic_ids?: number[];
        text_ids?: number[];
        dx: number;
        dy: number;
      };
    }
  | {
      cmd: 'TransformEntities';
      args: {
        atom_ids?: number[];
        bond_ids?: number[];
        graphic_ids?: number[];
        text_ids?: number[];
        angle_rad: number;
        scale: number;
        flip_x?: boolean;
        flip_y?: boolean;
      };
    }
  | {
      cmd: 'CleanUp2D';
      args: {
        fragment_ids?: number[] | null;
        target_bond_length?: number | null;
      };
    }
  | {
      cmd: 'AlignEntities';
      args: {
        mode: string;
        atom_ids: number[];
        graphic_ids?: number[];
        text_ids?: number[];
      };
    }
  | {
      cmd: 'DistributeEntities';
      args: {
        mode: string;
        atom_ids: number[];
        graphic_ids?: number[];
        text_ids?: number[];
      };
    }
  | {
      cmd: 'CenterOnPage';
      args: {
        atom_ids?: number[];
        bond_ids?: number[];
        graphic_ids?: number[];
        text_ids?: number[];
      };
    }
  | {
      cmd: 'ClearDocument';
    }
  | {
      cmd: 'AddFrame';
      args: {
        frame_type: string;
        atom_ids?: number[];
        bond_ids?: number[];
        graphic_ids?: number[];
        text_ids?: number[];
        color?: string | null;
      };
    }
  | {
      cmd: 'FlattenEntities';
      args: {
        atom_ids?: number[];
        graphic_ids?: number[];
        text_ids?: number[];
      };
    }
  | {
      cmd: 'ApplyStyle';
      args: {
        style: ChemicalStyle;
      };
    }
  | {
      cmd: 'ApplyStructureAction';
      args: {
        action: string;
        atom_ids?: number[];
        bond_ids?: number[];
        extra?: string | null;
      };
    }
  | {
      cmd: 'SetAtomExtendedProps';
      args: {
        atom_id: number;
        element?: string;
        charge?: number;
        isotope?: number | null;
        radical?: boolean;
        explicit_hydrogens?: number | null;
        custom_label?: string | null;
        substituents?: string | null;
        free_sites?: number | null;
        ring_bond_count?: string | null;
        unsaturation?: string | null;
        abnormal_valence?: boolean;
        enhanced_stereo?: string | null;
        stereo_group?: number | null;
        reaction_change?: string | null;
        reaction_stereo?: string | null;
        isotopic_abundance?: string | null;
        color?: string;
      };
    }
  | {
      cmd: 'SetBondProps';
      args: {
        bond_id: number;
        bond_type?: string;
        swap_direction?: boolean;
        stereo?: string | null;
        topology?: string | null;
        reaction_center?: string | null;
        double_position?: string | null;
        line_width?: number;
        color?: string;
      };
    }
  | {
      cmd: 'UpdateBracketProps';
      args: {
        id: number;
        bracket_type?: string;
        subscript?: string | null;
        usage?: string;
        repeat_pattern?: string;
        flip_type?: string;
        color?: string;
      };
    }
  | {
      cmd: 'UpdateArrowProps';
      args: {
        id: number;
        arrow_type?: string;
        stroke_width?: number;
        dashed?: boolean;
        head_size?: number;
        head_width?: number;
        angular_size?: number | null;
        color?: string;
      };
    }
  | {
      cmd: 'UpdateShapeProps';
      args: {
        id: number;
        stroke_color?: string;
        fill_color?: string;
        line_width?: number;
        dashed?: boolean;
        corner_radius?: number | null;
      };
    }
  | {
      cmd: 'SetDocumentExtra';
      args: {
        key: string;
        value?: unknown;
      };
    };

export interface FragmentSceneCacheState {
  fragments: Map<number, FragmentSceneBucketDto>;
  graphicsNodes: SceneNodeDto[];
  hitIndex: HitIndexDto;
}

export function createEmptyFragmentSceneCache(): FragmentSceneCacheState {
  return {
    fragments: new Map<number, FragmentSceneBucketDto>(),
    graphicsNodes: [],
    hitIndex: { atoms: [], bonds: [], graphics: [] },
  };
}

/**
 * Apply an O(|dirty_fragments|) `SceneDiffDto` onto a tab's fragment scene cache
 * and assemble the updated `RenderSceneDto` without touching unchanged fragments.
 */
export function applySceneDiffToCache(
  cache: FragmentSceneCacheState,
  diff: SceneDiffDto
): RenderSceneDto {
  if (diff.is_full_replace) {
    cache.fragments.clear();
  }
  for (const removedId of diff.removed_fragment_ids) {
    cache.fragments.delete(removedId);
  }
  for (const bucket of diff.upserted_fragments) {
    cache.fragments.set(bucket.fragment_id, bucket);
  }
  if (diff.graphics_nodes) {
    cache.graphicsNodes = diff.graphics_nodes;
  }
  cache.hitIndex = diff.hit_index;

  if (diff.full_scene) {
    return diff.full_scene;
  }

  const mergedNodes: SceneNodeDto[] = [];
  for (const bucket of cache.fragments.values()) {
    for (const node of bucket.nodes) {
      mergedNodes.push(node);
    }
  }
  for (const gnode of cache.graphicsNodes) {
    mergedNodes.push(gnode);
  }
  mergedNodes.sort((a, b) => a.z - b.z || a.prio - b.prio || a.seq - b.seq);

  const hitBoxes: SceneHitBoxDto[] = [];
  if (diff.hit_index) {
    for (const a of diff.hit_index.atoms || []) {
      const bounds: [number, number, number, number] =
        Array.isArray(a.bounds) && a.bounds.length >= 4
          ? a.bounds
          : [a.pos[0] - 5, a.pos[1] - 5, a.pos[0] + 5, a.pos[1] + 5];
      hitBoxes.push({ kind: 'Atom', id: a.id, bounds });
    }
    for (const b of diff.hit_index.bonds || []) {
      hitBoxes.push({
        kind: 'Bond',
        id: b.id,
        bounds: [
          Math.min(b.p1[0], b.p2[0]),
          Math.min(b.p1[1], b.p2[1]),
          Math.max(b.p1[0], b.p2[0]),
          Math.max(b.p1[1], b.p2[1]),
        ],
      });
    }
    for (const g of diff.hit_index.graphics || []) {
      if (Array.isArray(g.bounds) && g.bounds.length >= 4) {
        hitBoxes.push({
          kind: g.kind === 'TextBox' ? 'TextBox' : 'Graphic',
          id: g.id,
          bounds: g.bounds,
        });
      }
    }
  }

  return {
    bounds: diff.bounds,
    bg_color: diff.bg_color,
    default_color: diff.default_color,
    nodes: mergedNodes,
    hit_boxes: hitBoxes,
  };
}

export async function cmdOpen(
  docId: string,
  options?: {
    filePath?: string;
    rawBytes?: number[];
    formatHint?: string;
    initialMol?: Molecule;
  }
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('cmd_open', {
    docId,
    filePath: options?.filePath ?? null,
    rawBytes: options?.rawBytes ?? null,
    formatHint: options?.formatHint ?? null,
    initialMol: options?.initialMol ?? null,
  });
}

export async function cmdDispatch(
  docId: string,
  command: XcdxCommandDto,
  txGroupId?: string
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('cmd_dispatch', {
    docId,
    command,
    txGroupId: txGroupId ?? null,
  });
}

export async function cmdPreview(
  docId: string,
  command: XcdxCommandDto
): Promise<StructurePreviewDto | null> {
  if (!isTauri) return null;
  return await invoke<StructurePreviewDto>('cmd_preview', {
    docId,
    command,
  });
}

export async function cmdUndo(docId: string): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('cmd_undo', { docId });
}

export async function cmdRedo(docId: string): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('cmd_redo', { docId });
}

export async function cmdRepeat(
  docId: string,
  atomIds: number[] = [],
  bondIds: number[] = [],
  graphicIds: number[] = [],
  textIds: number[] = []
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('cmd_repeat', {
    docId,
    atomIds,
    bondIds,
    graphicIds,
    textIds,
  });
}

export async function cmdCheckSaveFidelity(
  docId: string,
  targetFormat: string
): Promise<ExportFidelityReportDto | null> {
  if (!isTauri) return null;
  return await invoke<ExportFidelityReportDto>('cmd_check_save_fidelity', {
    docId,
    targetFormat,
  });
}

export async function cmdSave(
  docId: string,
  filePath: string,
  format?: string
): Promise<SaveReceiptDto | null> {
  if (!isTauri) return null;
  return await invoke<SaveReceiptDto>('cmd_save', {
    docId,
    filePath,
    format: format ?? null,
  });
}

export async function cmdExport(
  docId: string,
  format: string,
  dpi = 300,
  transparent = false
): Promise<number[] | null> {
  if (!isTauri) return null;
  return await invoke<number[]>('cmd_export', {
    docId,
    format,
    dpi,
    transparent,
  });
}

export async function cmdRecoverDrafts(): Promise<DocumentStateDto[]> {
  if (!isTauri) return [];
  return await invoke<DocumentStateDto[]>('cmd_recover_drafts');
}

export async function dbSearchDocumentFragments(
  query: string,
  minMw?: number,
  maxMw?: number,
  limit = 50
): Promise<DocumentFragmentRecordDto[]> {
  if (!isTauri) return [];
  return await invoke<DocumentFragmentRecordDto[]>('db_search_document_fragments', {
    query,
    minMw: minMw ?? null,
    maxMw: maxMw ?? null,
    limit,
  });
}
