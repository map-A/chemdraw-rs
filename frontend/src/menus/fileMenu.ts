import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';

export const FILE_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  {
    slot: 'File',
    id: 'file.new',
    commandId: 'file.new',
    label: '新建画稿 (New Document)',
    shortcut: 'CmdOrCtrl+N',
    order: 10,
    action: () => {
      documentStore.createNewDocument();
    },
  },
  {
    slot: 'File',
    id: 'file.open',
    commandId: 'file.open',
    label: '打开文件 (Open File)...',
    shortcut: 'CmdOrCtrl+O',
    order: 11,
    action: () => {
      documentStore.openFileDialog();
    },
  },
  {
    slot: 'File',
    id: 'file.open_folder',
    commandId: 'file.open_folder',
    label: '打开文件夹 (Open Folder)...',
    shortcut: 'CmdOrCtrl+Shift+O',
    order: 12,
    action: () => {
      documentStore.openFolderDialog();
    },
  },
  {
    slot: 'File',
    id: 'file_sep_open',
    label: '',
    type: 'separator',
    order: 19,
  },
  {
    slot: 'File',
    id: 'file.save',
    commandId: 'file.save',
    label: '保存画稿 (Save)',
    shortcut: 'CmdOrCtrl+S',
    order: 20,
    action: () => {
      if (documentStore.activeDoc?.filePath) {
        documentStore.saveCurrentFile();
      } else {
        documentStore.saveCurrentFileAs();
      }
    },
  },
  {
    slot: 'File',
    id: 'file.save_as',
    commandId: 'file.save_as',
    label: '另存为 (Save As)...',
    shortcut: 'CmdOrCtrl+Shift+S',
    order: 21,
    action: () => {
      documentStore.saveCurrentFileAs();
    },
  },
  {
    slot: 'File',
    id: 'file.save_all',
    commandId: 'file.save_all',
    label: '全部保存 (Save All)',
    order: 22,
    action: () => {
      documentStore.saveAllDocuments();
    },
  },
  {
    slot: 'File',
    id: 'file.revert',
    commandId: 'file.revert',
    label: '还原至初始状态 (Revert)',
    order: 23,
    action: () => {
      documentStore.revertToInitial();
    },
  },
  {
    slot: 'File',
    id: 'file_sep_save',
    label: '',
    type: 'separator',
    order: 25,
  },
  // Export Submenu
  {
    slot: 'File',
    path: ['导出画卷与格式转换 (Export As)'],
    id: 'file.export_png',
    commandId: 'file.export_png',
    label: '高清位图图像 (PNG)...',
    order: 30,
    action: () => {
      documentStore.exportAndSave('png');
    },
  },
  {
    slot: 'File',
    path: ['导出画卷与格式转换 (Export As)'],
    id: 'file.export_svg',
    commandId: 'file.export_svg',
    label: 'SVG 矢量代码 (SVG)...',
    order: 31,
    action: () => {
      documentStore.exportAndSave('svg');
    },
  },
  {
    slot: 'File',
    path: ['导出画卷与格式转换 (Export As)'],
    id: 'file.export_pdf',
    commandId: 'file.export_pdf',
    label: 'PDF 矢量出版物 (PDF)...',
    order: 32,
    action: () => {
      documentStore.exportAndSave('pdf');
    },
  },
  {
    slot: 'File',
    path: ['导出画卷与格式转换 (Export As)'],
    id: 'file.export_cdxml',
    commandId: 'file.export_cdxml',
    label: 'ChemDraw XML (CDXML)...',
    order: 33,
    action: () => {
      documentStore.exportAndSave('cdxml');
    },
  },
  {
    slot: 'File',
    path: ['导出画卷与格式转换 (Export As)'],
    id: 'file.export_cdx',
    commandId: 'file.export_cdx',
    label: 'ChemDraw 二进制 (CDX)...',
    order: 34,
    action: () => {
      documentStore.exportAndSave('cdx');
    },
  },
  {
    slot: 'File',
    path: ['导出画卷与格式转换 (Export As)'],
    id: 'file.export_mol',
    commandId: 'file.export_mol',
    label: 'MDL Molfile (V2000/V3000)...',
    order: 35,
    action: () => {
      documentStore.exportAndSave('mol');
    },
  },
  {
    slot: 'File',
    path: ['导出画卷与格式转换 (Export As)'],
    id: 'file.export_xcdx',
    commandId: 'file.export_xcdx',
    label: '现代化学压缩包 (XCDX)...',
    order: 36,
    action: () => {
      documentStore.exportAndSave('xcdx');
    },
  },
  {
    slot: 'File',
    id: 'file_sep_export',
    label: '',
    type: 'separator',
    order: 40,
  },
  {
    slot: 'File',
    id: 'file.page_setup',
    commandId: 'file.page_setup',
    label: '页面排版与打印尺寸 (Page Setup)...',
    order: 41,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
    },
  },
  {
    slot: 'File',
    id: 'file.document_settings',
    commandId: 'file.document_settings',
    label: '文档显示设置 (Document Settings)...',
    order: 42,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'));
    },
  },
  {
    slot: 'File',
    id: 'file.document_properties',
    commandId: 'file.document_properties',
    label: '文档属性与元数据 (Document Properties)...',
    order: 43,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-document-properties'));
    },
  },
  {
    slot: 'File',
    id: 'file.document_annotations',
    commandId: 'file.document_annotations',
    label: '清除化学属性标注 (Clear Annotations)',
    order: 44,
    action: () => {
      documentStore.clearAnnotations();
    },
  },
  {
    slot: 'File',
    id: 'file.print',
    commandId: 'file.print',
    label: '打印画稿 (Print)...',
    shortcut: 'CmdOrCtrl+P',
    order: 45,
    action: () => {
      window.print();
    },
  },
];
