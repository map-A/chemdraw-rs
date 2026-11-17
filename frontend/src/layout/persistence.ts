/**
 * ChemDraw-RS Layout Persistence Engine
 * Aligned with GPUI layout engine (chem-bridge/chemdraw-gpui/src/layout/persistence.rs).
 */

import type { SerializedDockLayout } from './types';

const LAYOUT_STORAGE_KEY = 'chemdraw:dock_layout:v1';

export function saveLayoutToStorage(layout: SerializedDockLayout): void {
  try {
    const raw = JSON.stringify(layout);
    localStorage.setItem(LAYOUT_STORAGE_KEY, raw);
  } catch {
    // Silently handle quota / private browsing errors
  }
}

export function loadLayoutFromStorage(): SerializedDockLayout | null {
  try {
    const raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SerializedDockLayout;
    if (parsed && typeof parsed.version === 'number') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearLayoutStorage(): void {
  try {
    localStorage.removeItem(LAYOUT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
