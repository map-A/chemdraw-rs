import { t } from './i18n';
import { featureRegistry, useFeatureRegistryVersion } from './plugin/featureRegistry';
import { pluginRegistry } from './plugin/pluginRegistry';
import { menuRegistry } from './plugin/menuRegistry';
import { useEffect } from 'react';
import { TitleBar } from './components/layout/TitleBar';
import { ActivityBar } from './components/layout/ActivityBar';
import { SideBarBox } from './components/layout/SideBarBox';
import { SecondarySideBar } from './components/layout/SecondarySideBar';
import { WorkbenchHost } from './components/layout/WorkbenchHost';
import { StatusBar } from './components/layout/StatusBar';
import { ToolbarHost } from './components/toolbars/ToolbarHost';
import { SettingsModal } from './components/modals/SettingsModal';
import { HelpCenterModal } from './components/modals/HelpCenterModal';
import { AboutModal } from './components/modals/AboutModal';
import { ShortcutsModal } from './components/modals/ShortcutsModal';
import { PluginManagerModal } from './components/modals/PluginManagerModal';
import { RotateModal } from './components/modals/RotateModal';
import { ScaleModal } from './components/modals/ScaleModal';
import { FixedParametersModal } from './components/modals/FixedParametersModal';
import { NotificationToaster } from './components/notifications/NotificationToaster';
import { NotificationCenter } from './components/notifications/NotificationCenter';
import { ViewDropOverlay } from './components/layout/ViewDropOverlay';
import { useNativeMenuBridge } from './plugin/nativeMenuBridge';
import { useToolboxStore, type LayoutPreset } from './store/toolboxStore';
import { workbenchLayoutStore } from './store/workbenchLayoutStore';
import { documentStore } from './store';
import { ErrorBoundary } from './components/common/ErrorBoundary';

