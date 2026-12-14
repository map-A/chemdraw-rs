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
import { CHEMDRAW_STANDARD_FONTS, CHEMDRAW_FONT_SIZES, getFontPresetLabel } from '@/types/fontPresets';
import { useTranslation } from '@/i18n';

export const StyleToolbarContent: React.FC = () => {
  const { t, locale } = useTranslation();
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
    const list = CHEMDRAW_STANDARD_FONTS.map(f => ({
      label: getFontPresetLabel(f),
      value: f.family,
    }));
    if (store.systemFonts && store.systemFonts.length > 0) {
      for (const sysFont of store.systemFonts) {
        if (!list.some(item => item.value.toLowerCase() === sysFont.toLowerCase())) {
          list.push({ label: sysFont, value: sysFont });
        }
      }
    }
    return list;
  }, [store.systemFonts, locale]);

  const fontSizeOptions = React.useMemo(() => {
    return CHEMDRAW_FONT_SIZES.map(s => ({ label: s.label, value: s.value }));
  }, []);

  return (
    <>
      <ToolbarGroup id="font_picker">
        <ToolbarAdaptiveSelect
          value={font.family || 'Arial'}
          options={fontOptions}
          onChange={val => store.setCurrentFont({ family: val })}
          icon={<span className="text-[11px] font-serif font-bold">F</span>}
          title={t('plugin.style.font_face', 'Font Face')}
          dataTypographyControl
        />

        <ToolbarAdaptiveSelect
          value={font.size || 12}
          options={fontSizeOptions}
          onChange={val => store.setCurrentFont({ size: Number(val) })}
          icon={<span className="text-[10px] font-mono">{font.size || 12}</span>}
          title={t('plugin.style.font_size', 'Font Size')}
          dataTypographyControl
        />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup id="text_align">
        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.alignment === 'left' || !font.alignment}
          onClick={() => store.setCurrentFont({ alignment: 'left' })}
          title={t('plugin.style.align_left', 'Align Left')}
        >
          <ChemIcon name="Text_AlignLeft" size={17} />
        </ToolbarButton>

        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.alignment === 'center'}
          onClick={() => store.setCurrentFont({ alignment: 'center' })}
          title={t('plugin.style.align_center', 'Align Center')}
        >
          <ChemIcon name="Text_AlignCenter" size={17} />
        </ToolbarButton>

        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.alignment === 'right'}
          onClick={() => store.setCurrentFont({ alignment: 'right' })}
          title={t('plugin.style.align_right', 'Align Right')}
        >
          <ChemIcon name="Text_AlignRight" size={17} />
        </ToolbarButton>

        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.alignment === 'justify'}
          onClick={() => store.setCurrentFont({ alignment: 'justify' })}
          title={t('plugin.style.align_justify', 'Align Justified')}
        >
          <ChemIcon name="Text_AlignFull" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup id="font_style">
        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.bold}
          onClick={() => store.setCurrentFont({ bold: !font.bold })}
          title={t('plugin.style.bold', 'Bold (⌘B)')}
        >
          <ChemIcon name="Text_StyleBold" size={17} />
        </ToolbarButton>

        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.italic}
          onClick={() => store.setCurrentFont({ italic: !font.italic })}
          title={t('plugin.style.italic', 'Italic (⌘I)')}
        >
          <ChemIcon name="Text_StyleItalic" size={17} />
        </ToolbarButton>

        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={Boolean(font.underline)}
          fullSpanOnVertical
          onClick={() => store.setCurrentFont({ underline: !font.underline })}
          title={t('plugin.style.underline', 'Underline (⌘U)')}
        >
          <ChemIcon name="Text_StyleUnderlined" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup id="script_format">
        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={Boolean(font.formula)}
          onClick={() => store.setFormulaMode(!font.formula)}
          title={t('plugin.style.formula_auto', 'Formula Auto-Format')}
        >
          <ChemIcon name="Text_StyleFormula" size={17} />
        </ToolbarButton>

        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.subscript}
          onClick={() => store.setCurrentFont({ subscript: !font.subscript, superscript: false })}
          title={t('plugin.style.subscript', 'Subscript (X₂)')}
        >
          <ChemIcon name="Text_StyleSubscript" size={17} />
        </ToolbarButton>

        <ToolbarButton
          data-typography-control="true"
          onMouseDown={e => e.preventDefault()}
          active={font.superscript}
          fullSpanOnVertical
          onClick={() => store.setCurrentFont({ superscript: !font.superscript, subscript: false })}
          title={t('plugin.style.superscript', 'Superscript (X²)')}
        >
          <ChemIcon name="Text_StyleSuperscript" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup id="color_picker">
        <div data-typography-control="true" className="relative flex items-center justify-center w-7 h-7">
          <input
            type="color"
            data-typography-control="true"
            value={currentColor}
            onChange={e => store.setCurrentColor(e.target.value)}
            className="w-5 h-5 rounded cursor-pointer border border-slate-300 p-0 overflow-hidden"
            title={t('plugin.style.color_picker', 'Text & Entity Color')}
          />
        </div>
      </ToolbarGroup>
    </>
  );
};

export const StyleToolbar: React.FC = () => {
  const { t } = useTranslation();
  return (
    <AdaptiveToolbarContainer
      toolbarId="style"
      title={t('toolbar_title.style', 'Style')}
    >
      <StyleToolbarContent />
    </AdaptiveToolbarContainer>
  );
};
