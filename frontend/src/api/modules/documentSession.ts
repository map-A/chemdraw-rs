import { invoke } from '@tauri-apps/api/core';
import { isTauri } from './common';
import type { Molecule } from '../../types/chem';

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
  align: 'Left' | 'Center' | 'Right';
  line_height_ratio: number;
  rotation_deg: number;
  is_stacked_center: boolean;
  is_atom_label: boolean;
  lines: SceneTextLineDto[];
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
  kind: SceneNodeKindDto;
}

export interface RenderSceneDto {
  bounds: [number, number, number, number];
  bg_color: [number, number, number];
  default_color: [number, number, number];
  nodes: SceneNodeDto[];
  hit_boxes?: SceneHitBoxDto[];
}

export interface DocumentRasterDto {
  png_bytes: number[];
  bounds: [number, number, number, number];
  page_bounds: [number, number, number, number];
}

export interface DocumentStateDto {
  molecule: Molecule;
  can_undo: boolean;
  can_redo: boolean;
  undo_count: number;
  redo_count: number;
  raster?: DocumentRasterDto;
  scene?: RenderSceneDto;
  page_bounds?: [number, number, number, number];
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
  bondIds: number[]
): Promise<ClipboardExportPayload | null> {
  if (!isTauri) return null;
  return await invoke<ClipboardExportPayload>('doc_export_selection_clipboard', {
    docId,
    atomIds,
    bondIds,
  });
}

export async function docCutSelected(
  docId: string,
  atomIds: number[],
  bondIds: number[]
): Promise<ClipboardExportPayload | null> {
  if (!isTauri) return null;
  return await invoke<ClipboardExportPayload>('doc_cut_selected', {
    docId,
    atomIds,
    bondIds,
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
  atomIds: number[]
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_align_selected', {
    docId,
    mode,
    atomIds,
  });
}

export async function docDistributeSelected(
  docId: string,
  mode: string,
  atomIds: number[]
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_distribute_selected', {
    docId,
    mode,
    atomIds,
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
  dy: number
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
  });
}

export async function docTransformSelection(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  graphicIds: number[],
  textIds: number[],
  angleRad: number,
  scale: number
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
