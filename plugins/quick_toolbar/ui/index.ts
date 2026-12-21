import { QuickCadHud, GeneralToolbar } from './GeneralToolbar';
import { StyleToolbar } from './StyleToolbar';
import { TextToolbar } from './TextToolbar';
import { ColorsToolbar } from './ColorsToolbar';
import { HighlightColorToolbar } from './HighlightColorToolbar';

export {
  QuickCadHud,
  GeneralToolbar,
  StyleToolbar,
  TextToolbar,
  ColorsToolbar,
  HighlightColorToolbar,
};

export const toolbars = {
  quick: QuickCadHud,
  general: QuickCadHud,
  style: StyleToolbar,
  text: TextToolbar,
  colors: ColorsToolbar,
  highlight_color: HighlightColorToolbar,
};

export default {
  toolbars,
};
