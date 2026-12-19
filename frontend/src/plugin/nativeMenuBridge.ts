import { useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';
import { toolboxStore } from '../store/toolboxStore';
import { menuRegistry } from './menuRegistry';
import { syncMenuChecked, isTauri } from '../api';

let hasRegisteredListener = false;
let lastProcessedAction = '';
let lastProcessedTime = 0;

/**
 * Native macOS/Desktop Top Menu Bar Bridge to Menu Slot Microkernel.
 * Intercepts Tauri `menu-event` and routes commands through MenuRegistry.
 */
export function useNativeMenuBridge() {
  useEffect(() => {
    if (!isTauri) return;

    // Load Wasm plugin contributions asynchronously then sync
    menuRegistry.loadWasmContributions().catch(() => {});

    // Sync initial checkmarks with native top menu bar
    const syncInitial = () => {
      menuRegistry.syncNativeMenuTree();
      syncMenuChecked('toggle_activity_bar', toolboxStore.activityBarVisible);
      syncMenuChecked('toggle_status_bar', toolboxStore.statusBarVisible);
      syncMenuChecked('toggle_sidebar', true);
      syncMenuChecked('toggle_inspector', false);
      syncMenuChecked('toggle_panel', false);

      for (const [id, cfg] of Object.entries(toolboxStore.toolbars)) {
        syncMenuChecked(`toggle_toolbar_${id}`, cfg.visible);
      }
    };
    syncInitial();
    const t = setTimeout(syncInitial, 350);

    // Register native menu listener singleton
    if (!hasRegisteredListener) {
      hasRegisteredListener = true;
      listen<any>('menu-event', async (event) => {
        const payload = event.payload;
        const action =
          typeof payload === 'string'
            ? payload
            : payload?.id || payload?.[0] || String(payload);

        // Anti-debounce protection
        const now = Date.now();
        if (action === lastProcessedAction && now - lastProcessedTime < 250) {
          return;
        }
        lastProcessedAction = action;
        lastProcessedTime = now;

        // Open recent workspace or file directly
        if (action.startsWith('open_workspace:')) {
          const wsPath = action.replace('open_workspace:', '');
          const { documentStore } = await import('../store');
          await documentStore.loadWorkspace(wsPath);
          return;
        }
        if (action.startsWith('open_file:')) {
          const filePath = action.replace('open_file:', '');
          const { documentStore } = await import('../store');
          await documentStore.openWorkspaceFile(filePath, { preview: false });
          return;
        }

        // Template category selection from View -> Templates sub-menu
        const TEMPLATE_CATEGORY_MAP: Record<string, string> = {
          template_aromatics: 'Aromatics',
          template_amino_acids: 'Amino Acids',
          template_anatomy: 'Anatomy',
          template_bicyclics: 'Bicyclics',
          template_bio_instruments: 'Bio Instruments',
          template_conformers: 'Conformers',
          template_cycloalkanes: 'Cycloalkanes',
          template_dna_rna: 'DNA Templates',
          template_functional_groups: 'Functional Groups',
          template_hexoses: 'Hexoses',
          template_nanotubes: 'Nanotubes',
          template_polyhedra: 'Polyhedra',
          template_supramolecules: 'Supramolecules',
        };

        if (action in TEMPLATE_CATEGORY_MAP) {
          const targetCat = TEMPLATE_CATEGORY_MAP[action];
          window.dispatchEvent(
            new CustomEvent('chemdraw-select-template-category', { detail: targetCat })
          );
          for (const [id, c] of Object.entries(TEMPLATE_CATEGORY_MAP)) {
            syncMenuChecked(id, c === targetCat);
          }
          return;
        }

        // Dispatch via central MenuRegistry
        await menuRegistry.dispatchCommand(action).catch((err) => {
          console.warn(`[NativeMenuBridge] Action "${action}" unhandled:`, err);
        });
      });
    }

    // Listen for language switch to re-sync native menu tree
    const handleLocaleChanged = () => {
      syncInitial();
    };
    window.addEventListener('chemdraw-locale-changed', handleLocaleChanged);

    return () => {
      clearTimeout(t);
      window.removeEventListener('chemdraw-locale-changed', handleLocaleChanged);
    };
  }, []);
}
