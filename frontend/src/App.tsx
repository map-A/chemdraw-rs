import { featureRegistry } from './plugin/featureRegistry';
import { useEffect } from 'react';
import { TitleBar } from './components/layout/TitleBar';
import { ActivityBar } from './components/layout/ActivityBar';
import { SideBarBox } from './components/layout/SideBarBox';
import { SecondarySideBar } from './components/layout/SecondarySideBar';
import { WorkbenchHost } from './components/layout/WorkbenchHost';
import { StatusBar } from './components/layout/StatusBar';
import { ColorManagerModal } from './components/modals/ColorManagerModal';
import { FontManagerModal } from './components/modals/FontManagerModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { HelpCenterModal } from './components/modals/HelpCenterModal';
import { AboutModal } from './components/modals/AboutModal';
import { useNativeMenuBridge } from './plugin/nativeMenuBridge';
import { useToolboxStore, type ActivityTab } from './store/toolboxStore';
import { documentStore } from './store';

export function App() {
  useNativeMenuBridge();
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
    };
    window.addEventListener('keydown', handleGlobalShortcuts, true);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts, true);
  }, []);

  // Listen for panel focus events (from external or menus)
  useEffect(() => {
    const handleFocus = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (['explorer', 'search', 'inspector', 'problems'].includes(customEvent.detail)) {
        toolbox.setActiveActivityTab(customEvent.detail as ActivityTab);
      }
    };
    window.addEventListener('chemdraw-focus-panel', handleFocus);
    return () => window.removeEventListener('chemdraw-focus-panel', handleFocus);
  }, [toolbox]);

  // Global Ctrl+B / Cmd+B (Primary Side Bar) and Alt+Cmd+B (Secondary Side Bar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        if (e.altKey) {
          e.preventDefault();
          toolbox.toggleSecondarySidebar();
        } else if (!e.shiftKey) {
          e.preventDefault();
          toolbox.toggleSidebar();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toolbox]);

  // Listen to chemdraw-toggle-panel
  useEffect(() => {
    const handleToggle = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail === 'sidebar') {
        toolbox.toggleSidebar();
      }
    };
    window.addEventListener('chemdraw-toggle-panel', handleToggle);
    return () => window.removeEventListener('chemdraw-toggle-panel', handleToggle);
  }, [toolbox]);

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
      <ColorManagerModal />
      <FontManagerModal />
      <SettingsModal />
      <HelpCenterModal />
      <AboutModal />

      {/* Dynamically Loaded Feature Plugin Modals */}
      {Object.entries(featureRegistry.getAllModals()).map(([key, ModalComp]) => (
        <ModalComp key={key} />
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

      {/* Bottom Status Bar */}
      {toolbox.statusBarVisible && (
        <StatusBar
          onToggleDrawer={() =>
            window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: 'terminal' }))
          }
        />
      )}
    </div>
  );
}

export default App;
