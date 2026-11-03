import React from 'react';
import { useDocumentStore } from '@/store';
import { ChemIcon } from '@/components/ui/ChemIcon';
import {
  AdaptiveToolbarContainer,
  ToolbarGroup,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarAdaptiveSelect,
} from '@/components/toolbars/AdaptiveToolbar';
import { CHEMDRAW_STANDARD_FONTS, CHEMDRAW_FONT_SIZES } from '@/types/fontPresets';

export const StyleToolbarContent: React.FC = () => {
  const store = useDocumentStore();

  const font = store.currentFont || {
    family: 'Arial',
    size: 12,
    bold: false,
    italic: false,
    underline: false,
    subscript: false,
    superscript: false,
    formula: false,
  };

  const currentColor = store.currentColor || '#0f172a';

  const fontOptions = React.useMemo(() => {
    const list = CHEMDRAW_STANDARD_FONTS.map(f => ({ label: f.label, value: f.family }));
    if (store.systemFonts && store.systemFonts.length > 0) {
      for (const sysFont of store.systemFonts) {
        if (!list.some(item => item.value.toLowerCase() === sysFont.toLowerCase())) {
          list.push({ label: sysFont, value: sysFont });
        }
      }
    }
    return list;
  }, [store.systemFonts]);

  const fontSizeOptions = React.useMemo(() => {
    return CHEMDRAW_FONT_SIZES.map(s => ({ label: s.label, value: s.value }));
  }, []);

  return (
    <>
      {/* Group 1: Font Face & Font Size (槽位 1-2) */}
      <ToolbarGroup id="font_picker">
        {/* Font Family Menu */}
        <ToolbarAdaptiveSelect
          value={font.family || 'Arial'}
          options={fontOptions}
          onChange={val => store.setCurrentFont({ family: val })}
          icon={<span className="text-[11px] font-serif font-bold">F</span>}
          title="选择字体族 (Font Face - ChemDraw 标准与系统字库)"
        />

        {/* Font Size Menu */}
        <ToolbarAdaptiveSelect
          value={font.size || 12}
          options={fontSizeOptions}
          onChange={val => store.setCurrentFont({ size: Number(val) })}
          icon={<span className="text-[10px] font-mono">{font.size || 12}</span>}
          title="字号大小 (Font Size - ChemDraw 规范)"
        />
      </ToolbarGroup>

      {/* Separator 1 */}
      <ToolbarSeparator />

      {/* Group 2: Text Align (槽位 3-6) */}
      <ToolbarGroup id="text_align">
        <ToolbarButton
          active={font.alignment === 'left' || !font.alignment}
          onClick={() => store.setCurrentFont({ alignment: 'left' })}
          title="左对齐 (Align Left)"
        >
          <ChemIcon name="Text_AlignLeft" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={font.alignment === 'center'}
          onClick={() => store.setCurrentFont({ alignment: 'center' })}
          title="居中对齐 (Align Center)"
        >
          <ChemIcon name="Text_AlignCenter" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={font.alignment === 'right'}
          onClick={() => store.setCurrentFont({ alignment: 'right' })}
          title="右对齐 (Align Right)"
        >
          <ChemIcon name="Text_AlignRight" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={font.alignment === 'justify'}
          onClick={() => store.setCurrentFont({ alignment: 'justify' })}
          title="两端分散对齐 (Align Justified)"
        >
          <ChemIcon name="Text_AlignFull" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      {/* Separator 2 */}
      <ToolbarSeparator />

      {/* Group 3: Font Style Face (粗体/斜体/下划线, 槽位 7-9) */}
      <ToolbarGroup id="font_style">
        <ToolbarButton
          active={font.bold}
          onClick={() => store.setCurrentFont({ bold: !font.bold })}
          title="粗体 (Bold, ⌘B)"
        >
          <ChemIcon name="Text_StyleBold" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={font.italic}
          onClick={() => store.setCurrentFont({ italic: !font.italic })}
          title="斜体 (Italic, ⌘I)"
        >
          <ChemIcon name="Text_StyleItalic" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={(font as any).underline}
          fullSpanOnVertical
          onClick={() => store.setCurrentFont({ underline: !(font as any).underline } as any)}
          title="下划线 (Underline, ⌘U)"
        >
          <ChemIcon name="Text_StyleUnderlined" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      {/* Separator 3 */}
      <ToolbarSeparator />

      {/* Group 4: Formula & Script Format (化学式/下标/上标, 槽位 10-12) */}
      <ToolbarGroup id="script_format">
        <ToolbarButton
          active={false}
          onClick={async () => {
            const activeDoc = store.activeDoc;
            if (!activeDoc) return;
            // Apply formula format to selected text or selected atoms
            if (activeDoc.selectedTextIds.size > 0) {
              for (const tid of activeDoc.selectedTextIds) {
                await store.applyChemTool({
                  action: 'TextOperation',
                  payload: { op: { type: 'FormatFormula', payload: { text_id: tid } } },
                });
              }
            } else if (activeDoc.selectedAtomIds.size > 0) {
              for (const aid of activeDoc.selectedAtomIds) {
                await store.applyChemTool({
                  action: 'TextOperation',
                  payload: { op: { type: 'FormatFormula', payload: { atom_id: aid } } },
                });
              }
            }
          }}
          title="化学式自动排版 (Formula Auto-Format)"
        >
          <ChemIcon name="Text_StyleFormula" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={font.subscript}
          onClick={() => store.setCurrentFont({ subscript: !font.subscript, superscript: false })}
          title="下标 (Subscript X₂)"
        >
          <ChemIcon name="Text_StyleSubscript" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={font.superscript}
          fullSpanOnVertical
          onClick={() => store.setCurrentFont({ superscript: !font.superscript, subscript: false })}
          title="上标 (Superscript X²)"
        >
          <ChemIcon name="Text_StyleSuperscript" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      {/* Separator 4 */}
      <ToolbarSeparator />

      {/* Group 5: Text & Element Color Picker (槽位 13) */}
      <ToolbarGroup id="color_picker">
        <div className="relative flex items-center justify-center w-7 h-7">
          <input
            type="color"
            value={currentColor}
            onChange={e => store.setCurrentColor(e.target.value)}
            className="w-5 h-5 rounded cursor-pointer border border-slate-300 p-0 overflow-hidden"
            title="颜色拾取器 (Text & Entity Color)"
          />
        </div>
      </ToolbarGroup>
    </>
  );
};

export const StyleToolbar: React.FC = () => {
  return (
    <AdaptiveToolbarContainer
      toolbarId="style"
      title="样式工具栏 (Style)"
    >
      <StyleToolbarContent />
    </AdaptiveToolbarContainer>
  );
};
