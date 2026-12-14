import React, { useEffect, useState } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowDownToLine,
  ArrowUpToLine,
  Bold as BoldIcon,
  Brackets,
  FlipHorizontal2,
  FlipVertical2,
  Group,
  Italic as ItalicIcon,
  Layers,
  Minus,
  MoveRight,
  Plus,
  Scale,
  Sparkles,
  Square,
  Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon,
  Type,
  Underline as UnderlineIcon,
  Ungroup,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { CHEMDRAW_STANDARD_FONTS, getFontPresetLabel } from '@/types/fontPresets';
import {
  autoFormatFormula,
  autonumberReaction,
  cleanUpReaction,
  clearReactionMap,
  clearReactionNumbers,
  mapReactionAtoms,
} from '@/plugin/structureActions';
import { docCalculateStoichiometry, type StoichiometryReportDto } from '@/api';
import type {
  DrawingBracket,
  DrawingShape,
  ReactionArrow,
  TextAnnotation,
} from '@/types/chem';

/* ============================================================================
 * 1. TEXT FORMAT CONTEXTUAL PANE
 * ========================================================================== */
export const TextContextSection: React.FC<{ selectedTexts: TextAnnotation[] }> = ({
  selectedTexts,
}) => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const focused = selectedTexts[0];
  const font = store.currentFont;
  const [draftText, setDraftText] = useState(focused?.text || '');

  useEffect(() => {
    setDraftText(focused?.text || '');
  }, [focused?.id, focused?.text]);

  if (!focused) return null;

  const commitTextContent = async () => {
    const trimmed = draftText.trim();
    if (!trimmed || draftText === focused.text) return;
    await store.upsertTextBox({
      id: focused.id,
      pos: focused.pos,
      text: draftText,
      fontFamily: font.family,
      fontSize: font.size,
      bold: font.bold,
      italic: font.italic,
      underline: Boolean(font.underline),
      subscript: font.subscript,
      superscript: font.superscript,
      formulaMode: Boolean(font.formula),
      alignment:
        font.alignment === 'center' || font.alignment === 'right' || font.alignment === 'justify'
          ? font.alignment
          : 'left',
      maxWidth: focused.max_width ?? null,
      rotationDeg: focused.rotation_angle ?? null,
      color: store.currentColor,
    });
  };

  return (
    <div data-typography-control="true" className="space-y-3 text-xs">
      <div className="p-2.5 rounded-lg bg-sky-50/60 border border-sky-200 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-sky-900 flex items-center gap-1">
            <Type className="w-3.5 h-3.5 text-sky-600" />
            {t('plugin_inspector.text_content', 'Text Content')}
          </span>
          <span className="text-[10px] font-mono text-sky-700">
            #{focused.id} {selectedTexts.length > 1 ? `(+${selectedTexts.length - 1})` : ''}
          </span>
        </div>
        <textarea
          rows={3}
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          onBlur={() => void commitTextContent()}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault();
              void commitTextContent();
            }
          }}
          className="w-full p-2 bg-white border border-sky-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-sky-400 resize-y"
        />
      </div>

      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2.5">
        <div className="flex items-center gap-1.5">
          <select
            value={font.family}
            onChange={(e) => store.setCurrentFont({ family: e.target.value })}
            className="flex-1 py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px]"
          >
            {CHEMDRAW_STANDARD_FONTS.map((f) => (
              <option key={f.family} value={f.family}>
                {getFontPresetLabel(f)}
              </option>
            ))}
          </select>
          <input
            type="color"
            value={store.currentColor}
            onChange={(e) => store.setCurrentColor(e.target.value)}
            className="w-7 h-7 rounded border border-slate-200 p-0.5 bg-white cursor-pointer"
            title="Text Color"
          />
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => store.adjustFontSize(-1)}
            className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100"
          >
            <Minus className="w-3 h-3" />
          </button>
          <input
            type="number"
            min={6}
            max={96}
            value={font.size}
            onChange={(e) => store.setCurrentFont({ size: parseInt(e.target.value, 10) || 12 })}
            className="w-14 py-0.5 px-1 bg-white border border-slate-200 rounded text-center font-mono text-[11px]"
          />
          <button
            type="button"
            onClick={() => store.adjustFontSize(1)}
            className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100"
          >
            <Plus className="w-3 h-3" />
          </button>
          <div className="flex gap-0.5 ml-auto">
            {[9, 10, 12, 14, 18].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => store.setCurrentFont({ size: sz })}
                className={`px-1.5 py-0.5 rounded border text-[10px] font-mono ${
                  font.size === sz
                    ? 'bg-sky-600 text-white border-sky-600 font-bold'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1">
          <button
            type="button"
            onClick={() => store.setCurrentFont({ bold: !font.bold })}
            className={`py-1 rounded border flex items-center justify-center ${
              font.bold ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-200'
            }`}
          >
            <BoldIcon className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => store.setCurrentFont({ italic: !font.italic })}
            className={`py-1 rounded border flex items-center justify-center ${
              font.italic ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-200'
            }`}
          >
            <ItalicIcon className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => store.setCurrentFont({ underline: !font.underline })}
            className={`py-1 rounded border flex items-center justify-center ${
              font.underline ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-200'
            }`}
          >
            <UnderlineIcon className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => store.setCurrentFont({ subscript: !font.subscript, superscript: false })}
            className={`py-1 rounded border flex items-center justify-center ${
              font.subscript ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-200'
            }`}
          >
            <SubscriptIcon className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => store.setCurrentFont({ superscript: !font.superscript, subscript: false })}
            className={`py-1 rounded border flex items-center justify-center ${
              font.superscript ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-200'
            }`}
          >
            <SuperscriptIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-1">
          {(
            [
              { id: 'left', Icon: AlignLeft },
              { id: 'center', Icon: AlignCenter },
              { id: 'right', Icon: AlignRight },
              { id: 'justify', Icon: AlignJustify },
            ] as const
          ).map(({ id, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => store.setTextAlignment(id)}
              className={`py-1 rounded border flex items-center justify-center ${
                (font.alignment || 'left') === id
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5 text-[10px]">
          <div>
            <label className="text-slate-500 block mb-0.5">Spacing</label>
            <select
              value={font.lineSpacing || 1.2}
              onChange={(e) => store.setLineSpacing(parseFloat(e.target.value))}
              className="w-full py-1 px-1 bg-white border border-slate-200 rounded"
            >
              <option value="1">1.0x</option>
              <option value="1.2">1.2x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2.0x</option>
            </select>
          </div>
          <div>
            <label className="text-slate-500 block mb-0.5">Wrap (pt)</label>
            <input
              type="number"
              min={0}
              max={1200}
              placeholder="Auto"
              value={focused.max_width != null ? Math.round(focused.max_width) : ''}
              onChange={(e) => {
                const raw = e.target.value.trim();
                const nextW = raw === '' ? 0 : Math.max(0, Number(raw) || 0);
                void store.updateTextBoxProperties(
                  selectedTexts.map((x) => x.id),
                  { maxWidth: nextW }
                );
              }}
              className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono"
            />
          </div>
          <div>
            <label className="text-slate-500 block mb-0.5">Rotate (°)</label>
            <input
              type="number"
              step={15}
              value={Math.round(focused.rotation_angle || 0)}
              onChange={(e) =>
                void store.updateTextBoxProperties(
                  selectedTexts.map((x) => x.id),
                  { rotationDeg: Number(e.target.value) || 0 }
                )
              }
              className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => autoFormatFormula()}
          className="w-full py-1.5 px-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('plugin_inspector.auto_formula', 'Smart Chemical Formula Format (fx)')}</span>
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. REACTION ARROW & STOICHIOMETRY CONTEXTUAL PANE
 * ========================================================================== */
export const ReactionArrowContextSection: React.FC<{ selectedArrows: ReactionArrow[] }> = ({
  selectedArrows,
}) => {
  const store = useDocumentStore();
  const [tab, setTab] = useState<'style' | 'stoich'>('style');
  const [scaleMg, setScaleMg] = useState(100);
  const [isolatedMg, setIsolatedMg] = useState(85);
  const [report, setReport] = useState<StoichiometryReportDto | null>(null);
  const focused = selectedArrows[0];
  const docId = store.activeDoc?.id || '';

  useEffect(() => {
    if (!docId || tab !== 'stoich') return;
    let alive = true;
    void docCalculateStoichiometry(docId, scaleMg, isolatedMg).then((res) => {
      if (alive) setReport(res);
    });
    return () => {
      alive = false;
    };
  }, [docId, store.molecule, tab, scaleMg, isolatedMg]);

  if (!focused) return null;

  const patchArrows = (patch: Parameters<typeof store.updateArrow>[1]) => {
    for (const arr of selectedArrows) {
      store.updateArrow(arr.id, patch);
    }
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px] font-semibold">
        <button
          type="button"
          onClick={() => setTab('style')}
          className={`py-1 rounded-md ${
            tab === 'style' ? 'bg-white text-amber-700 shadow-2xs font-bold' : 'text-slate-600'
          }`}
        >
          Arrow &amp; Reaction
        </button>
        <button
          type="button"
          onClick={() => setTab('stoich')}
          className={`py-1 rounded-md ${
            tab === 'stoich' ? 'bg-white text-amber-700 shadow-2xs font-bold' : 'text-slate-600'
          }`}
        >
          Stoichiometry
        </button>
      </div>

      {tab === 'style' ? (
        <div className="space-y-3">
          <div className="p-2.5 rounded-lg bg-amber-50/50 border border-amber-200 space-y-2">
            <div className="font-bold text-amber-900 flex items-center gap-1">
              <MoveRight className="w-3.5 h-3.5 text-amber-600" />
              <span>Arrow Head &amp; Shaft</span>
            </div>
            <div className="grid grid-cols-2 gap-1 text-[10px]">
              {[
                { id: 'full', label: 'Standard (→)' },
                { id: 'equilibrium', label: 'Equilibrium (⇌)' },
                { id: 'resonance', label: 'Resonance (↔)' },
                { id: 'retrosynthetic', label: 'Retrosynthetic (⇒)' },
                { id: 'hollow', label: 'Hollow' },
                { id: 'no_head', label: 'No Head (—)' },
                { id: 'half_left', label: 'Half Left (⇀)' },
                { id: 'half_right', label: 'Half Right (⇁)' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => patchArrows({ arrow_type: item.id })}
                  className="py-1 px-1.5 rounded border bg-white hover:bg-amber-50 border-slate-200 text-left truncate font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-1.5 items-end pt-1">
              <div>
                <label className="text-[10px] text-slate-500 block mb-0.5">Color</label>
                <input
                  type="color"
                  value={focused.color || store.currentColor}
                  onChange={(e) => patchArrows({ color: e.target.value })}
                  className="w-full h-7 rounded border border-slate-200 p-0.5 bg-white cursor-pointer"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 block mb-0.5">Width (pt)</label>
                <input
                  type="number"
                  step={0.2}
                  min={0.5}
                  max={6}
                  defaultValue={1.2}
                  onChange={(e) => patchArrows({ line_width: parseFloat(e.target.value) || 1.2 })}
                  className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
                />
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => patchArrows({ dashed: false })}
                  className="flex-1 py-1 rounded border bg-white border-slate-200 text-[10px]"
                >
                  Solid
                </button>
                <button
                  type="button"
                  onClick={() => patchArrows({ dashed: true })}
                  className="flex-1 py-1 rounded border bg-white border-slate-200 text-[10px]"
                >
                  Dash
                </button>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Reaction Automation</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => autonumberReaction()}
                className="py-1.5 px-2 rounded bg-amber-600 hover:bg-amber-700 text-white font-semibold text-[10px]"
              >
                Auto-Number (1, 2…)
              </button>
              <button
                type="button"
                onClick={() => clearReactionNumbers()}
                className="py-1.5 px-2 rounded bg-white border border-slate-200 text-slate-700 text-[10px]"
              >
                Clear Numbers
              </button>
              <button
                type="button"
                onClick={() => mapReactionAtoms()}
                className="py-1 px-2 rounded bg-white border border-slate-200 text-slate-700 text-[10px]"
              >
                Map Reaction Atoms
              </button>
              <button
                type="button"
                onClick={() => clearReactionMap()}
                className="py-1 px-2 rounded bg-white border border-slate-200 text-slate-700 text-[10px]"
              >
                Clear Atom Map
              </button>
              <button
                type="button"
                onClick={() => void cleanUpReaction()}
                className="col-span-2 py-1 px-2 rounded bg-white border border-slate-200 text-slate-700 font-medium text-[10px]"
              >
                Align &amp; Clean Up Reaction Scheme
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 font-mono text-[10px] text-amber-950">
            {report?.reaction_equation_str || 'Draw reactants & products around arrow'}
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>
              <label className="text-slate-500 block mb-0.5">Limiting Scale (mg)</label>
              <input
                type="number"
                value={scaleMg}
                onChange={(e) => setScaleMg(Math.max(1, Number(e.target.value) || 100))}
                className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono"
              />
            </div>
            <div>
              <label className="text-slate-500 block mb-0.5">Isolated Yield (mg)</label>
              <input
                type="number"
                value={isolatedMg}
                onChange={(e) => setIsolatedMg(Math.max(0, Number(e.target.value) || 0))}
                className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono"
              />
            </div>
          </div>
          {report && (
            <>
              <div className="grid grid-cols-3 gap-1 text-[10px] font-mono">
                <div className="p-1.5 bg-slate-50 rounded border border-slate-200">
                  <div className="text-slate-400">Theor.</div>
                  <div className="font-bold">{report.theoretical_yield_mg.toFixed(1)} mg</div>
                </div>
                <div className="p-1.5 bg-slate-50 rounded border border-slate-200">
                  <div className="text-slate-400">Yield</div>
                  <div className="font-bold text-emerald-700">
                    {report.isolated_yield_percent.toFixed(1)}%
                  </div>
                </div>
                <div className="p-1.5 bg-slate-50 rounded border border-slate-200">
                  <div className="text-slate-400">Atom Econ</div>
                  <div className="font-bold text-sky-700">
                    {report.atom_economy_percent.toFixed(1)}%
                  </div>
                </div>
              </div>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {report.components.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => store.setSelection(c.atom_ids, [], [], [], [], [])}
                    className="p-2 rounded bg-white border border-slate-200 hover:border-amber-400 cursor-pointer flex items-center justify-between text-[10px]"
                  >
                    <div>
                      <span className="uppercase font-bold text-[9px] px-1 py-0.2 rounded bg-slate-100 mr-1">
                        {c.role}
                      </span>
                      <span className="font-mono font-bold">{c.formula}</span>
                    </div>
                    <span className="font-mono text-slate-600">
                      {c.mass_mg.toFixed(1)} mg ({c.mmol.toFixed(2)} mmol)
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. BRACKET & POLYMER SRU CONTEXTUAL PANE
 * ========================================================================== */
export const BracketContextSection: React.FC<{ selectedBrackets: DrawingBracket[] }> = ({
  selectedBrackets,
}) => {
  const store = useDocumentStore();
  const focused = selectedBrackets[0];
  if (!focused) return null;

  const patchAll = (patch: Partial<DrawingBracket>) => {
    for (const brk of selectedBrackets) {
      store.updateBracket(brk.id, patch);
    }
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="p-2.5 rounded-lg bg-purple-50/50 border border-purple-200 space-y-2.5">
        <div className="font-bold text-purple-900 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Brackets className="w-3.5 h-3.5 text-purple-600" />
            <span>Bracket &amp; Polymer SRU</span>
          </span>
          <span className="text-[10px] font-mono text-purple-700">#{focused.id}</span>
        </div>

        <div className="grid grid-cols-3 gap-1">
          {(
            [
              { id: 'square', label: 'Square [ ]' },
              { id: 'curve', label: 'Round ( )' },
              { id: 'curly', label: 'Curly { }' },
            ] as const
          ).map((bt) => (
            <button
              key={bt.id}
              type="button"
              onClick={() => patchAll({ bracket_type: bt.id })}
              className={`py-1 rounded border text-[10px] font-semibold ${
                focused.bracket_type === bt.id
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {bt.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Subscript / Count</label>
            <input
              type="text"
              placeholder="n"
              value={focused.subscript || ''}
              onChange={(e) => patchAll({ subscript: e.target.value || undefined })}
              className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Color</label>
            <input
              type="color"
              value={focused.color || store.currentColor}
              onChange={(e) => patchAll({ color: e.target.value })}
              className="w-full h-7 rounded border border-slate-200 p-0.5 bg-white cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Polymer Usage</label>
            <select
              value={focused.usage || 'SRU'}
              onChange={(e) => patchAll({ usage: e.target.value })}
              className="w-full py-1 px-1 bg-white border border-slate-200 rounded text-[11px]"
            >
              <option value="SRU">SRU (Repeat Unit)</option>
              <option value="Copolymer">Copolymer</option>
              <option value="Mixture">Mixture</option>
              <option value="Component">Component</option>
              <option value="Mer">Mer</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Connectivity</label>
            <select
              value={focused.repeat_pattern || 'HeadToTail'}
              onChange={(e) =>
                patchAll({ repeat_pattern: e.target.value as DrawingBracket['repeat_pattern'] })
              }
              className="w-full py-1 px-1 bg-white border border-slate-200 rounded text-[11px]"
            >
              <option value="HeadToTail">Head-to-Tail</option>
              <option value="HeadToHead">Head-to-Head</option>
              <option value="Either">Either / Random</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. GRAPHIC & SHAPE FORMAT CONTEXTUAL PANE
 * ========================================================================== */
export const GraphicShapeContextSection: React.FC<{ selectedShapes: DrawingShape[] }> = ({
  selectedShapes,
}) => {
  const store = useDocumentStore();
  const focused = selectedShapes[0];
  if (!focused) return null;

  const patchShapes = (patch: Parameters<typeof store.updateShape>[1]) => {
    for (const s of selectedShapes) {
      store.updateShape(s.id, patch);
    }
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="p-2.5 rounded-lg bg-indigo-50/50 border border-indigo-200 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-bold text-indigo-900 flex items-center gap-1">
            <Square className="w-3.5 h-3.5 text-indigo-600" />
            <span className="capitalize">{focused.shape_type} Format</span>
          </span>
          <span className="text-[10px] font-mono text-indigo-700">#{focused.id}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Stroke Color</label>
            <input
              type="color"
              value={focused.stroke_color || store.currentColor}
              onChange={(e) => patchShapes({ stroke_color: e.target.value })}
              className="w-full h-7 rounded border border-slate-200 p-0.5 bg-white cursor-pointer"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Fill Color</label>
            <div className="flex gap-1">
              <input
                type="color"
                value={
                  focused.fill_color && focused.fill_color.startsWith('#')
                    ? focused.fill_color.slice(0, 7)
                    : '#e0f2fe'
                }
                onChange={(e) => patchShapes({ fill_color: e.target.value })}
                className="flex-1 h-7 rounded border border-slate-200 p-0.5 bg-white cursor-pointer"
              />
              <button
                type="button"
                onClick={() => patchShapes({ fill_color: 'none' })}
                className="px-1.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[10px]"
                title="No Fill"
              >
                None
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Line Width (pt)</label>
            <input
              type="number"
              min={0.5}
              max={12}
              step={0.5}
              value={focused.line_width || 1.5}
              onChange={(e) => patchShapes({ line_width: parseFloat(e.target.value) || 1.5 })}
              className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-500 block mb-0.5">Stroke Style</label>
            <select
              value={focused.line_style || 'solid'}
              onChange={(e) =>
                patchShapes({ line_style: e.target.value as DrawingShape['line_style'] })
              }
              className="w-full py-1 px-1 bg-white border border-slate-200 rounded text-[11px]"
            >
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => store.bringToFront()}
            className="py-1 px-2 rounded bg-white border border-slate-200 flex items-center justify-center gap-1 text-[10px]"
          >
            <ArrowUpToLine className="w-3 h-3" /> Bring Front
          </button>
          <button
            type="button"
            onClick={() => store.sendToBack()}
            className="py-1 px-2 rounded bg-white border border-slate-200 flex items-center justify-center gap-1 text-[10px]"
          >
            <ArrowDownToLine className="w-3 h-3" /> Send Back
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. MULTI-ENTITY ARRANGE, ALIGN, DISTRIBUTE & GROUP PANE
 * ========================================================================== */
export const ArrangeMultiSelectSection: React.FC = () => {
  const store = useDocumentStore();

  return (
    <div className="p-2.5 rounded-lg bg-rose-50/50 border border-rose-200 space-y-2.5 text-xs">
      <div className="font-bold text-rose-900 flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-rose-600" />
          <span>Arrange, Align &amp; Group</span>
        </span>
        <input
          type="color"
          value={store.currentColor}
          onChange={(e) => store.setCurrentColor(e.target.value)}
          className="w-6 h-6 rounded border border-rose-200 p-0.5 bg-white cursor-pointer"
          title="Batch Color Selection"
        />
      </div>

      <div className="grid grid-cols-3 gap-1 text-[10px]">
        <button
          type="button"
          onClick={() => void store.alignSelected('left')}
          className="py-1 px-1.5 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Align Left
        </button>
        <button
          type="button"
          onClick={() => void store.alignSelected('center_x')}
          className="py-1 px-1.5 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Center X
        </button>
        <button
          type="button"
          onClick={() => void store.alignSelected('right')}
          className="py-1 px-1.5 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Align Right
        </button>
        <button
          type="button"
          onClick={() => void store.alignSelected('top')}
          className="py-1 px-1.5 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Align Top
        </button>
        <button
          type="button"
          onClick={() => void store.alignSelected('center_y')}
          className="py-1 px-1.5 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Middle Y
        </button>
        <button
          type="button"
          onClick={() => void store.alignSelected('bottom')}
          className="py-1 px-1.5 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Align Bottom
        </button>
      </div>

      <div className="grid grid-cols-2 gap-1 text-[10px]">
        <button
          type="button"
          onClick={() => void store.distributeSelected('horizontal')}
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Distribute Horiz
        </button>
        <button
          type="button"
          onClick={() => void store.distributeSelected('vertical')}
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 font-medium"
        >
          Distribute Vert
        </button>
        <button
          type="button"
          onClick={() => void store.groupSelected()}
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 flex items-center justify-center gap-1 font-semibold"
        >
          <Group className="w-3 h-3" /> Group (⌘G)
        </button>
        <button
          type="button"
          onClick={() => void store.ungroupSelected()}
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 flex items-center justify-center gap-1"
        >
          <Ungroup className="w-3 h-3" /> Ungroup
        </button>
        <button
          type="button"
          onClick={() => void store.flipSelected(true)}
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 flex items-center justify-center gap-1"
        >
          <FlipHorizontal2 className="w-3 h-3" /> Flip H
        </button>
        <button
          type="button"
          onClick={() => void store.flipSelected(false)}
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 flex items-center justify-center gap-1"
        >
          <FlipVertical2 className="w-3 h-3" /> Flip V
        </button>
        <button
          type="button"
          onClick={() => void store.addFrame('round_rect')}
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200"
        >
          Add Box Frame
        </button>
        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(new CustomEvent('chemdraw-open-scale-dialog'))
          }
          className="py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 flex items-center justify-center gap-1"
        >
          <Scale className="w-3 h-3" /> Scale / Rotate
        </button>
      </div>
    </div>
  );
};
