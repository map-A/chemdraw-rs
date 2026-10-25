import { useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';
import { executeWasmAction } from './wasmDispatcher';
import { toolboxStore } from '../store/toolboxStore';
import { syncMenuChecked, isTauri } from '../api';

let hasRegisteredListener = false;
let lastProcessedAction = '';
let lastProcessedTime = 0;

/**
 * Native macOS/Desktop Top Menu Bar Bridge to Wasm Sandbox Microkernel.
 * Intercepts Tauri `menu-event` and dispatches actions to Wasm plugin microkernel.
 */
export function useNativeMenuBridge() {
  useEffect(() => {
    if (!isTauri) return;

    // Sync initial checkmarks with native top menu bar
    const syncInitial = () => {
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

        // UI Toolbar toggle commands
        if (action.startsWith('toggle_toolbar_')) {
          const tbId = action.replace('toggle_toolbar_', '');
          toolboxStore.toggleToolbar(tbId);
          return;
        }

        // Direct dispatch to Wasm Sandbox Microkernel
        await executeWasmAction(action).catch((err) => {
          console.warn(`[NativeMenuBridge] Action "${action}" unhandled:`, err);
        });
      });
    }

    return () => {
      clearTimeout(t);
    };
  }, []);
}
