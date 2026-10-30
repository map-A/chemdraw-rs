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

const FONT_FACES = [
  { label: 'Arial', value: 'Arial' },
  { label: 'Helvetica', value: 'Helvetica' },
  { label: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Courier New', value: 'Courier New' },
  { label: 'Georgia', value: 'Georgia' },
  { label: 'Verdana', value: 'Verdana' },
];

const FONT_SIZES = [
  { label: '8 pt', value: 8 },
  { label: '9 pt', value: 9 },
  { label: '10 pt', value: 10 },
  { label: '11 pt', value: 11 },
  { label: '12 pt', value: 12 },
  { label: '14 pt', value: 14 },
  { label: '16 pt', value: 16 },
  { label: '18 pt', value: 18 },
  { label: '20 pt', value: 20 },
  { label: '24 pt', value: 24 },
  { label: '28 pt', value: 28 },
  { label: '32 pt', value: 32 },
  { label: '36 pt', value: 36 },
];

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

  return (
    <>
      {/* Group 1: Font Face & Font Size (槽位 1-2) */}
      <ToolbarGroup id="font_picker">
        {/* Font Family Menu */}
        <ToolbarAdaptiveSelect
          value={font.family || 'Arial'}
          options={FONT_FACES}
          onChange={val => store.setCurrentFont({ family: val })}
          icon={<span className="text-[11px] font-serif font-bold">F</span>}
          title="选择字体 (Font Face)"
        />

        {/* Font Size Menu */}
        <ToolbarAdaptiveSelect
          value={font.size || 12}
          options={FONT_SIZES}
          onChange={val => store.setCurrentFont({ size: Number(val) })}
          icon={<span className="text-[10px] font-mono">{font.size || 12}</span>}
          title="字号大小 (Font Size)"
        />
      </ToolbarGroup>

      {/* Separator 1 */}
      <ToolbarSeparator />

      {/* Group 2: Text Align (槽位 3-6) */}
      <ToolbarGroup id="text_align">
        <ToolbarButton
          active={(font as any).align === 'left' || !(font as any).align}
          onClick={() => store.setCurrentFont({ align: 'left' } as any)}
          title="左对齐 (Align Left)"
        >
          <ChemIcon name="Text_AlignLeft" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={(font as any).align === 'center'}
          onClick={() => store.setCurrentFont({ align: 'center' } as any)}
          title="居中对齐 (Align Center)"
        >
          <ChemIcon name="Text_AlignCenter" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={(font as any).align === 'right'}
          onClick={() => store.setCurrentFont({ align: 'right' } as any)}
          title="右对齐 (Align Right)"
        >
          <ChemIcon name="Text_AlignRight" size={17} />
        </ToolbarButton>

        <ToolbarButton
          active={(font as any).align === 'justify'}
          onClick={() => store.setCurrentFont({ align: 'justify' } as any)}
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
          active={(font as any).formula}
          onClick={() => store.setCurrentFont({ formula: !(font as any).formula } as any)}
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
