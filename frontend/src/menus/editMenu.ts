import { t } from '../i18n';
import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';
import { notificationService } from '../services/notificationService';

export const EDIT_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  {
    slot: 'Edit',
    id: 'edit.undo',
    commandId: 'edit.undo',
    label: 'Undo',
    shortcut: 'CmdOrCtrl+Z',
    order: 10,
    action: () => {
      documentStore.undo();
    },
  },
  {
    slot: 'Edit',
    id: 'edit.redo',
    commandId: 'edit.redo',
    label: 'Redo',
    shortcut: 'CmdOrCtrl+Shift+Z',
    order: 11,
    action: () => {
      documentStore.redo();
    },
  },
  {
    slot: 'Edit',
    id: 'edit.repeat',
    commandId: 'edit.repeat',
    label: 'Repeat Last Action',
    shortcut: 'CmdOrCtrl+Y',
    order: 12,
    action: () => {
      documentStore.repeatLastAction();
    },
  },
  {
    slot: 'Edit',
    id: 'edit_sep_undo',
    label: '',
    type: 'separator',
    order: 15,
  },
  {
    slot: 'Edit',
    id: 'edit.cut',
    commandId: 'edit.cut',
    label: 'Cut',
    shortcut: 'CmdOrCtrl+X',
    order: 20,
    action: () => {
      documentStore.deleteSelected();
    },
  },
  {
    slot: 'Edit',
    id: 'edit.copy',
    commandId: 'edit.copy',
    label: 'Copy',
    shortcut: 'CmdOrCtrl+C',
    order: 21,
    action: () => {
      documentStore.copyPngToClipboard();
    },
  },
  {
    slot: 'Edit',
    id: 'edit.paste',
    commandId: 'edit.paste',
    label: 'Paste',
    shortcut: 'CmdOrCtrl+V',
    order: 22,
    action: () => {
      navigator.clipboard?.readText?.().then((text) => {
        if (text) {
          window.dispatchEvent(new CustomEvent('chemdraw-smart-paste', { detail: text }));
        }
      }).catch(() => {});
    },
  },
  {
    slot: 'Edit',
    id: 'edit.clear',
    commandId: 'edit.clear',
    label: 'Clear Selection',
    shortcut: 'Delete',
    order: 23,
    action: () => {
      documentStore.deleteSelected();
    },
  },
  {
    slot: 'Edit',
    id: 'edit.select_all',
    commandId: 'edit.select_all',
    label: 'Select All',
    shortcut: 'CmdOrCtrl+A',
    order: 24,
    action: () => {
      documentStore.selectAll();
    },
  },
  {
    slot: 'Edit',
    id: 'edit.invert_selection',
    commandId: 'edit.invert_selection',
    label: 'Invert Selection',
    shortcut: 'CmdOrCtrl+Shift+I',
    order: 25,
    action: () => {
      documentStore.invertSelection();
    },
  },
  {
    slot: 'Edit',
    id: 'edit_sep_select',
    label: '',
    type: 'separator',
    order: 28,
  },
  // Copy As Submenu
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_smiles',
    commandId: 'edit.copy_smiles',
    label: 'Copy as SMILES String',
    shortcut: 'Alt+CmdOrCtrl+C',
    order: 30,
    action: () => {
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
  },
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_cdxml',
    commandId: 'edit.copy_cdxml',
    label: 'Copy as CDXML Text',
    shortcut: 'CmdOrCtrl+D',
    order: 31,
  },
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_mol',
    commandId: 'edit.copy_mol',
    label: 'Copy as MDL Molfile (V2000)',
    shortcut: 'Alt+Shift+CmdOrCtrl+O',
    order: 32,
  },
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_mol_v3000',
    commandId: 'edit.copy_mol_v3000',
    label: 'Copy as MDL Molfile (V3000)',
    shortcut: 'Alt+CmdOrCtrl+O',
    order: 33,
  },
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_svg',
    commandId: 'edit.copy_svg',
    label: 'Copy as SVG Code',
    order: 34,
  },
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_inchi',
    commandId: 'edit.copy_inchi',
    label: 'Copy as InChI Identifier',
    order: 35,
  },
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_inchikey',
    commandId: 'edit.copy_inchikey',
    label: 'Copy as InChIKey Standard Hash',
    order: 36,
  },
  {
    slot: 'Edit',
    path: ['Copy As'],
    id: 'edit.copy_png',
    commandId: 'edit.copy_png',
    label: 'Copy High-Res PNG Image to Clipboard',
    order: 37,
    action: () => {
      documentStore.copyPngToClipboard();
    },
  },
  {
    slot: 'Edit',
    id: 'edit_sep_copy_as',
    label: '',
    type: 'separator',
    order: 38,
  },
  // Paste Special Submenu
  {
    slot: 'Edit',
    path: ['Paste Special'],
    id: 'edit.paste_smiles',
    commandId: 'edit.paste_smiles',
    label: 'Paste SMILES Structure...',
    shortcut: 'Alt+CmdOrCtrl+P',
    order: 40,
    action: () => {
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
  },
  {
    slot: 'Edit',
    path: ['Paste Special'],
    id: 'edit.paste_name',
    commandId: 'edit.paste_name',
    label: 'Paste Name as Structure...',
    order: 41,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
    },
  },
  {
    slot: 'Edit',
    path: ['Paste Special'],
    id: 'edit.paste_inchi',
    commandId: 'edit.paste_inchi',
    label: 'Paste InChI Structure...',
    order: 42,
  },
  {
    slot: 'Edit',
    path: ['Paste Special'],
    id: 'edit.paste_mol',
    commandId: 'edit.paste_mol',
    label: 'Paste MDL Molfile (V2000/V3000)...',
    shortcut: 'Alt+Shift+CmdOrCtrl+P',
    order: 43,
  },
  {
    slot: 'Edit',
    path: ['Paste Special'],
    id: 'edit.paste_cdxml',
    commandId: 'edit.paste_cdxml',
    label: 'Paste CDXML Text...',
    order: 44,
  },
  {
    slot: 'Edit',
    path: ['Paste Special'],
    id: 'edit.paste_sequence',
    commandId: 'edit.paste_sequence',
    label: 'Paste Biopolymer Sequence...',
    order: 45,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-helm-sequence-builder'));
    },
  },
  {
    slot: 'Edit',
    id: 'edit_sep_clipboard',
    label: '',
    type: 'separator',
    order: 48,
  },
  {
    slot: 'Edit',
    id: 'edit.show_clipboard',
    commandId: 'edit.show_clipboard',
    label: 'Show Clipboard Viewer...',
    order: 50,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-clipboard-modal'));
    },
  },
  {
    slot: 'Edit',
    id: 'edit.clear_canvas',
    commandId: 'edit.clear_canvas',
    label: 'Clear Entire Canvas',
    order: 60,
    action: () => {
      documentStore.clearCurrentCanvas();
    },
  },
];
