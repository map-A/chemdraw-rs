import { invoke } from '@tauri-apps/api/core';
import { isTauri } from './common';
import type { BondType, Molecule } from '../../types/chem';
import type {
  DocumentStateDto,
  SelectionResultDto,
  StampCdxmlResultDto,
} from './documentSession';

export interface ChemStatsDto {
  raw_formula: string;
  subscript_formula: string;
  molecular_weight: number;
  exact_mass: number;
  formatted_mw: string;
  is_selection: boolean;
  atom_count: number;
  bond_count: number;
  element_counts: [string, number][];
  bond_type_counts: [string, number][];
  elemental_analysis: [string, number][];
  valence_warnings: [number, string][];
}

export interface CadGeometryMetricsDto {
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

export interface CadGeometryExtendedDto {
  metrics: CadGeometryMetricsDto;
  pair_distance_px?: number | null;
  pair_distance_angstrom?: number | null;
  pair_angle_deg?: number | null;
  pair_dx?: number | null;
  pair_dy?: number | null;
}

export interface ViewportFitResultDto {
  pan: [number, number];
  zoom: number;
  content_center: [number, number];
}

export interface HitTestDto {
  atom_id?: number | null;
  bond_id?: number | null;
  shape_id?: number | null;
  arrow_id?: number | null;
  bracket_id?: number | null;
  text_id?: number | null;
}

export interface JoinAtomsResultDto {
  merged_count: number;
  document_state: DocumentStateDto;
}

export interface SproutBondResultDto {
  added_atom_ids: number[];
  added_bond_ids: number[];
  document_state: DocumentStateDto;
}

export interface StructureActionResultDto {
  changed_count: number;
  document_state: DocumentStateDto;
}

export interface EntitySearchResultDto {
  atom_ids: number[];
  bond_ids: number[];
}

export interface NmrPeakDto {
  shift_ppm: number;
  intensity: number;
  splitting: string;
  assignment: string;
  atom_ids?: number[];
  nuclei_count?: number;
}

export interface NmrSpectrumResultDto {
  nucleus: string;
  frequency_mhz: number;
  solvent?: string;
  peaks: NmrPeakDto[];
  summary: string;
  acs_report_text?: string;
}

export interface StoichiometryComponentDto {
  id: number;
  role: string;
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

export interface StoichiometryReportDto {
  components: StoichiometryComponentDto[];
  limiting_reactant_id?: number | null;
  theoretical_yield_mg: number;
  theoretical_yield_mmol: number;
  isolated_yield_percent: number;
  atom_economy_percent: number;
  is_balanced: boolean;
  reaction_equation_str: string;
}

export interface BioSequenceStatsDto {
  clean_sequence: string;
  length: number;
  molecular_weight: number;
  isoelectric_point: number;
  extinction_280: number;
  helm_notation: string;
}

export interface CrystalCellMetricsDto {
  volume_a3: number;
  density_g_cm3: number;
  formula: string;
  molecular_weight: number;
  cif_content: string;
}

export interface RetroPrecursorDto {
  name: string;
  smiles: string;
  role: string;
}

export interface RetroDisconnectDto {
  reaction_name: string;
  conditions: string;
  confidence: number;
  estimated_yield: string;
  precursors: RetroPrecursorDto[];
}

export interface RetroRouteNodeDto {
  target_formula: string;
  molecular_weight: number;
  atom_count: number;
  disconnections: RetroDisconnectDto[];
}

export interface RGroupInputDto {
  label: string;
  substituents: string[];
}

export interface RLogicRuleDto {
  r_group: string;
  occurrence: string;
  rest_h: boolean;
  if_then: string;
}

export interface ChemicalPropertyReportDto {
  formula: string;
  subscript_formula: string;
  molecular_weight: number;
  exact_mass: number;
  log_p: number;
  tpsa: number;
  hbd: number;
  hba: number;
  smiles: string;
  elemental_analysis: [string, number][];
  valence_warnings: [number, string][];
}

export interface StructureToNameDto {
  preferred_name: string;
  systematic_name: string;
  formula: string;
  smiles: string;
  molecular_weight: number;
}

export interface StructureDiagnosticDto {
  atom_id?: number | null;
  bond_id?: number | null;
  severity: 'error' | 'warning' | 'info' | string;
  code: string;
  message: string;
  suggestion: string;
}

export interface StructureValidationReportDto {
  is_valid: boolean;
  formula: string;
  subscript_formula: string;
  molecular_weight: number;
  atom_count: number;
  bond_count: number;
  diagnostics: StructureDiagnosticDto[];
}

export interface Geometry3DMeasurementDto {
  prop_type: string;
  value: number;
  unit: string;
  formatted_label: string;
  centroid_3d: [number, number, number];
  vector_3d: [number, number, number];
  atom_ids: number[];
  anchor_2d_points: [number, number][];
  label_pos_2d: [number, number];
}

export interface MarkushEnumeratedItemDto {
  index: number;
  smiles: string;
  formula: string;
  molecular_weight: number;
  labels_summary: string;
}

export interface MarkushLibraryDto {
  items: MarkushEnumeratedItemDto[];
  sdf_content: string;
}

export interface ResolvedChemicalDto {
  query: string;
  matched_name: string;
  smiles: string;
  formula: string;
  molecular_weight: number;
  molecule: Molecule;
}

export interface ClipboardPreviewDto {
  detected_format: string;
  valid: boolean;
  atom_count: number;
  bond_count: number;
  formula: string;
  molecular_weight: number;
  preview_svg?: string | null;
}

export interface TlcSpotInputDto {
  lane_index: number;
  rf: number;
  color: string;
  label?: string | null;
}

export interface StylePatchParams {
  atomIds: number[];
  bondIds: number[];
  shapeIds: number[];
  textIds: number[];
  color?: string | null;
  fillColor?: string | null;
  fontFamily?: string | null;
  fontSize?: number | null;
  bold?: boolean | null;
  italic?: boolean | null;
  underline?: boolean | null;
  subscript?: boolean | null;
  superscript?: boolean | null;
  alignment?: string | null;
  lineHeightPt?: number | null;
  maxWidth?: number | null;
  rotationDeg?: number | null;
  strokeStyle?: string | null;
  arrowheadEnd?: string | null;
  fillStyle?: string | null;
  lineWidth?: number | null;
}

export async function docCalculateChemStats(
  docId: string,
  selectedAtomIds?: number[],
  selectedBondIds?: number[]
): Promise<ChemStatsDto | null> {
  if (!isTauri) return null;
  return await invoke<ChemStatsDto>('doc_calculate_chem_stats', {
    docId,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
    selectedBondIds: selectedBondIds && selectedBondIds.length > 0 ? selectedBondIds : null,
  });
}

export async function docCalculateGeometry(
  docId: string,
  selectedAtomIds?: number[]
): Promise<CadGeometryExtendedDto | null> {
  if (!isTauri) return null;
  return await invoke<CadGeometryExtendedDto>('doc_calculate_geometry', {
    docId,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
  });
}

export async function docFitViewport(
  docId: string,
  viewportWidth: number,
  viewportHeight: number,
  padding = 56
): Promise<ViewportFitResultDto | null> {
  if (!isTauri) return null;
  return await invoke<ViewportFitResultDto>('doc_fit_viewport', {
    docId,
    viewportWidth,
    viewportHeight,
    padding,
  });
}

export async function docHitTest(
  docId: string,
  x: number,
  y: number,
  zoom: number
): Promise<HitTestDto | null> {
  if (!isTauri) return null;
  return await invoke<HitTestDto>('doc_hit_test', { docId, x, y, zoom });
}

export async function docSelectConnectedComponent(
  docId: string,
  atomId?: number | null,
  bondId?: number | null
): Promise<SelectionResultDto | null> {
  if (!isTauri) return null;
  return await invoke<SelectionResultDto>('doc_select_connected_component', {
    docId,
    atomId: atomId ?? null,
    bondId: bondId ?? null,
  });
}

export async function docSnapBondCursor(
  anchorPos: [number, number],
  cursorPos: [number, number],
  fixedAngleDeg?: number | null,
  fixedLengthMult?: number | null,
  canonicalBondLen = 42
): Promise<[number, number]> {
  if (!isTauri) return cursorPos;
  return await invoke<[number, number]>('doc_snap_bond_cursor', {
    anchorPos,
    cursorPos,
    fixedAngleDeg: fixedAngleDeg && fixedAngleDeg > 0 ? fixedAngleDeg : null,
    fixedLengthMult: fixedLengthMult && fixedLengthMult > 0 ? fixedLengthMult : null,
    canonicalBondLen,
  });
}

export async function docPreviewChain(
  chainType: string,
  startPos: [number, number],
  cursorPos: [number, number],
  bondLength = 42
): Promise<[number, number][]> {
  if (!isTauri) return [startPos, cursorPos];
  return await invoke<[number, number][]>('doc_preview_chain', {
    chainType,
    startPos,
    cursorPos,
    bondLength,
  });
}

export async function docRotate3DAtoms(
  docId: string,
  selectedAtomIds: number[],
  yawRad: number,
  pitchRad: number,
  commit: boolean
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_rotate_3d_atoms', {
    docId,
    selectedAtomIds,
    yawRad,
    pitchRad,
    commit,
  });
}

