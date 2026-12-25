import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { documentStore } from '../store/documentStore';
import { toolboxStore } from '../store/toolboxStore';
import { workbenchLayoutStore } from '../store/workbenchLayoutStore';
import { focusInspectorSection } from '../components/inspector';
import viewMenuData from './data/viewMenu.json';

export const VIEW_ACTIONS: Record<string, () => void | Promise<void>> = {
  'view.split_right': () => {
    workbenchLayoutStore.splitEditor('right');
  },
  'view.split_down': () => {
    workbenchLayoutStore.splitEditor('down');
  },
  'view.split_left': () => {
    workbenchLayoutStore.splitEditor('left');
  },
  'view.split_up': () => {
    workbenchLayoutStore.splitEditor('up');
  },
  'view.layout_single': () => {
    workbenchLayoutStore.applyEditorGridLayout('single');
  },
  'view.layout_two_columns': () => {
    workbenchLayoutStore.applyEditorGridLayout('two_columns');
  },
  'view.layout_two_rows': () => {
    workbenchLayoutStore.applyEditorGridLayout('two_rows');
  },
  'view.layout_grid_2x2': () => {
    workbenchLayoutStore.applyEditorGridLayout('grid_2x2');
  },
  'view.reset_split_ratios': () => {
    workbenchLayoutStore.resetEditorSplitRatios();
  },
  'view.toggle_splitter': () => {
    workbenchLayoutStore.splitEditor('right');
  },
  'view.toggle_inspector': () => {
    workbenchLayoutStore.toggleSecondarySidebar();
  },
  // Programmatic & shortcut compatibility handlers (UI relocated to Quick CAD Bar & StatusBar)
  'view.toggle_crosshair': () => {
    toolboxStore.toggleCrosshair();
  },
  'view.toggle_rulers': () => {
    toolboxStore.toggleRuler();
  },
  'view.toggle_grid': () => {
    toolboxStore.toggleGrid();
  },
  'view.snap_to_grid': () => {
    toolboxStore.toggleSnapToGrid();
  },
  'view.snap_to_guide': () => {
    toolboxStore.toggleSnapToGuide();
  },
  'view.actual_size': () => {
    documentStore.setPanZoom([0, 0], 1.0, documentStore.activeDocId);
  },
  'view.fit_screen': () => {
    void documentStore.fitToScreen(documentStore.activeDocId);
  },
  'view.zoom_in': () => {
    documentStore.setPanZoom(
      documentStore.pan,
      Math.min(documentStore.zoom * 1.25, 10.0),
      documentStore.activeDocId
    );
  },
  'view.zoom_out': () => {
    documentStore.setPanZoom(
      documentStore.pan,
      Math.max(documentStore.zoom / 1.25, 0.1),
      documentStore.activeDocId
    );
  },
  'view.zoom_25': () => {
    documentStore.setPanZoom(documentStore.pan, 0.25, documentStore.activeDocId);
  },
  'view.zoom_50': () => {
    documentStore.setPanZoom(documentStore.pan, 0.5, documentStore.activeDocId);
  },
  'view.zoom_100': () => {
    documentStore.setPanZoom(documentStore.pan, 1.0, documentStore.activeDocId);
  },
  'view.zoom_200': () => {
    documentStore.setPanZoom(documentStore.pan, 2.0, documentStore.activeDocId);
  },
  'view.zoom_custom': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
  },
  'view.custom_zoom': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
  },
  'view.window_analysis': () => {
    focusInspectorSection('analysis');
  },
  'view.window_properties': () => {
    focusInspectorSection('properties');
  },
  'view.window_info': () => {
    focusInspectorSection('geometry');
  },
  'view.window_periodic_table': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
  },
  'view.window_font_manager': () => {
    focusInspectorSection('font');
  },
  'view.window_color_palette': () => {
    focusInspectorSection('color');
  },
};

export const VIEW_MENU_SLOT_ITEMS: MenuSlotContribution[] = (
  viewMenuData as MenuSlotItemDef[]
).map((item) => ({
  ...item,
  action: item.commandId
    ? VIEW_ACTIONS[item.commandId]
    : item.id
    ? VIEW_ACTIONS[item.id]
    : undefined,
}));
