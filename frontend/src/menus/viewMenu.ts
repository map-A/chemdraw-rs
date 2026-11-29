import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { documentStore } from '../store/documentStore';
import viewMenuData from './data/viewMenu.json';

const VIEW_ACTIONS: Record<string, () => void | Promise<void>> = {
  'view.toggle_crosshair': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-toggle-crosshair'));
  },
  'view.toggle_rulers': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-toggle-ruler'));
  },
  'view.toggle_grid': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-toggle-grid'));
  },
  'view.snap_to_grid': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-toggle-snapping'));
  },
  'view.actual_size': () => {
    documentStore.setPanZoom([0, 0], 1.0);
  },
  'view.fit_screen': () => {
    documentStore.fitToScreen();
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
  'view.window_analysis': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-analysis-window'));
  },
  'view.window_properties': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-chemical-properties'));
  },
  'view.window_info': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-info-window'));
  },
  'view.window_periodic_table': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
  },
  'view.window_font_manager': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-font-manager'));
  },
  'view.window_color_palette': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-color-manager'));
  },
  'view.toggle_splitter': () => {
    window.dispatchEvent(new CustomEvent('chemdraw-toggle-splitter'));
  },
};

export const VIEW_MENU_SLOT_ITEMS: MenuSlotContribution[] = (viewMenuData as MenuSlotItemDef[]).map((item) => ({
  ...item,
  action: item.commandId ? VIEW_ACTIONS[item.commandId] : (item.id ? VIEW_ACTIONS[item.id] : undefined),
}));
