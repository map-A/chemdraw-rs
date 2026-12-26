import { workbenchLayoutStore } from '../../store/workbenchLayoutStore';

export type InspectorSectionTarget =
  | 'analysis'
  | 'properties'
  | 'geometry'
  | 'font'
  | 'color'
  | 'nmr'
  | 'diagnostics'
  | 'naming'
  | 'structure_props';

export interface InspectorFocusRequest {
  target: InspectorSectionTarget;
  nucleus?: '1H' | '13C';
  prefillText?: string;
}

export const INSPECTOR_FOCUS_EVENT = 'chemdraw-focus-inspector-section';

/**
 * Ensures the right-hand Inspector sidebar is open & focused, then notifies
 * InspectorPanel and its sub-panes to switch to the requested fused section.
 */
export function focusInspectorSection(
  target: InspectorSectionTarget,
  options?: { nucleus?: '1H' | '13C'; prefillText?: string }
): void {
  if (!workbenchLayoutStore.secondarySidebarVisible) {
    workbenchLayoutStore.toggleSecondarySidebar(true);
  }
  workbenchLayoutStore.focusView('inspector');
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<InspectorFocusRequest>(INSPECTOR_FOCUS_EVENT, {
        detail: {
          target,
          nucleus: options?.nucleus,
          prefillText: options?.prefillText,
        },
      })
    );
  }
}