export async function docDeleteSelection(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  arrowIds: number[],
  bracketIds: number[],
  textIds: number[],
  shapeIds: number[]
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_delete_selection', {
    docId,
    atomIds,
    bondIds,
    arrowIds,
    bracketIds,
    textIds,
    shapeIds,
  });
}

export async function docGroupSelection(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  arrowIds: number[],
  bracketIds: number[],
  textIds: number[],
  shapeIds: number[]
): Promise<[number, DocumentStateDto] | null> {
  if (!isTauri) return null;
  return await invoke<[number, DocumentStateDto] | null>('doc_group_selection', {
    docId,
    atomIds,
    bondIds,
    arrowIds,
    bracketIds,
    textIds,
    shapeIds,
  });
}

export async function docUngroupSelection(
  docId: string,
  atomIds: number[],
  bondIds: number[],
  arrowIds: number[],
  bracketIds: number[],
  textIds: number[],
  shapeIds: number[]
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_ungroup_selection', {
    docId,
    atomIds,
    bondIds,
    arrowIds,
    bracketIds,
    textIds,
    shapeIds,
  });
}

export async function docReorderShapes(
  docId: string,
  shapeIds: number[],
  toFront: boolean
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_reorder_shapes', {
    docId,
    shapeIds,
    toFront,
  });
}

