import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';

export const EDIT_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  {
    slot: 'Edit',
    id: 'edit.undo',
    commandId: 'edit.undo',
    label: '撤销 (Undo)',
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
    label: '重做 (Redo)',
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
    label: '重复上一步操作 (Repeat Last Action)',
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
    label: '剪切选区 (Cut)',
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
    label: '复制选区 (Copy)',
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
    label: '粘贴 (Paste)',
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
    label: '清除所选图元 (Clear Selection)',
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
    label: '全选所有图元 (Select All)',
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
    label: '反向选择 (Invert Selection)',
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
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_smiles',
    commandId: 'edit.copy_smiles',
    label: '复制为 SMILES 字符串',
    shortcut: 'Alt+CmdOrCtrl+C',
    order: 30,
    action: () => {
      import('../api').then(({ moleculeToSmiles }) => {
        moleculeToSmiles(documentStore.molecule).then((smiles) => {
          if (smiles) {
            navigator.clipboard?.writeText(smiles);
            window.dispatchEvent(
              new CustomEvent('chemdraw-notification', { detail: { message: `已复制 SMILES: ${smiles}`, type: 'success' } })
            );
          }
        });
      });
    },
  },
  {
    slot: 'Edit',
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_cdxml',
    commandId: 'edit.copy_cdxml',
    label: '复制为 CDXML 交换文本',
    shortcut: 'CmdOrCtrl+D',
    order: 31,
  },
  {
    slot: 'Edit',
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_mol',
    commandId: 'edit.copy_mol',
    label: '复制为 MDL Molfile (V2000)',
    shortcut: 'Alt+Shift+CmdOrCtrl+O',
    order: 32,
  },
  {
    slot: 'Edit',
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_mol_v3000',
    commandId: 'edit.copy_mol_v3000',
    label: '复制为 MDL Molfile (V3000)',
    shortcut: 'Alt+CmdOrCtrl+O',
    order: 33,
  },
  {
    slot: 'Edit',
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_svg',
    commandId: 'edit.copy_svg',
    label: '复制为 SVG 矢量代码',
    order: 34,
  },
  {
    slot: 'Edit',
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_inchi',
    commandId: 'edit.copy_inchi',
    label: '复制为 InChI 标识符',
    order: 35,
  },
  {
    slot: 'Edit',
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_inchikey',
    commandId: 'edit.copy_inchikey',
    label: '复制为 InChIKey 标准哈希',
    order: 36,
  },
  {
    slot: 'Edit',
    path: ['高级复制 (Copy As)'],
    id: 'edit.copy_png',
    commandId: 'edit.copy_png',
    label: '复制为高清 PNG 图像到剪贴板',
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
    path: ['特殊粘贴 (Paste Special)'],
    id: 'edit.paste_smiles',
    commandId: 'edit.paste_smiles',
    label: '粘贴 SMILES 结构...',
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
    path: ['特殊粘贴 (Paste Special)'],
    id: 'edit.paste_name',
    commandId: 'edit.paste_name',
    label: '粘贴品名转结构 (Name as Structure)...',
    order: 41,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
    },
  },
  {
    slot: 'Edit',
    path: ['特殊粘贴 (Paste Special)'],
    id: 'edit.paste_inchi',
    commandId: 'edit.paste_inchi',
    label: '粘贴 InChI 结构...',
    order: 42,
  },
  {
    slot: 'Edit',
    path: ['特殊粘贴 (Paste Special)'],
    id: 'edit.paste_mol',
    commandId: 'edit.paste_mol',
    label: '粘贴 MDL Molfile (V2000/V3000)...',
    shortcut: 'Alt+Shift+CmdOrCtrl+P',
    order: 43,
  },
  {
    slot: 'Edit',
    path: ['特殊粘贴 (Paste Special)'],
    id: 'edit.paste_cdxml',
    commandId: 'edit.paste_cdxml',
    label: '粘贴 CDXML 文本...',
    order: 44,
  },
  {
    slot: 'Edit',
    path: ['特殊粘贴 (Paste Special)'],
    id: 'edit.paste_sequence',
    commandId: 'edit.paste_sequence',
    label: '粘贴生物多肽/核酸序列 (Sequence)...',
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
    label: '显示剪贴板监视器 (Show Clipboard)...',
    order: 50,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-clipboard-modal'));
    },
  },
  {
    slot: 'Edit',
    id: 'edit.clear_canvas',
    commandId: 'edit.clear_canvas',
    label: '清空整张画布 (Clear Entire Canvas)',
    order: 60,
    action: () => {
      documentStore.clearCurrentCanvas();
    },
  },
];
