import { t } from '../i18n';
import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { documentStore } from '../store/documentStore';
import { notificationService } from '../services/notificationService';
import editMenuData from './data/editMenu.json';

const EDIT_ACTIONS: Record<string, () => void | Promise<void>> = {
  'edit.undo': () => {
    documentStore.undo();
  },
  'edit.redo': () => {
    documentStore.redo();
  },
  'edit.repeat': () => {
    documentStore.repeatLastAction();
  },
  'edit.cut': () => {
    documentStore.cut();
  },
  'edit.copy': () => {
    documentStore.copy();
  },
  'edit.paste': () => {
    documentStore.paste();
  },
  'edit.clear': () => {
    documentStore.deleteSelected();
  },
  'edit.select_all': () => {
    documentStore.selectAll();
  },
  'edit.invert_selection': () => {
    documentStore.invertSelection();
  },
  'edit.copy_smiles': () => {
    import('../api').then(({ moleculeToSmiles }) => {
      moleculeToSmiles(documentStore.molecule).then((smiles) => {
        if (smiles) {
          navigator.clipboard?.writeText(smiles);
          notificationService.success(
            t('msg.copied_smiles', 'Copied SMILES: {smiles}', { smiles }),
            { source: 'Clipboard' }
          );
        }
      });
    });
  },
  'edit.copy_png': () => {
    documentStore.copyPngToClipboard();
  },
  'edit.paste_smiles': () => {
    navigator.clipboard?.readText?.().then((smiles) => {
      if (smiles) {
        import('../api').then(({ smilesToMolecule }) => {
          smilesToMolecule(smiles).then((mol) => {
            if (mol) documentStore.stampMolecule(mol);
          });
        });
      }
    });
  },
  'edit.paste_name': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
  },
  'edit.paste_sequence': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-helm-sequence-builder'));
  },
  'edit.show_clipboard': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-clipboard-modal'));
  },
  'edit.clear_canvas': () => {
    documentStore.clearCurrentCanvas();
  },
};

export const EDIT_MENU_SLOT_ITEMS: MenuSlotContribution[] = (editMenuData as MenuSlotItemDef[]).map((item) => ({
  ...item,
  action: item.commandId ? EDIT_ACTIONS[item.commandId] : (item.id ? EDIT_ACTIONS[item.id] : undefined),
}));
