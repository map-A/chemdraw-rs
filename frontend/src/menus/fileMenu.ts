import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { documentStore } from '../store/documentStore';
import { workbenchLayoutStore } from '../store/workbenchLayoutStore';
import fileMenuData from './data/fileMenu.json';

const FILE_ACTIONS: Record<string, () => void | Promise<void>> = {
  'file.new': () => {
    const id = documentStore.createNewDocument();
    workbenchLayoutStore.openDocument(id);
  },
  'file.new_markdown': () => {
    const id = documentStore.createNewDocument('markdown');
    workbenchLayoutStore.openDocument(id);
  },
  'file.open': () => {
    documentStore.openFileDialog();
  },
  'file.open_folder': () => {
    documentStore.openFolderDialog();
  },
  'file.save': () => {
    if (documentStore.activeDoc?.filePath) {
      documentStore.saveCurrentFile();
    } else {
      documentStore.saveCurrentFileAs();
    }
  },
  'file.save_as': () => {
    documentStore.saveCurrentFileAs();
  },
  'file.save_all': () => {
    documentStore.saveAllDocuments();
  },
  'file.revert': () => {
    documentStore.revertToInitial();
  },
  'file.export_png': () => {
    documentStore.exportAndSave('png');
  },
  'file.export_svg': () => {
    documentStore.exportAndSave('svg');
  },
  'file.export_pdf': () => {
    documentStore.exportAndSave('pdf');
  },
  'file.export_cdxml': () => {
    documentStore.exportAndSave('cdxml');
  },
  'file.export_cdx': () => {
    documentStore.exportAndSave('cdx');
  },
  'file.export_mol': () => {
    documentStore.exportAndSave('mol');
  },
  'file.export_xcdx': () => {
    documentStore.exportAndSave('xcdx');
  },
  'file.page_setup': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
  },
  'file.document_settings': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'));
  },
  'file.document_properties': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-document-properties'));
  },
  'file.document_annotations': () => {
    documentStore.clearAnnotations();
  },
  'file.print': () => {
    window.print();
  },
  'file.close_editor': () => {
    const activeId = documentStore.activeDocId;
    if (activeId && documentStore.documents.has(activeId)) {
      documentStore.closeDocument(activeId);
      workbenchLayoutStore.closeDocument(activeId);
    }
  },
  'file.close_workspace': () => {
    void documentStore.closeWorkspace();
  },
};

export const FILE_MENU_SLOT_ITEMS: MenuSlotContribution[] = (fileMenuData as MenuSlotItemDef[]).map((item) => ({
  ...item,
  action: item.commandId ? FILE_ACTIONS[item.commandId] : (item.id ? FILE_ACTIONS[item.id] : undefined),
}));
