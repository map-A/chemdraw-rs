import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';
import { workbenchLayoutStore } from '../store/workbenchLayoutStore';

export const FILE_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  {
    slot: 'File',
    id: 'file.new',
    commandId: 'file.new',
    label: 'New Document',
    shortcut: 'CmdOrCtrl+N',
    order: 10,
    action: () => {
      const id = documentStore.createNewDocument();
      workbenchLayoutStore.openDocument(id);
    },
  },
  {
    slot: 'File',
    id: 'file.new_markdown',
    commandId: 'file.new_markdown',
    label: 'New Markdown Note',
    shortcut: 'CmdOrCtrl+Shift+N',
    order: 10.5,
    action: () => {
      const id = documentStore.createNewDocument('markdown');
      workbenchLayoutStore.openDocument(id);
    },
  },
  {
    slot: 'File',
    id: 'file.open',
    commandId: 'file.open',
    label: 'Open File...',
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
    label: 'Open Folder...',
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
    label: 'Save Document',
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
    label: 'Save As...',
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
    label: 'Save All',
    order: 22,
    action: () => {
      documentStore.saveAllDocuments();
    },
  },
  {
    slot: 'File',
    id: 'file.revert',
    commandId: 'file.revert',
    label: 'Revert to Saved',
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
    path: ['Export As'],
    id: 'file.export_png',
    commandId: 'file.export_png',
    label: 'High-Res PNG Image...',
    order: 30,
    action: () => {
      documentStore.exportAndSave('png');
    },
  },
  {
    slot: 'File',
    path: ['Export As'],
    id: 'file.export_svg',
    commandId: 'file.export_svg',
    label: 'Scalable Vector Graphics (SVG)...',
    order: 31,
    action: () => {
      documentStore.exportAndSave('svg');
    },
  },
  {
    slot: 'File',
    path: ['Export As'],
    id: 'file.export_pdf',
    commandId: 'file.export_pdf',
    label: 'PDF Document...',
    order: 32,
    action: () => {
      documentStore.exportAndSave('pdf');
    },
  },
  {
    slot: 'File',
    path: ['Export As'],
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
    path: ['Export As'],
    id: 'file.export_cdx',
    commandId: 'file.export_cdx',
    label: 'ChemDraw Binary (CDX)...',
    order: 34,
    action: () => {
      documentStore.exportAndSave('cdx');
    },
  },
  {
    slot: 'File',
    path: ['Export As'],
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
    path: ['Export As'],
    id: 'file.export_xcdx',
    commandId: 'file.export_xcdx',
    label: 'Modern Chemical Archive (XCDX)...',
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
    label: 'Page Setup...',
    order: 41,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
    },
  },
  {
    slot: 'File',
    id: 'file.document_settings',
    commandId: 'file.document_settings',
    label: 'Document Settings...',
    order: 42,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'));
    },
  },
  {
    slot: 'File',
    id: 'file.document_properties',
    commandId: 'file.document_properties',
    label: 'Document Properties & Metadata...',
    order: 43,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-document-properties'));
    },
  },
  {
    slot: 'File',
    id: 'file.document_annotations',
    commandId: 'file.document_annotations',
    label: 'Clear Chemical Annotations',
    order: 44,
    action: () => {
      documentStore.clearAnnotations();
    },
  },
  {
    slot: 'File',
    id: 'file.print',
    commandId: 'file.print',
    label: 'Print Document...',
    shortcut: 'CmdOrCtrl+P',
    order: 45,
    action: () => {
      window.print();
    },
  },
];