export async function docJoinSelectedAtoms(
  docId: string,
  atomIds: number[],
  tolerance = 25.0
): Promise<JoinAtomsResultDto | null> {
  if (!isTauri) return null;
  return await invoke<JoinAtomsResultDto>('doc_join_selected_atoms', {
    docId,
    atomIds,
    tolerance,
  });
}

export async function docSproutOrConnectBond(
  docId: string,
  sourceAtomId: number | null,
  startPos: [number, number],
  endPos: [number, number],
  targetAtomId: number | null,
  bondType: BondType,
  element = 'C'
): Promise<SproutBondResultDto | null> {
  if (!isTauri) return null;
  return await invoke<SproutBondResultDto>('doc_sprout_or_connect_bond', {
    docId,
    sourceAtomId,
    startPos,
    endPos,
    targetAtomId,
    bondType,
    element,
  });
}

export async function docMergeMoleculeSubgraph(
  docId: string,
  incoming: Molecule,
  center?: [number, number] | null,
  angleRad?: number | null,
  scale?: number | null
): Promise<StampCdxmlResultDto | null> {
  if (!isTauri) return null;
  return await invoke<StampCdxmlResultDto>('doc_merge_molecule_subgraph', {
    docId,
    incoming,
    center: center ?? null,
    angleRad: angleRad ?? null,
    scale: scale ?? null,
  });
}

