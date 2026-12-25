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
import { useToolboxStore, toolboxStore, type LayoutPreset } from './store/toolboxStore';
import { workbenchLayoutStore } from './store/workbenchLayoutStore';
import { documentStore } from './store';
import { focusInspectorSection } from './components/inspector';
import { getEditableTextElement } from './menus/editFocusRouter';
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
    const onOpenAnalysis = () => focusInspectorSection('analysis');
    const onOpenProperties = () => focusInspectorSection('properties');
    const onOpenInfo = () => focusInspectorSection('geometry');
    const onOpenFont = () => focusInspectorSection('font');
    const onOpenColor = () => focusInspectorSection('color');

    window.addEventListener('chemdraw-focus-panel', handleFocus);
    window.addEventListener('chemdraw-reset-layout', handleReset);
    window.addEventListener('chemdraw-apply-preset', handlePreset);
    window.addEventListener('chemdraw-open-analysis-window', onOpenAnalysis);
    window.addEventListener('chemdraw-open-chemical-properties', onOpenProperties);
    window.addEventListener('chemdraw-open-info-window', onOpenInfo);
    window.addEventListener('chemdraw-open-font-manager', onOpenFont);
    window.addEventListener('chemdraw-open-color-manager', onOpenColor);
    return () => {
      window.removeEventListener('chemdraw-focus-panel', handleFocus);
      window.removeEventListener('chemdraw-reset-layout', handleReset);
      window.removeEventListener('chemdraw-apply-preset', handlePreset);
      window.removeEventListener('chemdraw-open-analysis-window', onOpenAnalysis);
      window.removeEventListener('chemdraw-open-chemical-properties', onOpenProperties);
      window.removeEventListener('chemdraw-open-info-window', onOpenInfo);
      window.removeEventListener('chemdraw-open-font-manager', onOpenFont);
      window.removeEventListener('chemdraw-open-color-manager', onOpenColor);
    };
  }, []);

  // Global Workbench, Viewport, Guide & Object Arrangement Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      const keyLower = e.key.toLowerCase();

      if (mod && keyLower === 'b') {
        if (e.altKey) {
          e.preventDefault();
          workbenchLayoutStore.toggleSecondarySidebar();
          return;
        }
        if (!e.shiftKey && !getEditableTextElement(document.activeElement)) {
          e.preventDefault();
          workbenchLayoutStore.togglePrimarySidebar();
          return;
        }
      }
      if (mod && keyLower === 'j' && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        workbenchLayoutStore.toggleBottomPanel();
        return;
      }
      if (mod && e.key === '\\') {
        e.preventDefault();
        workbenchLayoutStore.splitEditor(e.altKey ? 'down' : 'right');
        return;
      }

      // Focus-guarded canvas viewport, guide & object shortcuts (relocated from View/Object menus)
      if (!getEditableTextElement(document.activeElement)) {
        if (mod && !e.altKey && !e.shiftKey && e.key === '0') {
          e.preventDefault();
          documentStore.setPanZoom([0, 0], 1.0, documentStore.activeDocId);
          return;
        }
        if (mod && !e.altKey && !e.shiftKey && e.key === '9') {
          e.preventDefault();
          void documentStore.fitToScreen(documentStore.activeDocId);
          return;
        }
        if (mod && !e.altKey && (e.key === '=' || e.key === '+')) {
          e.preventDefault();
          documentStore.setPanZoom(
            documentStore.pan,
            Math.min(documentStore.zoom * 1.25, 10.0),
            documentStore.activeDocId
          );
          return;
        }
        if (mod && !e.altKey && !e.shiftKey && e.key === '-') {
          e.preventDefault();
          documentStore.setPanZoom(
            documentStore.pan,
            Math.max(documentStore.zoom / 1.25, 0.1),
            documentStore.activeDocId
          );
          return;
        }
        if (mod && !e.altKey && !e.shiftKey && e.key === "'") {
          e.preventDefault();
          toolboxStore.toggleGrid();
          return;
        }
        if (mod && e.altKey && !e.shiftKey && keyLower === 'r') {
          e.preventDefault();
          toolboxStore.toggleRuler();
          return;
        }
        if (mod && e.altKey && !e.shiftKey && keyLower === 'x') {
          e.preventDefault();
          toolboxStore.toggleCrosshair();
          return;
        }
        if (mod && !e.altKey && keyLower === 'g') {
          e.preventDefault();
          if (e.shiftKey) {
            documentStore.ungroupSelected();
          } else {
            documentStore.groupSelected();
          }
          return;
        }
        if (mod && !e.altKey && !e.shiftKey && e.key === '[') {
          e.preventDefault();
          documentStore.bringToFront();
          return;
        }
        if (mod && !e.altKey && !e.shiftKey && e.key === ']') {
          e.preventDefault();
          documentStore.sendToBack();
          return;
        }
        if (mod && !e.altKey && !e.shiftKey && keyLower === 'r') {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('chemdraw-open-rotate-dialog'));
          return;
        }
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
