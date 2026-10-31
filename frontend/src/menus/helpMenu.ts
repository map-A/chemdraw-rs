import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';

export const HELP_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  {
    slot: 'Help',
    id: 'help.documentation',
    commandId: 'help.documentation',
    label: 'menu.help.documentation',
    order: 10,
    action: () => {
      documentStore.setHelpOpen(true, 'docs', 'getting-started');
    },
  },
  {
    slot: 'Help',
    id: 'help.shortcuts',
    commandId: 'help.shortcuts',
    label: 'menu.help.shortcuts',
    shortcut: 'CmdOrCtrl+/',
    order: 20,
    action: () => {
      documentStore.setHelpOpen(true, 'shortcuts');
    },
  },
  {
    slot: 'Help',
    id: 'help_sep_1',
    label: '',
    type: 'separator',
    order: 30,
  },
  {
    slot: 'Help',
    id: 'help.about',
    commandId: 'help.about',
    label: 'menu.help.about',
    order: 40,
    action: () => {
      documentStore.setAboutOpen(true);
    },
  },
];
