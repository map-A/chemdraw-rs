import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { documentStore, useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { Frame, Sparkles } from 'lucide-react';

type FrameKind =
  | 'brackets'
  | 'parentheses'
  | 'braces'
  | 'rect'
  | 'round_rect'
  | 'rect_shadow'
  | 'round_rect_shadow';

interface FrameStyleCard {
  id: FrameKind;
  labelKey: string;
  fallback: string;
  glyph: string;
}

const FRAME_STYLES: FrameStyleCard[] = [
  {
    id: 'rect',
    labelKey: 'plugin_frames.rect',
    fallback: 'Sharp Box',
    glyph: '▭',
  },
  {
    id: 'round_rect',
    labelKey: 'plugin_frames.round_rect',
    fallback: 'Rounded Box',
    glyph: '▢',
  },
  {
    id: 'rect_shadow',
    labelKey: 'plugin_frames.rect_shadow',
    fallback: 'Shadow Box',
    glyph: '❐',
  },
  {
    id: 'round_rect_shadow',
    labelKey: 'plugin_frames.round_rect_shadow',
    fallback: 'Shadow Round',
    glyph: '❏',
  },
  {
    id: 'brackets',
    labelKey: 'plugin_frames.brackets',
    fallback: 'Brackets [ ]',
    glyph: '[ ]',
  },
  {
    id: 'parentheses',
    labelKey: 'plugin_frames.parentheses',
    fallback: 'Parens ( )',
    glyph: '( )',
  },
  {
    id: 'braces',
    labelKey: 'plugin_frames.braces',
    fallback: 'Braces { }',
    glyph: '{ }',
  },
];

const CALLOUT_CAPTIONS = [
  { key: 'plugin_frames.callout_intermediate', fallback: 'Key Intermediate', frame: 'round_rect_shadow' as FrameKind },
  { key: 'plugin_frames.callout_ts', fallback: 'Transition State [‡]', frame: 'brackets' as FrameKind },
  { key: 'plugin_frames.callout_product', fallback: 'Target Product', frame: 'rect_shadow' as FrameKind },
];

export const PublicationFramesToolbar: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [captionText, setCaptionText] = useState('');

  const hasSelection =
    store.selectedAtomIds.size > 0 ||
    store.selectedBondIds.size > 0 ||
    store.selectedShapeIds.size > 0 ||
    store.selectedTextIds.size > 0;

  const computeCaptionBelowPos = (): [number, number] => {
    const atoms =
      store.selectedAtomIds.size > 0
        ? store.molecule.atoms.filter((a) => store.selectedAtomIds.has(a.id))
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
      return [Math.max(40, Math.round((minX + maxX) * 0.5 - 48)), Math.round(maxY + 34)];
    }
    return [180, 280];
  };

  const applyFrameStyle = async (kind: FrameKind, optionalCaption?: string) => {
    if (!hasSelection && store.molecule.atoms.length === 0) {
      notificationService.warning(
        t('plugin_frames.select_first_warn', 'Select or draw a structure on canvas first'),
        { source: 'Frames' }
      );
      return;
    }
    await documentStore.addFrame(kind);
    const label = (optionalCaption ?? captionText).trim();
    if (label) {
      documentStore.addTextAnnotation({
        text: label,
        pos: computeCaptionBelowPos(),
        fontSize: store.currentFont.size || 10,
        fontFamily: store.currentFont.family || 'Arial',
        bold: true,
        alignment: 'center',
      });
    }
  };

  return (
    <DockableToolbarFrame
      toolbarId="publication_frames"
      title={t('toolbar_title.publication_frames', 'Publication Frames')}
    >
      <div className="w-64 p-2.5 space-y-2.5 text-xs text-slate-700 select-none">
        <div className="flex items-center justify-between px-2 py-1 rounded bg-rose-50 border border-rose-200 text-[10px]">
          <span className="font-bold text-rose-900 flex items-center gap-1">
            <Frame className="w-3 h-3 text-rose-600" />
            <span>{t('plugin_frames.header_title', '7 ChemDraw Frame Styles')}</span>
          </span>
          <span className="font-mono text-rose-700">
            {hasSelection
              ? t('plugin_frames.selection_ready', 'Selection')
              : t('plugin_frames.whole_canvas', 'Canvas')}
          </span>
        </div>

        {/* 7 Standard Frame Style Grid */}
        <div className="grid grid-cols-2 gap-1.5">
          {FRAME_STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => void applyFrameStyle(item.id)}
              className="py-1.5 px-2 rounded-md bg-white hover:bg-rose-50 hover:border-rose-300 border border-slate-200 flex items-center gap-1.5 text-left transition-colors cursor-pointer"
            >
              <span className="w-6 text-center font-mono font-bold text-rose-700 text-[11px] shrink-0">
                {item.glyph}
              </span>
              <span className="text-[10px] font-medium text-slate-800 truncate">
                {t(item.labelKey, item.fallback)}
              </span>
            </button>
          ))}
        </div>

        {/* Optional Caption Input */}
        <div className="space-y-1 pt-1 border-t border-slate-100">
          <label className="text-[10px] font-bold text-slate-500 uppercase block">
            {t('plugin_frames.caption_label', 'Optional Callout Caption')}
          </label>
          <input
            type="text"
            value={captionText}
            onChange={(e) => setCaptionText(e.target.value)}
            placeholder={t('plugin_frames.caption_placeholder', 'e.g. Key Intermediate 4b')}
            className="w-full py-1 px-2 bg-white border border-slate-200 rounded text-[11px]"
          />
        </div>

        {/* 1-Click Scheme Callout Presets */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>{t('plugin_frames.presets_title', '1-Click Scheme Callouts')}</span>
          </div>
          <div className="grid grid-cols-1 gap-1">
            {CALLOUT_CAPTIONS.map((preset) => {
              const label = t(preset.key, preset.fallback);
              return (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => void applyFrameStyle(preset.frame, label)}
                  className="py-1 px-2 rounded bg-slate-50 hover:bg-rose-50 border border-slate-200 text-[10px] font-medium text-slate-700 flex items-center justify-between cursor-pointer"
                >
                  <span>{label}</span>
                  <span className="text-[9px] font-mono text-rose-600">+Frame</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
