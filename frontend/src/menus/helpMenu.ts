import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { documentStore } from '../store/documentStore';
import helpMenuData from './data/helpMenu.json';

const HELP_ACTIONS: Record<string, () => void | Promise<void>> = {
  'help.documentation': () => {
    documentStore.setHelpOpen(true, 'docs', 'getting-started');
  },
  'help.shortcuts': () => {
    documentStore.setHelpOpen(true, 'shortcuts');
  },
  'help.about': () => {
    documentStore.setAboutOpen(true);
  },
};

export const HELP_MENU_SLOT_ITEMS: MenuSlotContribution[] = (helpMenuData as MenuSlotItemDef[]).map((item) => ({
  ...item,
  action: item.commandId ? HELP_ACTIONS[item.commandId] : (item.id ? HELP_ACTIONS[item.id] : undefined),
}));