export async function docApplyStylePatch(
  docId: string,
  params: StylePatchParams
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_apply_style_patch', {
    docId,
    atomIds: params.atomIds,
    bondIds: params.bondIds,
    shapeIds: params.shapeIds,
    textIds: params.textIds,
    color: params.color ?? null,
    fillColor: params.fillColor ?? null,
    fontFamily: params.fontFamily ?? null,
    fontSize: params.fontSize ?? null,
    bold: params.bold ?? null,
    italic: params.italic ?? null,
    underline: params.underline ?? null,
    subscript: params.subscript ?? null,
    superscript: params.superscript ?? null,
    alignment: params.alignment ?? null,
    lineHeightPt: params.lineHeightPt ?? null,
    maxWidth: params.maxWidth ?? null,
    rotationDeg: params.rotationDeg ?? null,
    strokeStyle: params.strokeStyle ?? null,
    arrowheadEnd: params.arrowheadEnd ?? null,
    fillStyle: params.fillStyle ?? null,
    lineWidth: params.lineWidth ?? null,
  });
}

export async function docScaleCoordinates(
  docId: string,
  ratio: number
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto | null>('doc_scale_coordinates', { docId, ratio });
}

export async function docApplyStructureAction(
  docId: string,
  action: string,
  selectedAtomIds: number[],
  selectedBondIds: number[],
  extra?: string | null
): Promise<StructureActionResultDto | null> {
  if (!isTauri) return null;
  return await invoke<StructureActionResultDto>('doc_apply_structure_action', {
    docId,
    action,
    selectedAtomIds,
    selectedBondIds,
    extra: extra ?? null,
  });
}

export async function docSearchEntities(
  docId: string,
  query: string,
  matchCase: boolean,
  scopeAtoms: boolean,
  scopeBonds: boolean
): Promise<EntitySearchResultDto | null> {
  if (!isTauri) return null;
  return await invoke<EntitySearchResultDto>('doc_search_entities', {
    docId,
    query,
    matchCase,
    scopeAtoms,
    scopeBonds,
  });
}

export async function docAnalyzeStructureProps(
  docId: string,
  selectedAtomIds?: number[]
): Promise<ChemicalPropertyReportDto | null> {
  if (!isTauri) return null;
  return await invoke<ChemicalPropertyReportDto>('doc_analyze_structure_props', {
    docId,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
  });
}

export async function docStructureToName(
  docId: string,
  selectedAtomIds?: number[]
): Promise<StructureToNameDto | null> {
  if (!isTauri) return null;
  return await invoke<StructureToNameDto>('doc_structure_to_name', {
    docId,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
  });
}

export async function docGetDocumentExtra<T = unknown>(
  docId: string,
  key: string
): Promise<T | null> {
  if (!isTauri) return null;
  return await invoke<T | null>('doc_get_document_extra', { docId, key });
}

export async function docPredictNmr(
  docId: string,
  nucleus: '1H' | '13C',
  selectedAtomIds?: number[],
  frequencyMhz?: number,
  solvent?: string
): Promise<NmrSpectrumResultDto | null> {
  if (!isTauri) return null;
  return await invoke<NmrSpectrumResultDto>('doc_predict_nmr', {
    docId,
    nucleus,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
    frequencyMhz: frequencyMhz ?? null,
    solvent: solvent ?? null,
  });
}

export async function docCalculateStoichiometry(
  docId: string,
  limitingScaleMg?: number | null,
  isolatedMg?: number | null
): Promise<StoichiometryReportDto | null> {
  if (!isTauri) return null;
  return await invoke<StoichiometryReportDto>('doc_calculate_stoichiometry', {
    docId,
    limitingScaleMg: limitingScaleMg ?? null,
    isolatedMg: isolatedMg ?? null,
  });
}

export async function bioAnalyzeSequence(
  sequence: string
): Promise<BioSequenceStatsDto | null> {
  if (!isTauri) return null;
  return await invoke<BioSequenceStatsDto>('bio_analyze_sequence', { sequence });
}

