import { AICopilotToolbar } from './ui/AICopilotToolbar';
import { CopilotSettingsModal } from './ui/CopilotSettingsModal';
export { AICopilotToolbar, CopilotSettingsModal };
export * from './types';
export * from './engine/chemSdk';
export * from './engine/scriptSandbox';
export * from './engine/contextExtractor';
export * from './engine/canvasToolExecutor';
export * from './api/llmClient';
export * from './api/toolsDefinition';

// Automatic runtime hook for ChemDraw-RS Host Environment
if (typeof window !== 'undefined') {
  const featRegistry = (window as any).__CHEMDRAW_FEATURE_REGISTRY__;
  if (featRegistry && typeof featRegistry.registerToolbar === 'function') {
    featRegistry.registerToolbar('ai_copilot', AICopilotToolbar);
  }

  // Register shortcut or command listener
  window.addEventListener('chemdraw-toggle-ai-copilot', () => {
    const toolbox = (window as any).__CHEMDRAW_TOOLBOX_STORE__;
    if (toolbox && typeof toolbox.toggleToolbarVisible === 'function') {
      toolbox.toggleToolbarVisible('ai_copilot');
    }
  });
}

// Standard plugin UI contract
export const toolbars = {
  ai_copilot: AICopilotToolbar,
};

export const modals = {
  ai_copilot_settings: CopilotSettingsModal,
};

export default {
  id: 'chemdraw.plugin.ai_copilot',
  toolbars,
  modals,
};
