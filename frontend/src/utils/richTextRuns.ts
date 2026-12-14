import type { TextRunDto } from '../api/modules/documentSession';
import type { FontSettings, TextAnnotation, TextRun } from '../types/chem';

export interface RunStyleSnapshot {
  fontFamily: string;
  fontSize: number;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  subscript: boolean;
  superscript: boolean;
  color: string;
}

export function runFromDto(dto: TextRunDto): TextRun {
  return {
    text: dto.text ?? '',
    font_family: dto.fontFamily ?? undefined,
    font_size: dto.fontSize ?? undefined,
    is_bold: dto.bold ?? undefined,
    is_italic: dto.italic ?? undefined,
    is_underline: dto.underline ?? undefined,
    is_subscript: dto.subscript ?? undefined,
    is_superscript: dto.superscript ?? undefined,
    color: dto.color ?? undefined,
  };
}

export function toTextRunDto(run: TextRun): TextRunDto {
  return {
    text: run.text,
    fontFamily: run.font_family ?? null,
    fontSize: run.font_size ?? null,
    bold: run.is_bold ?? null,
    italic: run.is_italic ?? null,
    underline: run.is_underline ?? null,
    subscript: run.is_subscript ?? null,
    superscript: run.is_superscript ?? null,
    color: run.color ?? null,
  };
}

function getRunBold(r: TextRun, def = false): boolean {
  const rec = r as TextRun & { bold?: boolean };
  return Boolean(r.is_bold ?? rec.bold ?? def);
}

function getRunItalic(r: TextRun, def = false): boolean {
  const rec = r as TextRun & { italic?: boolean };
  return Boolean(r.is_italic ?? rec.italic ?? def);
}

function getRunUnderline(r: TextRun, def = false): boolean {
  const rec = r as TextRun & { underline?: boolean };
  return Boolean(r.is_underline ?? rec.underline ?? def);
}

function getRunSub(r: TextRun, def = false): boolean {
  const rec = r as TextRun & { subscript?: boolean };
  return Boolean(r.is_subscript ?? rec.subscript ?? def);
}

function getRunSup(r: TextRun, def = false): boolean {
  const rec = r as TextRun & { superscript?: boolean };
  return Boolean(r.is_superscript ?? rec.superscript ?? def);
}

function getRunFontFamily(r: TextRun, def: string): string {
  const rec = r as TextRun & { fontFamily?: string };
  return r.font_family || rec.fontFamily || def;
}

function getRunFontSize(r: TextRun, def: number): number {
  const rec = r as TextRun & { fontSize?: number };
  return r.font_size ?? rec.fontSize ?? def;
}

export function normalizeTextRun(
  r: TextRun,
  baseFont: FontSettings,
  baseColor: string
): TextRun {
  return {
    text: r.text ?? '',
    font_family: getRunFontFamily(r, baseFont.family || 'Arial'),
    font_size: getRunFontSize(r, baseFont.size || 12),
    is_bold: getRunBold(r, baseFont.bold),
    is_italic: getRunItalic(r, baseFont.italic),
    is_underline: getRunUnderline(r, Boolean(baseFont.underline)),
    is_subscript: getRunSub(r, baseFont.subscript),
    is_superscript: getRunSup(r, baseFont.superscript),
    color: r.color || baseColor,
  };
}

export function buildInitialRuns(
  initialText: string,
  initialRuns: TextRun[] | undefined,
  baseFont: FontSettings,
  baseColor: string
): TextRun[] {
  if (initialRuns && initialRuns.length > 0) {
    const normalized = initialRuns
      .filter(r => r.text.length > 0)
      .map(r => normalizeTextRun(r, baseFont, baseColor));
    if (normalized.length > 0) {
      return coalesceRuns(normalized);
    }
  }
  if (!initialText) return [];
  return [
    {
      text: initialText,
      font_family: baseFont.family || 'Arial',
      font_size: baseFont.size || 12,
      is_bold: Boolean(baseFont.bold),
      is_italic: Boolean(baseFont.italic),
      is_underline: Boolean(baseFont.underline),
      is_subscript: Boolean(baseFont.subscript),
      is_superscript: Boolean(baseFont.superscript),
      color: baseColor,
    },
  ];
}

