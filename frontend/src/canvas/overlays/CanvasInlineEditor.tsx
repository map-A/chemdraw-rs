import { t } from '../../i18n';
import React, { useEffect, useRef, useState } from 'react';
import { documentStore } from '../../store/documentStore';
import type { FontSettings, TextRun } from '../../types/chem';
import {
  applyStyleToTextRange,
  formatChemicalFormulaRuns,
  syncRunsWithTextChange,
} from '../../utils/richTextRuns';

export interface CanvasInlineEditorProps {
  visible: boolean;
  wx: number;
  wy: number;
  pan: [number, number];
  zoom: number;
  text: string;
  runs: TextRun[];
  baseFont: FontSettings;
  baseColor: string;
  maxWidth?: number | null;
  isAtomTarget?: boolean;
  onChangeTextAndRuns: (nextText: string, nextRuns: TextRun[]) => void;
  onCommit: () => void;
  onCancel: () => void;
  inputRef?: React.RefObject<HTMLTextAreaElement | null>;
}

export const CanvasInlineEditor: React.FC<CanvasInlineEditorProps> = ({
  visible,
  wx,
  wy,
  pan,
  zoom,
  text,
  runs,
  baseFont,
  baseColor,
  maxWidth = null,
  isAtomTarget = false,
  onChangeTextAndRuns,
  onCommit,
  onCancel,
  inputRef,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const localRef = useRef<HTMLTextAreaElement | null>(null);
  const textareaRef = inputRef || localRef;
  const mountTimeRef = useRef<number>(0);
  const isComposingRef = useRef(false);
  const [, setSelTick] = useState(0);

  // Latest props ref so store interceptor & outside-click listener always see fresh state
  const latestRef = useRef({
    text,
    runs,
    baseFont,
    baseColor,
    onChangeTextAndRuns,
    onCommit,
  });
  latestRef.current = {
    text,
    runs,
    baseFont,
    baseColor,
    onChangeTextAndRuns,
    onCommit,
  };

  useEffect(() => {
    if (!visible) return;
    mountTimeRef.current = Date.now();
    const timer = setTimeout(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(0, el.value.length);
      }
    }, 20);
    return () => clearTimeout(timer);
  }, [visible, textareaRef]);

  // Auto-resize textarea height whenever content/zoom/width updates
  useEffect(() => {
    const el = textareaRef.current;
    if (!visible || !el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(28, el.scrollHeight)}px`;
  }, [visible, text, zoom, maxWidth, baseFont.size, baseFont.lineSpacing, textareaRef]);

  // Intercept live toolbar font / color / formula clicks so the inline editor formats text in-place
  useEffect(() => {
    if (!visible) {
      documentStore.registerInlineStyleInterceptor(null);
      return;
    }

    const applyPatchToEditor = (patch: Partial<FontSettings>, colorPatch?: string): boolean => {
      const { text: curText, runs: curRuns, baseFont: curFont, baseColor: curCol, onChangeTextAndRuns: update } =
        latestRef.current;

      // Paragraph-level alignment & lineSpacing re-render via container; keep editor active
      if (
        patch.formula !== undefined &&
        patch.formula &&
        patch.family === undefined &&
        patch.size === undefined &&
        patch.bold === undefined &&
        patch.italic === undefined &&
        patch.underline === undefined &&
        patch.subscript === undefined &&
        patch.superscript === undefined &&
        colorPatch === undefined
      ) {
        const formatted = formatChemicalFormulaRuns(curText, curFont, curCol);
        update(curText, formatted);
        return true;
      }

      const hasRunPatch =
        patch.family !== undefined ||
        patch.size !== undefined ||
        patch.bold !== undefined ||
        patch.italic !== undefined ||
        patch.underline !== undefined ||
        patch.subscript !== undefined ||
        patch.superscript !== undefined ||
        colorPatch !== undefined;

      if (hasRunPatch) {
        const el = textareaRef.current;
        const start = el?.selectionStart ?? 0;
        const end = el?.selectionEnd ?? curText.length;
        const nextRuns = applyStyleToTextRange(
          curRuns,
          curText,
          start,
          end,
          patch,
          curFont,
          curCol,
          colorPatch
        );
        update(curText, nextRuns);
      }
      return true;
    };

    documentStore.registerInlineStyleInterceptor(applyPatchToEditor);
    return () => {
      documentStore.registerInlineStyleInterceptor(null);
    };
  }, [visible, textareaRef]);

  // Click outside editor & outside typography toolbar controls -> commit edit cleanly
  useEffect(() => {
    if (!visible) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (Date.now() - mountTimeRef.current < 160) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (containerRef.current?.contains(target)) return;
      if (target.closest('[data-typography-control="true"]')) return;
      if (target.closest('[data-floating-select-menu="true"]')) return;
      latestRef.current.onCommit();
    };
    document.addEventListener('mousedown', handlePointerDown, true);
    return () => document.removeEventListener('mousedown', handlePointerDown, true);
  }, [visible]);

  if (!visible) return null;

  const applyInlineButtonStyle = (patch: Partial<FontSettings>) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? 0;
    const end = el?.selectionEnd ?? text.length;
    const nextRuns = applyStyleToTextRange(
      runs,
      text,
      start,
      end,
      patch,
      baseFont,
      baseColor
    );
    documentStore.currentFont = { ...documentStore.currentFont, ...patch };
    onChangeTextAndRuns(text, nextRuns);
    if (el) {
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start, end);
      });
    }
  };

  const handleApplyFormula = () => {
    const formatted = formatChemicalFormulaRuns(text, baseFont, baseColor);
    documentStore.currentFont = { ...documentStore.currentFont, formula: true };
    onChangeTextAndRuns(text, formatted);
    textareaRef.current?.focus();
  };

  const screenX = wx * zoom + pan[0];
  const screenY = wy * zoom + pan[1];
  const align = baseFont.alignment === 'center' || baseFont.alignment === 'right' || baseFont.alignment === 'justify'
    ? baseFont.alignment
    : 'left';

  const translateX = isAtomTarget
    ? '-50%'
    : align === 'center'
    ? '-50%'
    : align === 'right'
    ? '-100%'
    : '0%';
  const translateY = isAtomTarget ? '-50%' : '-24px';

  const scaledFontPx = Math.max(12, Math.min(48, (baseFont.size || 12) * Math.max(0.85, zoom)));
  const fixedWrapPx =
    typeof maxWidth === 'number' && maxWidth > 12 ? Math.max(120, Math.round(maxWidth * zoom)) : undefined;

  const showRichPreview =
    !isAtomTarget &&
    runs.some(
      r =>
        r.is_subscript ||
        r.is_superscript ||
        r.is_underline ||
        (runs.length > 1 && (r.is_bold || r.is_italic || (r.color && r.color !== baseColor)))
    );

  return (
    <div
      ref={containerRef}
      data-typography-control="true"
      className="absolute z-[9999] pointer-events-auto flex flex-col gap-1"
      style={{
        left: `${screenX}px`,
        top: `${screenY}px`,
        transform: `translate(${translateX}, ${translateY})`,
        width: fixedWrapPx ? `${fixedWrapPx}px` : undefined,
      }}
      onMouseDown={e => e.stopPropagation()}
      onClick={e => e.stopPropagation()}
    >
      {!isAtomTarget && (
        <div
          data-typography-control="true"
          className="flex items-center gap-0.5 px-1.5 py-0.5 bg-slate-900/95 text-white rounded-md shadow-lg border border-slate-700 text-[10px] w-max select-none"
        >
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={() => applyInlineButtonStyle({ bold: !baseFont.bold })}
            className={`px-1.5 py-0.5 rounded font-bold transition-colors ${
              baseFont.bold ? 'bg-sky-500 text-white' : 'hover:bg-slate-700 text-slate-200'
            }`}
            title={t('plugin.style.bold', 'Bold (⌘B)')}
          >
            B
          </button>
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={() => applyInlineButtonStyle({ italic: !baseFont.italic })}
            className={`px-1.5 py-0.5 rounded italic font-serif transition-colors ${
              baseFont.italic ? 'bg-sky-500 text-white' : 'hover:bg-slate-700 text-slate-200'
            }`}
            title={t('plugin.style.italic', 'Italic (⌘I)')}
          >
            I
          </button>
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={() => applyInlineButtonStyle({ underline: !baseFont.underline })}
            className={`px-1.5 py-0.5 rounded underline transition-colors ${
              baseFont.underline ? 'bg-sky-500 text-white' : 'hover:bg-slate-700 text-slate-200'
            }`}
            title={t('plugin.style.underline', 'Underline (⌘U)')}
          >
            U
          </button>
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={() => applyInlineButtonStyle({ subscript: !baseFont.subscript, superscript: false })}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              baseFont.subscript ? 'bg-sky-500 text-white' : 'hover:bg-slate-700 text-slate-200'
            }`}
            title={t('plugin.style.subscript', 'Subscript')}
          >
            X₂
          </button>
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={() => applyInlineButtonStyle({ superscript: !baseFont.superscript, subscript: false })}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              baseFont.superscript ? 'bg-sky-500 text-white' : 'hover:bg-slate-700 text-slate-200'
            }`}
            title={t('plugin.style.superscript', 'Superscript')}
          >
            X²
          </button>
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={handleApplyFormula}
            className="px-1.5 py-0.5 rounded bg-indigo-600/80 hover:bg-indigo-500 text-white font-mono ml-0.5 transition-colors"
            title={t('plugin.style.formula_auto', 'Format Chemical Formula')}
          >
            fx
          </button>
          <span className="mx-1 h-3 w-px bg-slate-700" />
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={onCommit}
            className="px-1.5 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-medium"
            title="Commit (⌘↵)"
          >
            ✓
          </button>
          <button
            type="button"
            onMouseDown={e => e.preventDefault()}
            onClick={onCancel}
            className="px-1 py-0.5 rounded hover:bg-slate-700 text-slate-300"
            title="Cancel (Esc)"
          >
            ✕
          </button>
        </div>
      )}

      <textarea
        ref={textareaRef}
        rows={1}
        value={text}
        autoFocus
        onCompositionStart={() => {
          isComposingRef.current = true;
        }}
        onCompositionEnd={() => {
          isComposingRef.current = false;
        }}
        onSelect={() => setSelTick(n => n + 1)}
        onChange={e => {
          const nextText = e.target.value;
          let nextRuns = syncRunsWithTextChange(runs, text, nextText, baseFont, baseColor);
          if (!isAtomTarget && baseFont.formula && !isComposingRef.current) {
            nextRuns = formatChemicalFormulaRuns(nextText, baseFont, baseColor);
          }
          onChangeTextAndRuns(nextText, nextRuns);
        }}
        onKeyDown={e => {
          if (e.nativeEvent.isComposing || isComposingRef.current) return;
          if (e.key === 'Escape') {
            e.preventDefault();
            onCancel();
            return;
          }
          if (e.key === 'Enter') {
            if (isAtomTarget && !e.shiftKey) {
              e.preventDefault();
              onCommit();
              return;
            }
            if ((e.metaKey || e.ctrlKey) && !isAtomTarget) {
              e.preventDefault();
              onCommit();
              return;
            }
          }
          if (!isAtomTarget && (e.metaKey || e.ctrlKey)) {
            const lower = e.key.toLowerCase();
            if (lower === 'b' && !e.shiftKey) {
              e.preventDefault();
              applyInlineButtonStyle({ bold: !baseFont.bold });
            } else if (lower === 'i' && !e.shiftKey) {
              e.preventDefault();
              applyInlineButtonStyle({ italic: !baseFont.italic });
            } else if (lower === 'u' && !e.shiftKey) {
              e.preventDefault();
              applyInlineButtonStyle({ underline: !baseFont.underline });
            } else if (lower === 'f' && e.shiftKey) {
              e.preventDefault();
              handleApplyFormula();
            }
          }
        }}
        onBlur={e => {
          if (Date.now() - mountTimeRef.current < 160) {
            textareaRef.current?.focus();
            return;
          }
          const nextTarget = e.relatedTarget as HTMLElement | null;
          if (
            nextTarget &&
            (containerRef.current?.contains(nextTarget) ||
              nextTarget.closest('[data-typography-control="true"]') ||
              nextTarget.closest('[data-floating-select-menu="true"]'))
          ) {
            return;
          }
          if (isAtomTarget) {
            onCommit();
          }
        }}
        placeholder={
          isAtomTarget
            ? t('canvas.inline_atom_placeholder', 'Element / Group (e.g. COOH)')
            : t('canvas.inline_text_placeholder', 'Type text (⌘↵ to commit, ↵ for new line)')
        }
        style={{
          fontFamily: `${baseFont.family || 'Arial'}, sans-serif`,
          fontSize: `${scaledFontPx}px`,
          fontWeight: baseFont.bold ? 'bold' : 'normal',
          fontStyle: baseFont.italic ? 'italic' : 'normal',
          textAlign: align === 'justify' ? 'left' : align,
          lineHeight: baseFont.lineSpacing || 1.2,
          color: baseColor || '#0f172a',
          minWidth: fixedWrapPx ? `${fixedWrapPx}px` : isAtomTarget ? '96px' : '180px',
          width: fixedWrapPx ? `${fixedWrapPx}px` : undefined,
        }}
        className="px-2 py-1 bg-white/95 border-2 border-sky-500 rounded shadow-xl outline-none resize-none overflow-hidden select-text"
      />

      {showRichPreview && (
        <div
          className="px-2 py-1 bg-slate-50/95 border border-slate-200 rounded shadow-xs text-xs whitespace-pre-wrap break-words pointer-events-none"
          style={{
            fontFamily: `${baseFont.family || 'Arial'}, sans-serif`,
            fontSize: `${Math.max(11, Math.min(20, baseFont.size || 12))}px`,
            textAlign: align,
            lineHeight: baseFont.lineSpacing || 1.2,
          }}
        >
          {runs.map((r, idx) => (
            <span
              key={idx}
              style={{
                fontFamily: r.font_family || baseFont.family,
                fontWeight: r.is_bold ? 'bold' : 'normal',
                fontStyle: r.is_italic ? 'italic' : 'normal',
                textDecoration: r.is_underline ? 'underline' : undefined,
                color: r.color || baseColor,
                fontSize: r.is_subscript || r.is_superscript ? '0.75em' : undefined,
                verticalAlign: r.is_subscript ? 'sub' : r.is_superscript ? 'super' : undefined,
              }}
            >
              {r.text}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
