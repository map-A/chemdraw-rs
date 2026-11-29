import { GeneralToolbar } from './GeneralToolbar';
import { StyleToolbar } from './StyleToolbar';
import { TextToolbar } from './TextToolbar';
import { ColorsToolbar } from './ColorsToolbar';
import { HighlightColorToolbar } from './HighlightColorToolbar';

export {
  GeneralToolbar,
  StyleToolbar,
  TextToolbar,
  ColorsToolbar,
  HighlightColorToolbar,
};

export const toolbars = {
  quick: GeneralToolbar,
  general: GeneralToolbar,
  style: StyleToolbar,
  text: TextToolbar,
  colors: ColorsToolbar,
  highlight_color: HighlightColorToolbar,
};

export default {
  toolbars,
};