function runsHaveSameStyle(a: TextRun, b: TextRun): boolean {
  return (
    (a.font_family || 'Arial') === (b.font_family || 'Arial') &&
    (a.font_size ?? 12) === (b.font_size ?? 12) &&
    Boolean(a.is_bold) === Boolean(b.is_bold) &&
    Boolean(a.is_italic) === Boolean(b.is_italic) &&
    Boolean(a.is_underline) === Boolean(b.is_underline) &&
    Boolean(a.is_subscript) === Boolean(b.is_subscript) &&
    Boolean(a.is_superscript) === Boolean(b.is_superscript) &&
    (a.color || '#0f172a').toLowerCase() === (b.color || '#0f172a').toLowerCase()
  );
}

export function coalesceRuns(runs: TextRun[]): TextRun[] {
  const out: TextRun[] = [];
  for (const run of runs) {
    if (!run.text) continue;
    const prev = out[out.length - 1];
    if (prev && runsHaveSameStyle(prev, run)) {
      prev.text += run.text;
    } else {
      out.push({ ...run });
    }
  }
  return out;
}

/**
 * Incrementally splice an edit between `prevText` and `nextText` while preserving
 * rich character formatting outside the modified span.
 */
export function syncRunsWithTextChange(
  runs: TextRun[],
  prevText: string,
  nextText: string,
  fallbackFont: FontSettings,
  fallbackColor: string
): TextRun[] {
  if (!nextText) return [];
  if (runs.length === 0) {
    return buildInitialRuns(nextText, undefined, fallbackFont, fallbackColor);
  }

  let prefix = 0;
  const minLen = Math.min(prevText.length, nextText.length);
  while (prefix < minLen && prevText.charCodeAt(prefix) === nextText.charCodeAt(prefix)) {
    prefix++;
  }

  let suffix = 0;
  while (
    suffix < minLen - prefix &&
    prevText.charCodeAt(prevText.length - 1 - suffix) ===
      nextText.charCodeAt(nextText.length - 1 - suffix)
  ) {
    suffix++;
  }

  const removeStart = prefix;
  const removeEnd = prevText.length - suffix;
  const insertedText = nextText.slice(prefix, nextText.length - suffix);

  // Pick style from run immediately preceding insertion (or fallback font/color)
  let anchorRun: TextRun | undefined;
  let offset = 0;
  for (const r of runs) {
    const len = r.text.length;
    if (removeStart <= offset + len) {
      anchorRun = r;
      break;
    }
    offset += len;
  }
  const insertStyle: Omit<TextRun, 'text'> = anchorRun
    ? {
        font_family: anchorRun.font_family ?? fallbackFont.family,
        font_size: anchorRun.font_size ?? fallbackFont.size,
        is_bold: anchorRun.is_bold ?? fallbackFont.bold,
        is_italic: anchorRun.is_italic ?? fallbackFont.italic,
        is_underline: anchorRun.is_underline ?? Boolean(fallbackFont.underline),
        is_subscript: anchorRun.is_subscript ?? fallbackFont.subscript,
        is_superscript: anchorRun.is_superscript ?? fallbackFont.superscript,
        color: anchorRun.color ?? fallbackColor,
      }
    : {
        font_family: fallbackFont.family,
        font_size: fallbackFont.size,
        is_bold: fallbackFont.bold,
        is_italic: fallbackFont.italic,
        is_underline: Boolean(fallbackFont.underline),
        is_subscript: fallbackFont.subscript,
        is_superscript: fallbackFont.superscript,
        color: fallbackColor,
      };

  const result: TextRun[] = [];
  let cursor = 0;
  let inserted = false;

  const pushInserted = () => {
    if (!inserted && insertedText.length > 0) {
      result.push({ text: insertedText, ...insertStyle });
      inserted = true;
    }
  };

  for (const r of runs) {
    const start = cursor;
    const end = cursor + r.text.length;
    cursor = end;

    if (end <= removeStart) {
      result.push({ ...r });
      if (end === removeStart) {
        pushInserted();
      }
    } else if (start >= removeEnd) {
      pushInserted();
      result.push({ ...r });
    } else {
      const leftLen = Math.max(0, removeStart - start);
      const rightStart = Math.max(0, removeEnd - start);
      if (leftLen > 0) {
        result.push({ ...r, text: r.text.slice(0, leftLen) });
      }
      pushInserted();
      if (rightStart < r.text.length) {
        result.push({ ...r, text: r.text.slice(rightStart) });
      }
    }
  }
  pushInserted();

  return coalesceRuns(result);
}

