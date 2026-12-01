/**
 * ChemDraw Authentic Font Categories and System Registry
 * Conforming to ChemDraw Text & Style Toolbar specifications and reverse engineering ground truths.
 */

export interface ChemFontOption {
  family: string;
  label: string;
  labelKey?: string;
  category: 'acs' | 'journal' | 'chem_symbol' | 'sans_serif' | 'serif' | 'monospace' | 'system';
}

/**
 * Standard ChemDraw journal fonts & academic typography presets
 */
export const CHEMDRAW_STANDARD_FONTS: ChemFontOption[] = [
  // 1. ACS & Journal Standards
  { family: 'Arial', label: 'Arial (ACS 1996)', labelKey: 'font_preset.arial', category: 'acs' },
  { family: 'Helvetica', label: 'Helvetica (Wiley / Nature)', labelKey: 'font_preset.helvetica', category: 'journal' },
  { family: 'Times New Roman', label: 'Times New Roman (RSC)', labelKey: 'font_preset.tnr', category: 'journal' },
  { family: 'Times', label: 'Times (Journal Serif)', labelKey: 'font_preset.times', category: 'journal' },
  { family: 'Calibri', label: 'Calibri (Academic)', labelKey: 'font_preset.calibri', category: 'journal' },

  // 2. Specialized Chemical & Greek Symbols (ChemDraw MenuItem_Text_SymbolFont)
  { family: 'Symbol', label: 'Symbol (Greek & Chemical)', labelKey: 'font_preset.symbol', category: 'chem_symbol' },
  { family: 'Apple Symbols', label: 'Apple Symbols (macOS)', labelKey: 'font_preset.apple_symbols', category: 'chem_symbol' },
  { family: 'Segoe UI Symbol', label: 'Segoe UI Symbol (Windows)', labelKey: 'font_preset.segoe_symbol', category: 'chem_symbol' },

  // 3. Common Clean Sans-Serif Fonts
  { family: 'Inter', label: 'Inter (Modern Sans)', labelKey: 'font_preset.inter', category: 'sans_serif' },
  { family: 'Verdana', label: 'Verdana (Clean Sans)', labelKey: 'font_preset.verdana', category: 'sans_serif' },
  { family: 'Tahoma', label: 'Tahoma (Compact)', labelKey: 'font_preset.tahoma', category: 'sans_serif' },
  { family: 'Trebuchet MS', label: 'Trebuchet MS', labelKey: 'font_preset.trebuchet', category: 'sans_serif' },

  // 4. Serif & Publication Typography
  { family: 'Georgia', label: 'Georgia (Editorial Serif)', labelKey: 'font_preset.georgia', category: 'serif' },
  { family: 'Palatino', label: 'Palatino (Book Serif)', labelKey: 'font_preset.palatino', category: 'serif' },
  { family: 'Garamond', label: 'Garamond (Classic Serif)', labelKey: 'font_preset.garamond', category: 'serif' },
  { family: 'Baskerville', label: 'Baskerville (Publication)', labelKey: 'font_preset.baskerville', category: 'serif' },

  // 5. Monospace & Chemical Structure Encoding
  { family: 'Courier New', label: 'Courier New (Monospace)', labelKey: 'font_preset.courier', category: 'monospace' },
  { family: 'Menlo', label: 'Menlo (macOS Monospace)', labelKey: 'font_preset.menlo', category: 'monospace' },
  { family: 'Consolas', label: 'Consolas (Windows Monospace)', labelKey: 'font_preset.consolas', category: 'monospace' },
];

/**
 * ChemDraw Standard Font Sizes in Points (pt)
 * Aligned with ChemDraw FontSizeMenuID (5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 24, 36...)
 */
export const CHEMDRAW_FONT_SIZES = [
  { label: '5 pt', value: 5 },
  { label: '6 pt', value: 6 },
  { label: '7 pt', value: 7 },
  { label: '8 pt', value: 8 },
  { label: '9 pt', value: 9 },
  { label: '10 pt (ACS)', value: 10 },
  { label: '12 pt (Caption)', value: 12 },
  { label: '14 pt', value: 14 },
  { label: '16 pt', value: 16 },
  { label: '18 pt', value: 18 },
  { label: '20 pt', value: 20 },
  { label: '24 pt', value: 24 },
  { label: '28 pt', value: 28 },
  { label: '32 pt', value: 32 },
  { label: '36 pt', value: 36 },
  { label: '48 pt', value: 48 },
  { label: '72 pt', value: 72 },
];

import { t } from '../i18n';

export function getFontPresetLabel(option: ChemFontOption): string {
  return option.labelKey ? t(option.labelKey, option.label) : option.label;
}
