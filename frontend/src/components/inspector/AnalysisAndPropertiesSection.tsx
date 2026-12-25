import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileDown,
  FlaskConical,
} from 'lucide-react';
import { documentStore, useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { notificationService } from '../../services/notificationService';
import {
  docAnalyzeStructureProps,
  docCalculateGeometry,
  docCalculatePhysicalProps,
  docCalculateProperties,
  type ChemicalPropertyReportDto,
} from '../../api';
import { useStructureAnalysisStore } from '../../store/structureAnalysis';
import { INSPECTOR_FOCUS_EVENT, type InspectorFocusRequest } from './inspectorEvents';

const PROTON_MASS_DA = 1.007276;

export interface AnalysisAndPropertiesSectionProps {
  scopeAtomIds?: number[];
  defaultExpandThermo?: boolean;
}

export const AnalysisAndPropertiesSection: React.FC<AnalysisAndPropertiesSectionProps> = ({
  scopeAtomIds = [],
  defaultExpandThermo = false,
}) => {
  const store = useDocumentStore();
  const globalAnalysis = useStructureAnalysisStore();
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  const [includeFormula, setIncludeFormula] = useState(true);
  const [includeMW, setIncludeMW] = useState(true);
  const [includeExactMass, setIncludeExactMass] = useState(true);
  const [includeMz, setIncludeMz] = useState(true);
  const [includeEA, setIncludeEA] = useState(true);

  const [expandThermo, setExpandThermo] = useState(defaultExpandThermo);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [propsReport, setPropsReport] = useState<ChemicalPropertyReportDto | null>(null);
  const [mzPair, setMzPair] = useState<{ pos: number; neg: number } | null>(null);
  const [physProps, setPhysProps] = useState<{
    logP: string;
    clogP: string;
    mr: string;
    tpsa: string;
    bpC: string;
    bpK: string;
    mpC: string;
    mpK: string;
    critTempK: string;
    critPressBar: string;
    heatFormationKj: string;
    gibbsEnergyKj: string;
    henrysLaw: string;
  } | null>(null);

  const docId = store.activeDoc?.id || '';
  const scopeKey = scopeAtomIds.join(',');
  const isSubstructureScope =
    scopeAtomIds.length > 0 && scopeAtomIds.length < store.molecule.atoms.length;

  useEffect(() => {
    const onFocus = (ev: Event) => {
      const detail = (ev as CustomEvent<InspectorFocusRequest>).detail;
      if (detail?.target === 'properties') {
        setExpandThermo(true);
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else if (detail?.target === 'analysis') {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };
    window.addEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
    return () => window.removeEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
  }, []);

  useEffect(() => {
    if (!docId) {
      setPropsReport(null);
      setMzPair(null);
      setPhysProps(null);
      return;
    }
    let alive = true;
    const targetIds = scopeAtomIds.length > 0 ? scopeAtomIds : undefined;

    Promise.all([
      docAnalyzeStructureProps(docId, targetIds),
      docCalculateProperties(docId),
      docCalculatePhysicalProps(docId),
    ])
      .then(([scopedRep, docChem, docPhys]) => {
        if (!alive) return;
        setPropsReport(scopedRep);
        if (scopedRep && scopedRep.exact_mass > 0 && isSubstructureScope) {
          setMzPair({
            pos: scopedRep.exact_mass + PROTON_MASS_DA,
            neg: Math.max(0, scopedRep.exact_mass - PROTON_MASS_DA),
          });
        } else if (docChem) {
          setMzPair({
            pos: docChem.mz_positive,
            neg: docChem.mz_negative,
          });
        } else if (scopedRep && scopedRep.exact_mass > 0) {
          setMzPair({
            pos: scopedRep.exact_mass + PROTON_MASS_DA,
            neg: Math.max(0, scopedRep.exact_mass - PROTON_MASS_DA),
          });
        } else {
          setMzPair(null);
        }

        if (docPhys) {
          setPhysProps({
            logP: (scopedRep ? scopedRep.log_p : docPhys.log_p).toFixed(2),
            clogP: docPhys.clog_p.toFixed(2),
            mr: docPhys.molar_refractivity.toFixed(2),
            tpsa: (scopedRep ? scopedRep.tpsa : docPhys.tpsa).toFixed(1),
            bpC: docPhys.boiling_point_c.toFixed(1),
            bpK: docPhys.boiling_point_k.toFixed(1),
            mpC: docPhys.melting_point_c.toFixed(1),
            mpK: docPhys.melting_point_k.toFixed(1),
            critTempK: docPhys.critical_temperature_k.toFixed(1),
            critPressBar: docPhys.critical_pressure_bar.toFixed(2),
            heatFormationKj: docPhys.heat_of_formation_kj.toFixed(1),
            gibbsEnergyKj: docPhys.gibbs_energy_kj.toFixed(1),
            henrysLaw: docPhys.henrys_law_constant.toFixed(2),
          });
        } else {
          setPhysProps(null);
        }
      })
      .catch(() => {
        if (!alive) return;
        setPropsReport(null);
      });

    return () => {
      alive = false;
    };
  }, [docId, store.molecule, scopeKey, isSubstructureScope]);

  const effectiveSummary = useMemo(() => {
    const formula =
      propsReport?.subscript_formula ||
      propsReport?.formula ||
      globalAnalysis.chemStats.subscript_formula ||
      globalAnalysis.chemStats.raw_formula ||
      '—';
    const rawFormula =
      propsReport?.formula || globalAnalysis.chemStats.raw_formula || 'N/A';
    const mwNum =
      propsReport?.molecular_weight ?? globalAnalysis.chemStats.molecular_weight ?? 0;
    const exactNum =
      propsReport?.exact_mass ?? globalAnalysis.chemStats.exact_mass ?? 0;
    const mzPosNum =
      mzPair?.pos ?? (exactNum > 0 ? exactNum + PROTON_MASS_DA : 0);
    const mzNegNum =
      mzPair?.neg ?? (exactNum > 0 ? Math.max(0, exactNum - PROTON_MASS_DA) : 0);
    const eaList =
      propsReport?.elemental_analysis ?? globalAnalysis.chemStats.elemental_analysis ?? [];
    const eaStr = eaList.map(([sym, pct]) => `${sym}, ${pct.toFixed(2)}%`).join('; ');

    return {
      formula,
      rawFormula,
      mw: mwNum.toFixed(2),
      exactMass: exactNum.toFixed(4),
      mzPos: mzPosNum.toFixed(4),
      mzNeg: mzNegNum.toFixed(4),
      eaList,
      eaStr,
      smiles: propsReport?.smiles || '',
      hbd: propsReport?.hbd ?? 0,
      hba: propsReport?.hba ?? 0,
      valenceWarnings:
        propsReport?.valence_warnings ?? globalAnalysis.chemStats.valence_warnings ?? [],
    };
  }, [propsReport, mzPair, globalAnalysis.chemStats]);

  const markCopied = (key: string) => {
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  /**
   * Computes an intelligent placement coordinate directly centered below the target
   * structure's bounding box (with IPC geometry primary and client atom bbox fallback).
   */
  const resolveSmartBelowPosition = async (): Promise<[number, number]> => {
    if (docId) {
      try {
        const geo = await docCalculateGeometry(
          docId,
          scopeAtomIds.length > 0 ? scopeAtomIds : undefined
        );
        if (geo && geo.metrics.total_atoms > 0) {
          const [, , , maxY] = geo.metrics.bbox;
          const cx = Math.round(geo.metrics.centroid[0]);
          return [Math.max(40, cx - 72), Math.round(maxY + 28)];
        }
      } catch {
        // fall through to local atom coordinate fallback
      }
    }

    const atoms =
      scopeAtomIds.length > 0
        ? store.molecule.atoms.filter((a) => scopeAtomIds.includes(a.id))
        : store.molecule.atoms;
    if (atoms.length > 0) {
      let minX = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const a of atoms) {
        if (a.pos[0] < minX) minX = a.pos[0];
        if (a.pos[0] > maxX) maxX = a.pos[0];
        if (a.pos[1] > maxY) maxY = a.pos[1];
      }
      const centerX = (minX + maxX) * 0.5;
      return [Math.max(40, Math.round(centerX - 72)), Math.round(maxY + 28)];
    }

    return [180, 260];
  };

  const buildSelectedAnalysisLines = (): string => {
    const lines: string[] = [];
    if (includeFormula) lines.push(`Formula: ${effectiveSummary.formula}`);
    if (includeMW) lines.push(`MW: ${effectiveSummary.mw} g/mol`);
    if (includeExactMass) lines.push(`Exact Mass: ${effectiveSummary.exactMass}`);
    if (includeMz) {
      lines.push(`m/z: ${effectiveSummary.mzPos} ([M+H]+), ${effectiveSummary.mzNeg} ([M-H]-)`);
    }
    if (includeEA && effectiveSummary.eaStr) {
      lines.push(`EA: ${effectiveSummary.eaStr}`);
    }
    return lines.join('\n');
  };

  const buildPropertiesReportText = (): string => {
    const logP = physProps?.logP ?? (propsReport ? propsReport.log_p.toFixed(2) : '0.00');
    const clogP = physProps?.clogP ?? logP;
    const tpsa = physProps?.tpsa ?? (propsReport ? propsReport.tpsa.toFixed(1) : '0.0');
    const mr = physProps?.mr ?? '0.00';
    return [
      '=============================================================',
      'ChemDraw-RS Structure & Physicochemical Properties Report',
      '=============================================================',
      `Chemical Formula:               ${effectiveSummary.rawFormula}`,
      `Molecular Weight:               ${effectiveSummary.mw} g/mol`,
      `Exact Mass:                     ${effectiveSummary.exactMass}`,
      `m/z ([M+H]+ / [M-H]-):          ${effectiveSummary.mzPos} / ${effectiveSummary.mzNeg}`,
      `Elemental Analysis:             ${effectiveSummary.eaStr || 'N/A'}`,
      effectiveSummary.smiles ? `SMILES:                         ${effectiveSummary.smiles}` : '',
      '',
      '--- Partition & Polarity ---',
      `LogP / cLogP:                   ${logP} / ${clogP}`,
      `Polar Surface Area (TPSA):      ${tpsa} A^2`,
      `Molar Refractivity (MR):        ${mr} cm^3/mol`,
      `H-Bond Donors / Acceptors:      ${effectiveSummary.hbd} / ${effectiveSummary.hba}`,
      physProps ? `Henry's Law (-log KH):          ${physProps.henrysLaw}` : '',
      physProps
        ? [
            '',
            '--- Thermodynamics & Phase Transition (Joback) ---',
            `Boiling Point:                  ${physProps.bpC} C (${physProps.bpK} K)`,
            `Melting Point:                  ${physProps.mpC} C (${physProps.mpK} K)`,
            `Critical Temperature (Tc):      ${physProps.critTempK} K`,
            `Critical Pressure (Pc):         ${physProps.critPressBar} bar`,
            `Heat of Formation (dHf0):       ${physProps.heatFormationKj} kJ/mol`,
            `Gibbs Free Energy (dG0):        ${physProps.gibbsEnergyKj} kJ/mol`,
          ].join('\n')
        : '',
      '=============================================================',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyAnalysis = async () => {
    const text = buildSelectedAnalysisLines();
    if (!text) return;
    await navigator.clipboard.writeText(text);
    markCopied('analysis');
    notificationService.success(
      t('analysis.copied', 'Analysis data copied to clipboard'),
      { source: 'Analysis' }
    );
  };

  const handleStampAnalysisToCanvas = async () => {
    const text = buildSelectedAnalysisLines();
    if (!text) return;
    const pos = await resolveSmartBelowPosition();
    documentStore.addTextAnnotation({
      text,
      pos,
      fontSize: store.currentFont.size || 10,
      fontFamily: store.currentFont.family || 'Arial',
      alignment: 'left',
    });
    notificationService.success(
      t('analysis.pasted', 'Analysis text pasted directly onto canvas'),
      { source: 'Analysis' }
    );
  };

  const handleCopyPropsReport = async () => {
    await navigator.clipboard.writeText(buildPropertiesReportText());
    markCopied('props');
    notificationService.success(
      t('props.copied', 'Chemical properties report copied to clipboard'),
      { source: 'Analysis' }
    );
  };

  const handleStampPropsToCanvas = async () => {
    const logP = physProps?.logP ?? (propsReport ? propsReport.log_p.toFixed(2) : '0.00');
    const tpsa = physProps?.tpsa ?? (propsReport ? propsReport.tpsa.toFixed(1) : '0.0');
    const lines = [`LogP: ${logP} | TPSA: ${tpsa} Å² | HBD/HBA: ${effectiveSummary.hbd}/${effectiveSummary.hba}`];
    if (physProps) {
      lines.push(`BP: ${physProps.bpC} °C | MP: ${physProps.mpC} °C | MR: ${physProps.mr} cm³/mol`);
    }
    const pos = await resolveSmartBelowPosition();
    documentStore.addTextAnnotation({
      text: lines.join('\n'),
      pos: [pos[0], pos[1] + 12],
      fontSize: store.currentFont.size || 10,
      fontFamily: store.currentFont.family || 'Arial',
      alignment: 'left',
    });
    notificationService.success(
      t('props.pasted', 'Pasted chemical properties summary to canvas'),
      { source: 'Analysis' }
    );
  };

  const handleExportTxtReport = () => {
    const reportText = buildPropertiesReportText();
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ChemProp Report.txt';
    a.click();
    URL.revokeObjectURL(url);
    notificationService.success(
      t('props.exported', 'ChemProp Report.txt exported successfully'),
      { source: 'Analysis' }
    );
  };

  return (
    <div ref={sectionRef} data-testid="inspector-analysis-props" className="space-y-2.5 text-xs">
      {/* CARD 1: ELEMENTAL & MASS ANALYSIS WITH SELECTIVE COPY / STAMP */}
      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-800 flex items-center gap-1">
            <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t('inspector.elemental_mass_title', 'Elemental & Mass Analysis')}</span>
          </span>
          <span className="text-[10px] font-mono flex items-center gap-1">
            {effectiveSummary.valenceWarnings.length === 0 ? (
              <span className="text-emerald-600 flex items-center gap-0.5 font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                {t('inspector.valence_ok', 'Valence OK')}
              </span>
            ) : (
              <span className="text-amber-600 flex items-center gap-0.5 font-semibold">
                <AlertTriangle className="w-3 h-3" />
                {effectiveSummary.valenceWarnings.length}
              </span>
            )}
          </span>
        </div>

        <div className="bg-white rounded-md p-2 border border-slate-200 font-mono text-[10px] space-y-1.5">
          <label className="flex items-center justify-between cursor-pointer hover:bg-slate-50 px-1 py-0.5 rounded">
            <span className="text-slate-600 flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={includeFormula}
                onChange={(e) => setIncludeFormula(e.target.checked)}
                className="rounded text-emerald-600"
              />
              <span>{t('analysis.formula', 'Formula:')}</span>
            </span>
            <span className="font-bold text-emerald-800">{effectiveSummary.formula}</span>
          </label>

          <label className="flex items-center justify-between cursor-pointer hover:bg-slate-50 px-1 py-0.5 rounded">
            <span className="text-slate-600 flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={includeMW}
                onChange={(e) => setIncludeMW(e.target.checked)}
                className="rounded text-emerald-600"
              />
              <span>{t('analysis.mol_weight', 'Mol Weight:')}</span>
            </span>
            <span className="font-bold text-slate-900">{effectiveSummary.mw} g/mol</span>
          </label>

          <label className="flex items-center justify-between cursor-pointer hover:bg-slate-50 px-1 py-0.5 rounded">
            <span className="text-slate-600 flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={includeExactMass}
                onChange={(e) => setIncludeExactMass(e.target.checked)}
                className="rounded text-emerald-600"
              />
              <span>{t('analysis.exact_mass', 'Exact Mass:')}</span>
            </span>
            <span className="font-bold text-slate-900">{effectiveSummary.exactMass}</span>
          </label>

          <label className="flex items-center justify-between cursor-pointer hover:bg-slate-50 px-1 py-0.5 rounded">
            <span className="text-slate-600 flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={includeMz}
                onChange={(e) => setIncludeMz(e.target.checked)}
                className="rounded text-emerald-600"
              />
              <span>{t('inspector.mz_pair_label', 'm/z [M±H]:')}</span>
            </span>
            <span className="font-bold text-slate-900">
              {effectiveSummary.mzPos} / {effectiveSummary.mzNeg}
            </span>
          </label>

          <label className="flex items-start gap-1.5 cursor-pointer hover:bg-slate-50 px-1 py-0.5 rounded border-t border-slate-100 pt-1">
            <input
              type="checkbox"
              checked={includeEA}
              onChange={(e) => setIncludeEA(e.target.checked)}
              className="rounded text-emerald-600 mt-0.5"
            />
            <div className="flex-1 min-w-0">
              <div className="text-slate-500">{t('analysis.ea', 'Elemental Analysis:')}</div>
              <div className="font-semibold text-slate-800 break-words">
                {effectiveSummary.eaStr || t('analysis.none', 'None')}
              </div>
            </div>
          </label>
        </div>

        {effectiveSummary.smiles && (
          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border border-slate-200">
            <span className="font-mono text-[10px] text-slate-600 truncate flex-1">
              {effectiveSummary.smiles}
            </span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(effectiveSummary.smiles);
                markCopied('smiles');
              }}
              className="text-sky-600 hover:text-sky-800 shrink-0"
              title={t('inspector.copy_smiles', 'Copy SMILES')}
            >
              {copiedKey === 'smiles' ? (
                <Check className="w-3 h-3 text-emerald-600" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
            </button>
          </div>
        )}

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => void handleCopyAnalysis()}
            className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium text-[10px] flex items-center justify-center gap-1"
          >
            {copiedKey === 'analysis' ? (
              <Check className="w-3 h-3 text-emerald-600" />
            ) : (
              <Copy className="w-3 h-3 text-slate-500" />
            )}
            <span>
              {copiedKey === 'analysis'
                ? t('action.copied', 'Copied')
                : t('analysis.copy_btn', 'Copy Data')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => void handleStampAnalysisToCanvas()}
            className="py-1 px-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] flex items-center justify-center gap-1 shadow-2xs"
          >
            <FileDown className="w-3 h-3" />
            <span>{t('inspector.stamp_below_btn', 'Stamp to Canvas')}</span>
          </button>
        </div>
      </div>

      {/* CARD 2: PHYSICOCHEMICAL & JOBACK THERMODYNAMIC PROPERTIES */}
      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-800 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-sky-600" />
            <span>{t('inspector.physicochem_title', 'Physicochemical Properties')}</span>
          </span>
          <button
            type="button"
            onClick={() => setExpandThermo((v) => !v)}
            className="text-[10px] text-sky-700 hover:underline font-medium flex items-center gap-0.5"
          >
            {expandThermo ? (
              <ChevronDown className="w-3 h-3" />
            ) : (
              <ChevronRight className="w-3 h-3" />
            )}
            <span>{t('inspector.thermo_toggle', 'Thermodynamics')}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
          <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
            <span className="text-slate-400">cLogP</span>
            <span className="font-bold text-slate-800">
              {physProps?.clogP ?? (propsReport ? propsReport.log_p.toFixed(2) : '0.00')}
            </span>
          </div>
          <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
            <span className="text-slate-400">TPSA</span>
            <span className="font-bold text-slate-800">
              {physProps?.tpsa ?? (propsReport ? propsReport.tpsa.toFixed(1) : '0.0')} Å²
            </span>
          </div>
          <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
            <span className="text-slate-400">HBD / HBA</span>
            <span className="font-bold text-slate-800">
              {effectiveSummary.hbd} / {effectiveSummary.hba}
            </span>
          </div>
          <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
            <span className="text-slate-400">MR</span>
            <span className="font-bold text-slate-800">{physProps?.mr ?? '0.00'}</span>
          </div>
        </div>

        {expandThermo && (
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px] pt-0.5">
            <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
              <span className="text-slate-400">{t('inspector.bp_short', 'BP')}</span>
              <span className="font-bold text-slate-800">{physProps?.bpC ?? '0.0'} °C</span>
            </div>
            <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
              <span className="text-slate-400">{t('inspector.mp_short', 'MP')}</span>
              <span className="font-bold text-slate-800">{physProps?.mpC ?? '0.0'} °C</span>
            </div>
            <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
              <span className="text-slate-400">Tc / Pc</span>
              <span className="font-bold text-slate-800">
                {physProps?.critTempK ?? '0'}K / {physProps?.critPressBar ?? '0'}b
              </span>
            </div>
            <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
              <span className="text-slate-400">-log KH</span>
              <span className="font-bold text-slate-800">{physProps?.henrysLaw ?? '0.00'}</span>
            </div>
            <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
              <span className="text-slate-400">ΔHf°</span>
              <span className="font-bold text-slate-800">
                {physProps?.heatFormationKj ?? '0.0'} kJ
              </span>
            </div>
            <div className="bg-white p-1.5 rounded border border-slate-200/80 flex justify-between">
              <span className="text-slate-400">ΔG°</span>
              <span className="font-bold text-slate-800">
                {physProps?.gibbsEnergyKj ?? '0.0'} kJ
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-1">
          <button
            type="button"
            onClick={() => void handleCopyPropsReport()}
            className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium text-[10px] flex items-center justify-center gap-1"
          >
            {copiedKey === 'props' ? (
              <Check className="w-3 h-3 text-emerald-600" />
            ) : (
              <Copy className="w-3 h-3 text-slate-500" />
            )}
            <span>
              {copiedKey === 'props' ? t('action.copied', 'Copied') : t('action.copy', 'Copy')}
            </span>
          </button>
          <button
            type="button"
            onClick={() => void handleStampPropsToCanvas()}
            className="py-1 px-1.5 rounded bg-white hover:bg-sky-50 border border-slate-200 text-sky-700 font-semibold text-[10px] flex items-center justify-center gap-1"
          >
            <FileDown className="w-3 h-3" />
            <span>{t('inspector.stamp_short', 'Stamp')}</span>
          </button>
          <button
            type="button"
            onClick={handleExportTxtReport}
            className="py-1 px-1.5 rounded bg-sky-600 hover:bg-sky-700 text-white font-semibold text-[10px] flex items-center justify-center gap-1 shadow-2xs"
            title={t('props.export_txt', 'Export ChemProp Report.txt')}
          >
            <Download className="w-3 h-3" />
            <span>{t('inspector.export_txt_short', '.txt')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