function patchSingleRun(
  run: TextRun,
  fontPatch: Partial<FontSettings>,
  colorPatch?: string
): TextRun {
  const next: TextRun = { ...run };
  if (fontPatch.family !== undefined) next.font_family = fontPatch.family;
  if (fontPatch.size !== undefined) next.font_size = fontPatch.size;
  if (fontPatch.bold !== undefined) next.is_bold = fontPatch.bold;
  if (fontPatch.italic !== undefined) next.is_italic = fontPatch.italic;
  if (fontPatch.underline !== undefined) next.is_underline = fontPatch.underline;
  if (fontPatch.subscript !== undefined) {
    next.is_subscript = fontPatch.subscript;
    if (fontPatch.subscript) next.is_superscript = false;
  }
  if (fontPatch.superscript !== undefined) {
    next.is_superscript = fontPatch.superscript;
    if (fontPatch.superscript) next.is_subscript = false;
  }
  if (colorPatch !== undefined) next.color = colorPatch;
  return next;
}

/**
 * Apply a style patch to `[selStart, selEnd)` across rich runs.
 * When selection is collapsed (`selStart === selEnd`), updates all runs.
 */
export function applyStyleToTextRange(
  runs: TextRun[],
  fullText: string,
  selStart: number,
  selEnd: number,
  fontPatch: Partial<FontSettings>,
  fallbackFont: FontSettings,
  fallbackColor: string,
  colorPatch?: string
): TextRun[] {
  const sourceRuns =
    runs.length > 0
      ? runs
      : buildInitialRuns(fullText, undefined, fallbackFont, fallbackColor);
  if (sourceRuns.length === 0) return [];

  const a = Math.max(0, Math.min(selStart, selEnd));
  const b = Math.max(a, Math.max(selStart, selEnd));

  if (a === b) {
    return coalesceRuns(sourceRuns.map(r => patchSingleRun(r, fontPatch, colorPatch)));
  }

  const out: TextRun[] = [];
  let cursor = 0;
  for (const r of sourceRuns) {
    const start = cursor;
    const end = cursor + r.text.length;
    cursor = end;

    if (end <= a || start >= b) {
      out.push({ ...r });
      continue;
    }

    const cutStart = Math.max(0, a - start);
    const cutEnd = Math.min(r.text.length, b - start);
    if (cutStart > 0) {
      out.push({ ...r, text: r.text.slice(0, cutStart) });
    }
    if (cutEnd > cutStart) {
      out.push(patchSingleRun({ ...r, text: r.text.slice(cutStart, cutEnd) }, fontPatch, colorPatch));
    }
    if (cutEnd < r.text.length) {
      out.push({ ...r, text: r.text.slice(cutEnd) });
    }
  }
  return coalesceRuns(out);
}

/**
 * Parse chemical formulas (digits after elements/parens/brackets -> subscript;
 * trailing charges like `+`, `-`, `2+`, `2-`, `3+`, `^2-` -> superscript) into `TextRun[]`.
 */
