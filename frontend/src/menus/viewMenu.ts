import type { MenuSlotContribution } from './types';
import { documentStore } from '../store/documentStore';

export const VIEW_MENU_SLOT_ITEMS: MenuSlotContribution[] = [
  // Guides & Rulers Submenu
  {
    slot: 'View',
    path: ['Guides & Rulers'],
    id: 'view.toggle_crosshair',
    commandId: 'view.toggle_crosshair',
    label: '+ Crosshair',
    shortcut: 'Alt+CmdOrCtrl+X',
    order: 1,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-crosshair'));
    },
  },
  {
    slot: 'View',
    path: ['Guides & Rulers'],
    id: 'view.toggle_rulers',
    commandId: 'view.toggle_rulers',
    label: '📏 Rulers',
    shortcut: 'Alt+CmdOrCtrl+R',
    order: 2,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-ruler'));
    },
  },
  {
    slot: 'View',
    path: ['Guides & Rulers'],
    id: 'view.toggle_grid',
    commandId: 'view.toggle_grid',
    label: '📐 Toggle CAD Grid',
    shortcut: "CmdOrCtrl+'",
    order: 3,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-grid'));
    },
  },
  {
    slot: 'View',
    path: ['Guides & Rulers'],
    id: 'view_sep_guides',
    label: '',
    type: 'separator',
    order: 5,
  },
  {
    slot: 'View',
    path: ['Guides & Rulers'],
    id: 'view.snap_to_grid',
    commandId: 'view.snap_to_grid',
    label: '🧲 Snap to Grid',
    order: 6,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-snapping'));
    },
  },
  {
    slot: 'View',
    path: ['Guides & Rulers'],
    id: 'view.snap_to_guide',
    commandId: 'view.snap_to_guide',
    label: '🧲 Snap to Guides',
    order: 7,
  },

  // Zoom Submenu
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.actual_size',
    commandId: 'view.actual_size',
    label: '1:1 Actual Size (100%)',
    shortcut: 'CmdOrCtrl+0',
    order: 10,
    action: () => {
      documentStore.setPanZoom([0, 0], 1.0);
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.fit_screen',
    commandId: 'view.fit_screen',
    label: '🖼️ Fit Document to Window',
    shortcut: 'CmdOrCtrl+9',
    order: 11,
    action: () => {
      documentStore.fitToScreen();
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.zoom_in',
    commandId: 'view.zoom_in',
    label: '🔍 Zoom In',
    shortcut: 'CmdOrCtrl+=',
    order: 12,
    action: () => {
      documentStore.setPanZoom(
        documentStore.pan,
        Math.min(documentStore.zoom * 1.2, 5.0),
        documentStore.activeDocId
      );
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.zoom_out',
    commandId: 'view.zoom_out',
    label: '🔍 Zoom Out',
    shortcut: 'CmdOrCtrl+-',
    order: 13,
    action: () => {
      documentStore.setPanZoom(
        documentStore.pan,
        Math.max(documentStore.zoom / 1.2, 0.2),
        documentStore.activeDocId
      );
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view_sep_zoom',
    label: '',
    type: 'separator',
    order: 15,
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.zoom_25',
    commandId: 'view.zoom_25',
    label: '25%',
    order: 17,
    action: () => {
      documentStore.setPanZoom(documentStore.pan, 0.25, documentStore.activeDocId);
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.zoom_50',
    commandId: 'view.zoom_50',
    label: '50%',
    order: 18,
    action: () => {
      documentStore.setPanZoom(documentStore.pan, 0.5, documentStore.activeDocId);
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.zoom_100',
    commandId: 'view.zoom_100',
    label: '100%',
    order: 20,
    action: () => {
      documentStore.setPanZoom(documentStore.pan, 1.0, documentStore.activeDocId);
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.zoom_200',
    commandId: 'view.zoom_200',
    label: '200%',
    order: 22,
    action: () => {
      documentStore.setPanZoom(documentStore.pan, 2.0, documentStore.activeDocId);
    },
  },
  {
    slot: 'View',
    path: ['Zoom'],
    id: 'view.custom_zoom',
    commandId: 'view.custom_zoom',
    label: 'Custom Zoom...',
    order: 27,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
    },
  },

  // View Features
  {
    slot: 'View',
    id: 'view_sep_panels',
    label: '',
    type: 'separator',
    order: 30,
  },
  {
    slot: 'View',
    id: 'view.toggle_splitter',
    commandId: 'view.toggle_splitter',
    label: 'Toggle Splitter View',
    order: 31,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-splitter'));
    },
  },
  {
    slot: 'View',
    id: 'view.toggle_warnings',
    commandId: 'view.toggle_warnings',
    label: 'Highlight Chemical Valence Warnings',
    order: 32,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-warnings'));
    },
  },

  // Windows Submenu
  {
    slot: 'View',
    path: ['Windows'],
    id: 'view.analysis_window',
    commandId: 'view.analysis_window',
    label: '🔬 Structure Analysis Window...',
    order: 40,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-analysis-window'));
    },
  },
  {
    slot: 'View',
    path: ['Windows'],
    id: 'view.properties_window',
    commandId: 'view.properties_window',
    label: '📊 Chemical Properties Window...',
    order: 41,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-chemical-properties'));
    },
  },
  {
    slot: 'View',
    path: ['Windows'],
    id: 'view.info_window',
    commandId: 'view.info_window',
    label: '📐 Geometry & Info Window...',
    order: 42,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-info-window'));
    },
  },
  {
    slot: 'View',
    path: ['Windows'],
    id: 'view.periodic_table',
    commandId: 'view.periodic_table',
    label: '⚛️ Periodic Table of Elements...',
    order: 43,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
    },
  },
  {
    slot: 'View',
    path: ['Windows'],
    id: 'view.open_font_manager',
    commandId: 'view.open_font_manager',
    label: '🔤 Font Manager...',
    order: 44,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-font-manager'));
    },
  },
  {
    slot: 'View',
    path: ['Windows'],
    id: 'view.open_color_manager',
    commandId: 'view.open_color_manager',
    label: '🎨 Color Palette & Themes...',
    order: 45,
    action: () => {
      window.dispatchEvent(new CustomEvent('chemdraw-open-color-manager'));
    },
  }
];
