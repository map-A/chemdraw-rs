import { toolboxStore } from '../store/toolboxStore';
import { pluginRegistry } from './pluginRegistry';
import { executeWasmAction } from './wasmDispatcher';
import { syncMenuChecked, isTauri } from '../api';
import type { MenuContribution } from './pluginTypes';

export interface MenuItemNode {
  id: string;
  label: string;
  commandId?: string;
  shortcut?: string;
  order?: number;
  type?: 'normal' | 'checkbox' | 'separator';
  checked?: boolean;
  disabled?: boolean;
  icon?: string;
  children?: MenuItemNode[];
}

export type RootMenuSlot = 'File' | 'Edit' | 'View' | 'Object' | 'Structure' | 'Analysis' | 'Plugins' | 'Help';

export const ROOT_MENU_SLOTS: { id: RootMenuSlot; label: string; order: number }[] = [
  { id: 'File', label: '文件 (File)', order: 10 },
  { id: 'Edit', label: '编辑 (Edit)', order: 20 },
  { id: 'View', label: '视图 (View)', order: 30 },
  { id: 'Object', label: '对象 (Object)', order: 40 },
  { id: 'Structure', label: '结构 (Structure)', order: 50 },
  { id: 'Analysis', label: '分析与波谱 (Analysis)', order: 60 },
  { id: 'Plugins', label: '插件 (Plugins)', order: 70 },
  { id: 'Help', label: '帮助 (Help)', order: 80 },
];

class MenuRegistry {
  private customContributions: MenuContribution[] = [];
  private listeners = new Set<() => void>();

  constructor() {
    // Re-render menu tree whenever plugins or toolbars change
    pluginRegistry.subscribe(() => this.notify());
    toolboxStore.subscribe(() => this.notify());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((cb) => {
      try {
        cb();
      } catch (err) {
        console.error('MenuRegistry listener error:', err);
      }
    });
  }

  /**
   * Register dynamic menu contributions at runtime (e.g. from third-party plugins)
   */
  public registerContribution(contribution: MenuContribution) {
    this.customContributions.push(contribution);
    this.notify();
  }

  public unregisterContribution(commandId: string) {
    this.customContributions = this.customContributions.filter(
      (c) => (c.command_id || c.command) !== commandId
    );
    this.notify();
  }

  /**
   * Builds the entire reactive hierarchical Menu Slot Tree.
   * Plugins contribute into paths such as ["View", "Toolbars"] or ["File", "Export"].
   */
  public getMenuTree(): MenuItemNode[] {
    const rootNodes: Record<string, MenuItemNode> = {};

    // 1. Initialize root menu slots
    for (const slot of ROOT_MENU_SLOTS) {
      rootNodes[slot.id] = {
        id: slot.id,
        label: slot.label,
        order: slot.order,
        type: 'normal',
        children: [],
      };
    }

    // Helper to find or create a branch along a menu path
    const getOrCreateBranch = (path: string[]): MenuItemNode[] => {
      if (path.length === 0) return [];
      const rootKey = path[0];
      let currentRoot = rootNodes[rootKey];
      if (!currentRoot) {
        currentRoot = {
          id: rootKey,
          label: rootKey,
          order: 90,
          type: 'normal',
          children: [],
        };
        rootNodes[rootKey] = currentRoot;
      }

      let currentList = currentRoot.children!;
      for (let i = 1; i < path.length; i++) {
        const seg = path[i];
        let sub = currentList.find((item) => item.label === seg || item.id === seg);
        if (!sub) {
          sub = {
            id: `${path.slice(0, i + 1).join('.')}`,
            label: seg,
            order: 50,
            type: 'normal',
            children: [],
          };
          currentList.push(sub);
        }
        if (!sub.children) sub.children = [];
        currentList = sub.children;
      }

      return currentList;
    };

    // 2. Dynamic Toolbars Slot: ["View", "Toolbars"] & ["View", "工具栏 (Toolbars)"]
    const toolbarsBranch = getOrCreateBranch(['View', '工具栏 (Toolbars)']);
    const allToolbars = toolboxStore.toolbars;
    for (const [tbId, tbConfig] of Object.entries(allToolbars)) {
      toolbarsBranch.push({
        id: `toggle_toolbar_${tbId}`,
        commandId: `toggle_toolbar_${tbId}`,
        label: tbConfig.title || tbId,
        type: 'checkbox',
        checked: Boolean(tbConfig.visible),
        order: tbId === 'main' ? 1 : tbId === 'quick' ? 2 : 10,
      });
    }

    // 3. Dynamic Installed Plugins Slot: ["Plugins", "已安装插件 (Installed)"]
    const pluginsBranch = getOrCreateBranch(['Plugins', '已安装插件与扩展 (Installed)']);
    const installed = pluginRegistry.getInstalledUserPlugins();
    for (const p of installed) {
      pluginsBranch.push({
        id: `plugin_info_${p.id}`,
        commandId: `plugins.open_manager`,
        label: `🧩 ${p.name} (v${p.version})`,
        type: 'normal',
        order: 10,
      });
    }

    // 4. Collect declarative contributions from all installed/registered plugins
    const allPlugins = pluginRegistry.getAllPlugins();
    for (const manifest of allPlugins) {
      const contributes = manifest.contributes?.menus || [];
      for (const m of contributes) {
        const path = m.menu_path || (m.menu ? [m.menu.charAt(0).toUpperCase() + m.menu.slice(1)] : ['Plugins']);
        const branch = getOrCreateBranch(path);
        const cmdId = m.command_id || m.command || '';

        // Avoid duplicate toolbar items if already inserted
        if (cmdId.startsWith('toggle_toolbar_') && branch === toolbarsBranch) {
          continue;
        }

        branch.push({
          id: cmdId || `menu_${Date.now()}_${Math.random()}`,
          commandId: cmdId,
          label: m.label || cmdId,
          shortcut: m.shortcut,
          order: m.order ?? 50,
          type: m.type || (m.checked !== undefined ? 'checkbox' : 'normal'),
          checked: m.checked,
        });
      }
    }

    // 5. Append ad-hoc runtime contributions
    for (const m of this.customContributions) {
      const path = m.menu_path || ['Plugins'];
      const branch = getOrCreateBranch(path);
      const cmdId = m.command_id || m.command || '';
      branch.push({
        id: cmdId,
        commandId: cmdId,
        label: m.label || cmdId,
        shortcut: m.shortcut,
        order: m.order ?? 50,
        type: m.type || 'normal',
        checked: m.checked,
      });
    }

    // 6. Sort recursively by order
    const sortNodes = (nodes: MenuItemNode[]) => {
      nodes.sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
      for (const n of nodes) {
        if (n.children && n.children.length > 0) {
          sortNodes(n.children);
        }
      }
    };

    const result = Object.values(rootNodes);
    sortNodes(result);
    return result;
  }

