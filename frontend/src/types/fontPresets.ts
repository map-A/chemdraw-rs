/**
 * ChemDraw Authentic Font Categories and System Registry
 * Conforming to ChemDraw Text & Style Toolbar specifications and reverse engineering ground truths.
 */

export interface ChemFontOption {
  family: string;
  label: string;
  category: 'acs' | 'journal' | 'chem_symbol' | 'sans_serif' | 'serif' | 'monospace' | 'system';
}

/**
 * Standard ChemDraw journal fonts & academic typography presets
 */
export const CHEMDRAW_STANDARD_FONTS: ChemFontOption[] = [
  // 1. ACS & Journal Standards
  { family: 'Arial', label: 'Arial (ACS Document 1996 推荐)', category: 'acs' },
  { family: 'Helvetica', label: 'Helvetica (Wiley / Nature 标准)', category: 'journal' },
  { family: 'Times New Roman', label: 'Times New Roman (RSC 英国皇家化学会)', category: 'journal' },
  { family: 'Times', label: 'Times (Classic Journal Serif)', category: 'journal' },
  { family: 'Calibri', label: 'Calibri (现代学术办公标准)', category: 'journal' },

  // 2. Specialized Chemical & Greek Symbols (ChemDraw MenuItem_Text_SymbolFont)
  { family: 'Symbol', label: 'Symbol (ChemDraw 希腊字母与化学符号)', category: 'chem_symbol' },
  { family: 'Apple Symbols', label: 'Apple Symbols (macOS 化学配位符号)', category: 'chem_symbol' },
  { family: 'Segoe UI Symbol', label: 'Segoe UI Symbol (Windows 科技符号)', category: 'chem_symbol' },

  // 3. Common Clean Sans-Serif Fonts
  { family: 'Inter', label: 'Inter (现代跨平台无衬线)', category: 'sans_serif' },
  { family: 'Verdana', label: 'Verdana (高可读性标题)', category: 'sans_serif' },
  { family: 'Tahoma', label: 'Tahoma (紧凑数据标注)', category: 'sans_serif' },
  { family: 'Trebuchet MS', label: 'Trebuchet MS (结构化标注)', category: 'sans_serif' },

  // 4. Serif & Publication Typography
  { family: 'Georgia', label: 'Georgia (典雅衬线)', category: 'serif' },
  { family: 'Palatino', label: 'Palatino (学术书籍排版)', category: 'serif' },
  { family: 'Garamond', label: 'Garamond (经典传统衬线)', category: 'serif' },
  { family: 'Baskerville', label: 'Baskerville (高对比出版级衬线)', category: 'serif' },

  // 5. Monospace & Chemical Structure Encoding
  { family: 'Courier New', label: 'Courier New (等宽分子式与代码)', category: 'monospace' },
  { family: 'Menlo', label: 'Menlo (macOS 科技等宽)', category: 'monospace' },
  { family: 'Consolas', label: 'Consolas (Windows 科技等宽)', category: 'monospace' },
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
  { label: '10 pt (ACS 标签标准)', value: 10 },
  { label: '12 pt (ACS 说明标准)', value: 12 },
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
