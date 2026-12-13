import { ChemScriptPanel } from './ui/ChemScriptPanel';
export { ChemScriptPanel };
export * from './engine/hostBridge';
export * from './engine/pythonRunner';

interface HostPluginWindow extends Window {
  __CHEMDRAW_FEATURE_REGISTRY__?: {
    registerPanel?: (id: string, comp: typeof ChemScriptPanel) => void;
  };
}

// Automatic runtime hook for ChemDraw-RS Host Environment
if (typeof window !== 'undefined') {
  const featRegistry = (window as HostPluginWindow).__CHEMDRAW_FEATURE_REGISTRY__;
  if (featRegistry && typeof featRegistry.registerPanel === 'function') {
    featRegistry.registerPanel('chemscript', ChemScriptPanel);
  }

  // Register command/shortcut listener
  window.addEventListener('chemdraw-toggle-chemscript', () => {
    window.dispatchEvent(
      new CustomEvent('chemdraw-focus-panel', { detail: 'chemscript' })
    );
  });
}

// Standard plugin UI contract (Bottom panel view)
export const views = {
  chemscript: ChemScriptPanel,
};

export default {
  id: 'chemdraw.plugin.chemscript',
  views,
};
