export * from './types';
import { FILE_MENU_SLOT_ITEMS } from './fileMenu';
import { EDIT_MENU_SLOT_ITEMS } from './editMenu';
import { VIEW_MENU_SLOT_ITEMS } from './viewMenu';
import { OBJECT_MENU_SLOT_ITEMS } from './objectMenu';
import { STRUCTURE_MENU_SLOT_ITEMS } from './structureMenu';
import { HELP_MENU_SLOT_ITEMS } from './helpMenu';
import type { MenuSlotContribution } from './types';

export const ALL_CONVERGED_SLOT_ITEMS: MenuSlotContribution[] = [
  ...FILE_MENU_SLOT_ITEMS,
  ...EDIT_MENU_SLOT_ITEMS,
  ...VIEW_MENU_SLOT_ITEMS,
  ...OBJECT_MENU_SLOT_ITEMS,
  ...STRUCTURE_MENU_SLOT_ITEMS,
  ...HELP_MENU_SLOT_ITEMS,
];

const ACTION_MAP = new Map<string, () => void | Promise<void>>();

for (const item of ALL_CONVERGED_SLOT_ITEMS) {
  if (item.action) {
    if (item.commandId) ACTION_MAP.set(item.commandId, item.action);
    ACTION_MAP.set(item.id, item.action);
  }
}

/**
 * Executes a converged frontend menu slot action directly.
 * Returns true if the command was recognized and handled locally.
 */
export async function executeMenuSlotAction(commandId: string): Promise<boolean> {
  const action = ACTION_MAP.get(commandId);
  if (action) {
    try {
      await action();
      return true;
    } catch (err) {
      console.error(`Menu slot action error for [${commandId}]:`, err);
      return false;
    }
  }
  return false;
}
