import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { documentStore } from '../store/documentStore';
import {
  markEditActionHandled,
  tryHandleFocusedNonCanvasEdit,
} from './editFocusRouter';
import editMenuData from './data/editMenu.json';

const EDIT_ACTIONS: Record<string, () => void | Promise<void>> = {
  'edit.undo': async () => {
    markEditActionHandled('edit.undo');
    if (await tryHandleFocusedNonCanvasEdit('edit.undo')) return;
    await documentStore.undo();
  },
  'edit.redo': async () => {
    markEditActionHandled('edit.redo');
    if (await tryHandleFocusedNonCanvasEdit('edit.redo')) return;
    await documentStore.redo();
  },
  'edit.repeat': async () => {
    markEditActionHandled('edit.repeat');
    if (await tryHandleFocusedNonCanvasEdit('edit.repeat')) return;
    await documentStore.repeatLastAction();
  },
  'edit.cut': async () => {
    markEditActionHandled('edit.cut');
    if (await tryHandleFocusedNonCanvasEdit('edit.cut')) return;
    await documentStore.cut();
  },
  'edit.copy': async () => {
    markEditActionHandled('edit.copy');
    if (await tryHandleFocusedNonCanvasEdit('edit.copy')) return;
    await documentStore.copy();
  },
  'edit.paste': async () => {
    markEditActionHandled('edit.paste');
    if (await tryHandleFocusedNonCanvasEdit('edit.paste')) return;
    await documentStore.paste();
  },
  'edit.clear': async () => {
    markEditActionHandled('edit.clear');
    if (await tryHandleFocusedNonCanvasEdit('edit.clear')) return;
    documentStore.deleteSelected();
  },
  'edit.select_all': async () => {
    markEditActionHandled('edit.select_all');
    if (await tryHandleFocusedNonCanvasEdit('edit.select_all')) return;
    documentStore.selectAll();
  },
  'edit.invert_selection': () => {
    markEditActionHandled('edit.invert_selection');
    documentStore.invertSelection();
  },
  'edit.copy_smiles': async () => {
    await documentStore.copyAs('smiles');
  },
  'edit.copy_cdxml': async () => {
    markEditActionHandled('edit.copy_cdxml');
    if (await tryHandleFocusedNonCanvasEdit('edit.copy_cdxml')) return;
    await documentStore.copyAs('cdxml');
  },
  'edit.copy_mol': async () => {
    await documentStore.copyAs('mol');
  },
  'edit.copy_mol_v3000': async () => {
    await documentStore.copyAs('mol_v3000');
  },
  'edit.copy_svg': async () => {
    await documentStore.copyAs('svg');
  },
  'edit.copy_inchi': async () => {
    await documentStore.copyAs('inchi');
  },
  'edit.copy_inchikey': async () => {
    await documentStore.copyAs('inchikey');
  },
  'edit.copy_png': async () => {
    await documentStore.copyPngToClipboard();
  },
  'edit.paste_smiles': async () => {
    await documentStore.pasteSpecial('smiles');
  },
  'edit.paste_name': async () => {
    await documentStore.pasteSpecial('name');
  },
  'edit.paste_inchi': async () => {
    await documentStore.pasteSpecial('inchi');
  },
  'edit.paste_mol_cdxml': async () => {
    await documentStore.pasteSpecial('mol_cdxml');
  },
  'edit.paste_mol': async () => {
    await documentStore.pasteSpecial('mol_cdxml');
  },
  'edit.paste_cdxml': async () => {
    await documentStore.pasteSpecial('mol_cdxml');
  },
  'edit.paste_sequence': async () => {
    await documentStore.pasteSpecial('sequence');
  },
  'edit.show_clipboard': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-clipboard-modal'));
  },
};

export const EDIT_MENU_SLOT_ITEMS: MenuSlotContribution[] = (editMenuData as MenuSlotItemDef[]).map(
  (item) => ({
    ...item,
    action: item.commandId
      ? EDIT_ACTIONS[item.commandId]
      : item.id
        ? EDIT_ACTIONS[item.id]
        : undefined,
  })
);