function App() {
  useNativeMenuBridge();
  useFeatureRegistryVersion();
  const toolbox = useToolboxStore();

  // Global Save shortcuts (⌘S / Ctrl+S and ⇧⌘S / Ctrl+Shift+S) & Cheat Sheet (⌘/)
  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        e.stopPropagation();
        if (e.shiftKey) {
          documentStore.saveCurrentFileAs();
        } else {
          documentStore.saveCurrentFile();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        e.stopPropagation();
        documentStore.setShortcutsOpen(!documentStore.isShortcutsOpen);
      }
      if (e.key === 'Escape') {
        if (documentStore.isShortcutsOpen) {
          e.preventDefault();
          documentStore.setShortcutsOpen(false);
          return;
        }
        if (documentStore.isSettingsOpen) {
          e.preventDefault();
          documentStore.setSettingsOpen(false);
          return;
        }
        if (documentStore.isAboutOpen) {
          e.preventDefault();
          documentStore.setAboutOpen(false);
          return;
        }
        if (documentStore.isHelpOpen) {
          e.preventDefault();
          documentStore.setHelpOpen(false);
          return;
        }
        if (documentStore.isDocumentSettingsOpen) {
          e.preventDefault();
          documentStore.isDocumentSettingsOpen = false;
          documentStore.notify();
          return;
        }
        if (documentStore.isDocumentPropertiesOpen) {
          e.preventDefault();
          documentStore.isDocumentPropertiesOpen = false;
          documentStore.notify();
          return;
        }
        if (documentStore.isPageSetupOpen) {
          e.preventDefault();
          documentStore.isPageSetupOpen = false;
          documentStore.notify();
          return;
        }
        if (documentStore.isColorManagerOpen) {
          e.preventDefault();
          documentStore.isColorManagerOpen = false;
          documentStore.notify();
          return;
        }
        if (documentStore.isFontManagerOpen) {
          e.preventDefault();
          documentStore.isFontManagerOpen = false;
          documentStore.notify();
          return;
        }

        const activeTag = (document.activeElement as HTMLElement)?.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
          return;
        }

        if (documentStore.activeTemplate || documentStore.activeTool !== 'marquee') {
          documentStore.resetToSelectTool();
        }
      }
    };
    window.addEventListener('keydown', handleGlobalShortcuts, true);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts, true);
  }, []);

  // Listen for panel focus events (from external or menus)
  useEffect(() => {
    const handleFocus = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      workbenchLayoutStore.focusView(customEvent.detail);
    };
    const handleReset = () => {
      workbenchLayoutStore.resetLayout();
    };
    const handlePreset = (e: Event) => {
      const customEvent = e as CustomEvent<LayoutPreset>;
      if (customEvent.detail) {
        workbenchLayoutStore.applyLayoutPreset(customEvent.detail);
      }
    };
    window.addEventListener('chemdraw-focus-panel', handleFocus);
    window.addEventListener('chemdraw-reset-layout', handleReset);
    window.addEventListener('chemdraw-apply-preset', handlePreset);
    return () => {
      window.removeEventListener('chemdraw-focus-panel', handleFocus);
      window.removeEventListener('chemdraw-reset-layout', handleReset);
      window.removeEventListener('chemdraw-apply-preset', handlePreset);
    };
  }, []);

  // Global Ctrl+B / Cmd+B (Primary Side Bar), Alt+Cmd+B (Secondary Side Bar), and Cmd+J (Bottom Panel)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        if (e.altKey) {
          e.preventDefault();
          workbenchLayoutStore.toggleSecondarySidebar();
        } else if (!e.shiftKey) {
          e.preventDefault();
          workbenchLayoutStore.togglePrimarySidebar();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        workbenchLayoutStore.toggleBottomPanel();
        return;
      }
      const pluginCmd = pluginRegistry.matchShortcutCommand(e);
      if (pluginCmd) {
        e.preventDefault();
        e.stopPropagation();
        void menuRegistry.dispatchCommand(pluginCmd);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Listen to chemdraw-toggle-panel
  useEffect(() => {
    const handleToggle = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail === 'sidebar') {
        workbenchLayoutStore.togglePrimarySidebar();
      } else if (customEvent.detail === 'inspector' || customEvent.detail === 'secondary-sidebar') {
        workbenchLayoutStore.toggleSecondarySidebar();
      } else if (customEvent.detail === 'panel' || customEvent.detail === 'terminal') {
        workbenchLayoutStore.toggleBottomPanel();
      }
    };
    window.addEventListener('chemdraw-toggle-panel', handleToggle);
    return () => window.removeEventListener('chemdraw-toggle-panel', handleToggle);
  }, []);

  const isPrimaryLeft = toolbox.activityBarPosition !== 'right';
  const showVerticalActivityBarLeft =
    toolbox.activityBarVisible && toolbox.activityBarPosition === 'left';
  const showVerticalActivityBarRight =
    toolbox.activityBarVisible && toolbox.activityBarPosition === 'right';

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-slate-100 text-slate-800 select-none">
      {/* Top Window TitleBar with Top-Right Layout Controls */}
      <TitleBar />

      {/* System Framework Shell Modals */}
      <SettingsModal />
      <HelpCenterModal />
      <AboutModal />
      <ShortcutsModal />
      <PluginManagerModal />
      <RotateModal />
      <ScaleModal />
      <FixedParametersModal />

      {/* Dynamically Loaded Feature Plugin Modals */}
      {Object.entries(featureRegistry.getAllModals()).map(([key, ModalComp]) => (
        <ErrorBoundary key={key} fallbackTitle={t('app.modal_plugin_error', 'Modal plugin [{key}] runtime error', { key })}>
          <ModalComp />
        </ErrorBoundary>
      ))}

      {/* Main Workbench Area: ActivityBar + Primary SideBar Box + CAD 4-Edge Workbench + Secondary SideBar */}
      <div className="flex-1 flex flex-row overflow-hidden relative">
        {/* Left Side */}
        {isPrimaryLeft ? (
          <>
            {showVerticalActivityBarLeft && <ActivityBar layoutMode="vertical" />}
            <SideBarBox />
          </>
        ) : (
          <SecondarySideBar />
        )}

        {/* CAD Workbench Host: Chem Tools and Quick Toolbar snap to 4 edges with space yielding, or float freely */}
        <WorkbenchHost />

        {/* Right Side */}
        {isPrimaryLeft ? (
          <SecondarySideBar />
        ) : (
          <>
            <SideBarBox />
            {showVerticalActivityBarRight && <ActivityBar layoutMode="vertical" />}
          </>
        )}
      </div>

      {/* Floating CAD Toolbar Overlay (Window Root Layer, strictly matching GPUI PART 5) */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
        <ToolbarHost dock="floating" />
      </div>

      {/* Bottom Status Bar */}
      {toolbox.statusBarVisible && (
        <StatusBar
          onToggleDrawer={() => workbenchLayoutStore.toggleBottomPanel()}
        />
      )}

      {/* Global Notifications: Floating Toaster & Notification Center */}
      <NotificationToaster />
      <NotificationCenter />

      {/* Cross-slot view drag-and-drop indicator overlay */}
      <ViewDropOverlay />
    </div>
  );
}

export default App;