export function formatChemicalFormulaRuns(
  text: string,
  baseFont: FontSettings,
  baseColor: string
): TextRun[] {
  const runs: TextRun[] = [];
  const makeBase = (segment: string, sub = false, sup = false): TextRun => ({
    text: segment,
    font_family: baseFont.family || 'Arial',
    font_size: baseFont.size || 12,
    is_bold: Boolean(baseFont.bold),
    is_italic: Boolean(baseFont.italic),
    is_underline: Boolean(baseFont.underline),
    is_subscript: sub,
    is_superscript: sup,
    color: baseColor,
  });

  const lines = text.split('\n');
  lines.forEach((line, lineIdx) => {
    const chars = Array.from(line);
    let i = 0;
    while (i < chars.length) {
      const ch = chars[i];
      if (ch === '^' && i + 1 < chars.length) {
        let j = i + 1;
        while (j < chars.length && /[0-9+\-]/.test(chars[j])) j++;
        if (j > i + 1) {
          runs.push(makeBase(chars.slice(i + 1, j).join(''), false, true));
          i = j;
          continue;
        }
      }
      if (/[0-9]/.test(ch)) {
        const prev = i > 0 ? chars[i - 1] : '';
        const isAfterAtomOrGroup = /[A-Za-z)\]]/.test(prev);
        let j = i;
        while (j < chars.length && /[0-9]/.test(chars[j])) j++;
        const next = j < chars.length ? chars[j] : '';
        if (isAfterAtomOrGroup && (next === '+' || next === '-') && (j + 1 === chars.length || /[\s,;.)\]]/.test(chars[j + 1]))) {
          runs.push(makeBase(chars.slice(i, j + 1).join(''), false, true));
          i = j + 1;
          continue;
        }
        if (isAfterAtomOrGroup) {
          runs.push(makeBase(chars.slice(i, j).join(''), true, false));
          i = j;
          continue;
        }
        runs.push(makeBase(chars.slice(i, j).join(''), false, false));
        i = j;
        continue;
      }
      if ((ch === '+' || ch === '-') && i > 0 && /[A-Za-z0-9)\]]/.test(chars[i - 1])) {
        const prev = chars[i - 1];
        const next = i + 1 < chars.length ? chars[i + 1] : '';
        const isUnarySeparator = ch === '-' && /[A-Za-z(]/.test(next) && !/^\s*$/.test(next);
        if (!isUnarySeparator && (prev === ')' || prev === ']' || /[0-9]/.test(prev) || next === '' || /[\s,;.]/.test(next))) {
          runs.push(makeBase(ch, false, true));
          i++;
          continue;
        }
      }
      runs.push(makeBase(ch, false, false));
      i++;
    }
    if (lineIdx + 1 < lines.length) {
      runs.push(makeBase('\n', false, false));
    }
  });

  return coalesceRuns(runs);
}

/**
 * Extract toolbar `FontSettings` & primary hex color from a selected `TextAnnotation`.
 */
export function extractFontFromTextAnnotation(
  ann: TextAnnotation,
  fallbackFont: FontSettings,
  fallbackColor: string
): { font: Partial<FontSettings>; color?: string } {
  const firstRun = ann.runs && ann.runs.length > 0 ? ann.runs[0] : undefined;
  const family = ann.fontFamily || firstRun?.font_family || fallbackFont.family;
  const size = ann.fontSize || firstRun?.font_size || fallbackFont.size;
  const bold = ann.bold ?? firstRun?.is_bold ?? false;
  const italic = ann.italic ?? firstRun?.is_italic ?? false;
  const underline = firstRun?.is_underline ?? false;
  const subscript = firstRun?.is_subscript ?? false;
  const superscript = firstRun?.is_superscript ?? false;
  const rawAlign = (ann.alignment || 'left').toLowerCase();
  const alignment: FontSettings['alignment'] =
    rawAlign === 'center' || rawAlign === 'right' || rawAlign === 'justify'
      ? rawAlign
      : 'left';
  const lineSpacing =
    typeof ann.line_spacing === 'number' && ann.line_spacing > 0
      ? Number((ann.line_spacing / Math.max(1, size)).toFixed(2))
      : fallbackFont.lineSpacing;

  return {
    font: {
      family,
      size,
      bold,
      italic,
      underline,
      subscript,
      superscript,
      alignment,
      lineSpacing,
      formula: ann.format === 'formula',
    },
    color: ann.color || firstRun?.color || fallbackColor,
  };
}