export async function docStampHelmSequence(
  docId: string,
  input: string,
  seqType: 'peptide' | 'rna' | 'dna' = 'peptide',
  origin?: [number, number] | null
): Promise<StampCdxmlResultDto | null> {
  if (!isTauri) return null;
  return await invoke<StampCdxmlResultDto>('doc_stamp_helm_sequence', {
    docId,
    input,
    seqType,
    origin: origin ?? null,
  });
}

export async function crystalCalculateCell(
  docId: string,
  spaceGroup: string,
  a: number,
  b: number,
  c: number,
  alpha: number,
  beta: number,
  gamma: number,
  z: number,
  selectedAtomIds?: number[]
): Promise<CrystalCellMetricsDto | null> {
  if (!isTauri) return null;
  return await invoke<CrystalCellMetricsDto>('crystal_calculate_cell', {
    docId,
    spaceGroup,
    a,
    b,
    c,
    alpha,
    beta,
    gamma,
    z,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
  });
}

export async function docGenerateDftDeck(
  docId: string,
  engine: string,
  method: string,
  basisSet: string,
  task: string,
  charge: number,
  multiplicity: number,
  selectedAtomIds?: number[]
): Promise<string> {
  if (!isTauri) return '';
  return await invoke<string>('doc_generate_dft_deck', {
    docId,
    engine,
    method,
    basisSet,
    task,
    charge,
    multiplicity,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
  });
}

export async function docAnalyzeRetrosynthesis(
  docId: string,
  selectedAtomIds?: number[]
): Promise<RetroRouteNodeDto | null> {
  if (!isTauri) return null;
  return await invoke<RetroRouteNodeDto>('doc_analyze_retrosynthesis', {
    docId,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
  });
}

export async function markushEnumerateLibrary(
  scaffoldSmiles: string,
  rGroups: RGroupInputDto[],
  docId?: string | null,
  rLogicRules?: RLogicRuleDto[] | null
): Promise<MarkushLibraryDto | null> {
  if (!isTauri) return null;
  return await invoke<MarkushLibraryDto>('markush_enumerate_library', {
    scaffoldSmiles,
    rGroups,
    docId: docId ?? null,
    rLogicRules: rLogicRules ?? null,
  });
}

export async function resolveChemicalName(
  query: string
): Promise<ResolvedChemicalDto | null> {
  if (!isTauri) return null;
  return await invoke<ResolvedChemicalDto>('resolve_chemical_name', { query });
}

export async function previewClipboardChemical(
  text: string
): Promise<ClipboardPreviewDto | null> {
  if (!isTauri) return null;
  return await invoke<ClipboardPreviewDto>('preview_clipboard_chemical', { text });
}

export async function docStampTlcPlate(
  docId: string,
  laneCount: number,
  spots: TlcSpotInputDto[],
  solventSystem: string,
  showRfTable: boolean,
  origin?: [number, number] | null
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_stamp_tlc_plate', {
    docId,
    laneCount,
    spots,
    solventSystem,
    showRfTable,
    origin: origin ?? null,
  });
}

export async function docStampOrbital(
  docId: string,
  orbitalType: string,
  atomId?: number | null,
  pos?: [number, number] | null,
  color?: string | null
): Promise<DocumentStateDto | null> {
  if (!isTauri) return null;
  return await invoke<DocumentStateDto>('doc_stamp_orbital', {
    docId,
    orbitalType,
    atomId: atomId ?? null,
    pos: pos ?? null,
    color: color ?? null,
  });
}

export async function docDiagnoseStructure(
  docId: string,
  selectedAtomIds?: number[]
): Promise<StructureValidationReportDto | null> {
  if (!isTauri) return null;
  return await invoke<StructureValidationReportDto>('doc_diagnose_structure', {
    docId,
    selectedAtomIds: selectedAtomIds && selectedAtomIds.length > 0 ? selectedAtomIds : null,
  });
}

export async function docMeasure3DGeometry(
  docId: string,
  selectedAtomIds: number[],
  propType: string
): Promise<Geometry3DMeasurementDto | null> {
  if (!isTauri) return null;
  return await invoke<Geometry3DMeasurementDto>('doc_measure_3d_geometry', {
    docId,
    selectedAtomIds,
    propType,
  });
}
