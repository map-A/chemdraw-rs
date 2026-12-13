import { AICopilotPanel } from './ui/AICopilotToolbar';
import { CopilotSettingsModal } from './ui/CopilotSettingsModal';
export { AICopilotPanel, CopilotSettingsModal };
export * from './types';
export * from './engine/chemSdk';
export * from './engine/scriptSandbox';
export * from './engine/contextExtractor';
export * from './engine/canvasToolExecutor';
export * from './api/llmClient';
export * from './api/toolsDefinition';

interface HostCopilotWindow extends Window {
  __CHEMDRAW_FEATURE_REGISTRY__?: {
    registerPanel?: (id: string, comp: typeof AICopilotPanel) => void;
    registerModal?: (id: string, comp: typeof CopilotSettingsModal) => void;
  };
  __CHEMDRAW_TOOLBOX_STORE__?: {
    activeActivityTab?: string;
    sidebarVisible?: boolean;
    toggleSidebar: () => void;
    setSidebarVisible: (visible: boolean) => void;
    setActiveActivityTab: (tab: string) => void;
  };
}

// Automatic runtime hook for ChemDraw-RS Host Environment
if (typeof window !== 'undefined') {
  const hostWin = window as HostCopilotWindow;
  const featRegistry = hostWin.__CHEMDRAW_FEATURE_REGISTRY__;
  if (featRegistry) {
    if (typeof featRegistry.registerPanel === 'function') {
      featRegistry.registerPanel('ai_copilot', AICopilotPanel);
    }
    if (typeof featRegistry.registerModal === 'function') {
      featRegistry.registerModal('ai_copilot_settings', CopilotSettingsModal);
    }
  }

  // Register shortcut or command listener
  window.addEventListener('chemdraw-toggle-ai-copilot', () => {
    const toolbox = hostWin.__CHEMDRAW_TOOLBOX_STORE__;
    if (toolbox) {
      if (toolbox.activeActivityTab === 'ai_copilot' && toolbox.sidebarVisible) {
        toolbox.toggleSidebar();
      } else {
        toolbox.setSidebarVisible(true);
        toolbox.setActiveActivityTab('ai_copilot');
      }
    }
  });
}

// Standard plugin UI contract (Sidebar view + Settings modal)
export const views = {
  ai_copilot: AICopilotPanel,
};

export const modals = {
  ai_copilot_settings: CopilotSettingsModal,
};

export default {
  id: 'chemdraw.plugin.ai_copilot',
  views,
  modals,
};