  /**
   * Universal command execution: dispatches command to toolbars, modals, or Wasm microkernel
   */
  public async dispatchCommand(commandId: string): Promise<boolean> {
    if (!commandId) return false;

    // 1. Toolbars toggle command
    if (commandId.startsWith('toggle_toolbar_')) {
      const tbId = commandId.replace('toggle_toolbar_', '');
      toolboxStore.toggleToolbar(tbId);
      if (isTauri) {
        const isVis = toolboxStore.toolbars[tbId]?.visible ?? false;
        syncMenuChecked(commandId, isVis);
      }
      return true;
    }

    // 2. Modals & special UI dispatch
    if (commandId === 'plugins.open_manager' || commandId === 'open_plugin_manager') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager'));
      return true;
    }
    if (commandId === 'ai_copilot.toggle') {
      toolboxStore.toggleToolbar('ai_copilot');
      return true;
    }
    if (commandId === 'analysis_window' || commandId === 'view.analysis_window') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-analysis-window'));
      return true;
    }
    if (commandId === 'properties_window' || commandId === 'view.properties_window') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-chemical-properties'));
      return true;
    }
    if (commandId === 'info_window' || commandId === 'view.info_window') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-info-window'));
      return true;
    }
    if (commandId === 'custom_zoom' || commandId === 'view.custom_zoom') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
      return true;
    }
    if (commandId === 'open_color_manager' || commandId === 'color_manager') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-color-manager'));
      return true;
    }
    if (commandId === 'open_font_manager' || commandId === 'font_manager') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-font-manager'));
      return true;
    }
    if (commandId === 'helm.open_sequence_builder' || commandId === 'open_helm_sequence_builder') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-helm-sequence-builder'));
      return true;
    }
    if (commandId === 'toggle_splitter' || commandId === 'view.toggle_splitter' || commandId === 'add_splitter') {
      window.dispatchEvent(new CustomEvent('chemdraw-toggle-splitter'));
      return true;
    }

    // 3. Fallback to Wasm Sandbox microkernel
    try {
      return await executeWasmAction(commandId);
    } catch (err) {
      console.warn(`Menu command dispatch failed for [${commandId}]:`, err);
      return false;
    }
  }
}

export const menuRegistry = new MenuRegistry();

if (typeof window !== 'undefined') {
  (window as any).__CHEMDRAW_MENU_REGISTRY__ = menuRegistry;
}
