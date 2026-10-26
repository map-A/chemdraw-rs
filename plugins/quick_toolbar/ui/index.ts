import { QuickToolbar } from './QuickToolbar';
import { StyleToolbar } from './StyleToolbar';
import { TextToolbar } from './TextToolbar';
import { ColorsToolbar } from './ColorsToolbar';
import { HighlightColorToolbar } from './HighlightColorToolbar';

export {
  QuickToolbar,
  StyleToolbar,
  TextToolbar,
  ColorsToolbar,
  HighlightColorToolbar,
};

export const toolbars = {
  quick: QuickToolbar,
  style: StyleToolbar,
  text: TextToolbar,
  colors: ColorsToolbar,
  highlight_color: HighlightColorToolbar,
};

export default {
  toolbars,
};
