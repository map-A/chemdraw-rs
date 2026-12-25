import { toolboxStore } from '../store/toolboxStore';
import { documentStore } from '../store/documentStore';
import { workbenchLayoutStore } from '../store/workbenchLayoutStore';
import { focusInspectorSection } from '../components/inspector';
import { pluginRegistry } from './pluginRegistry';
import { executeWasmAction } from './wasmDispatcher';
import { syncMenuChecked, syncNativeMenu, isTauri } from '../api';
import { ALL_CONVERGED_SLOT_ITEMS, executeMenuSlotAction } from '../menus';
import {
  formatLocalizedCommandActionLabel,
  getCurrentEditFocusScope,
  subscribeEditFocusScope,
} from '../menus/editFocusRouter';
import type { MenuContribution } from './pluginTypes';
import { STATIONERY_OFFICIAL_PRESETS, getStationeryDisplayName } from '../types/chem';
import { OFFICIAL_CHEMICAL_SAMPLES } from './samples/chemicalSamples';
import { t, i18nManager } from '../i18n';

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

export type RootMenuSlot = 'File' | 'Edit' | 'View' | 'Structure' | 'Analysis' | 'Help';

const RETIRED_TOOLBAR_MENU_CMDS = new Set([
  'toggle_toolbar_chem_tools',
  'toggle_toolbar_general',
  'toggle_toolbar_arrows',
  'toggle_toolbar_brackets',
  'toggle_toolbar_chains',
  'toggle_toolbar_chemical_symbols',
  'toggle_toolbar_curves',
  'toggle_toolbar_dotted_bonds',
  'toggle_toolbar_drawing_elements',
  'toggle_toolbar_fragments',
  'toggle_toolbar_multiple_bonds',
  'toggle_toolbar_pen_tools',
  'toggle_toolbar_ring_fill',
  'plugins.toolbar_chem_tools',
  'plugins.toolbar_general',
  'plugins.toolbar_arrows',
  'plugins.toolbar_brackets',
  'plugins.toolbar_chains',
  'plugins.toolbar_chemical_symbols',
  'plugins.toolbar_curves',
  'plugins.toolbar_dotted_bonds',
  'plugins.toolbar_drawing_elements',
  'plugins.toolbar_fragments',
  'plugins.toolbar_multiple_bonds',
  'plugins.toolbar_pen_tools',
  'plugins.toolbar_ring_fill',
  'open_font_manager',
  'open_color_manager',
  'view.open_font_manager',
  'view.open_color_manager',
  'analysis_window',
  'properties_window',
  'info_window',
  'view.analysis_window',
  'view.properties_window',
  'view.info_window',
  'toggle_toolbar_analysis_window',
  'toggle_toolbar_properties_window',
  'toggle_toolbar_info_window',
]);

export const ROOT_MENU_SLOTS: { id: RootMenuSlot; label: string; order: number }[] = [
  { id: 'File', label: 'File', order: 10 },
  { id: 'Edit', label: 'Edit', order: 20 },
  { id: 'View', label: 'View', order: 30 },
  { id: 'Structure', label: 'Structure', order: 50 },
  { id: 'Analysis', label: 'Analysis', order: 60 },
  { id: 'Help', label: 'Help', order: 70 },
];

class MenuRegistry {
  private customContributions: MenuContribution[] = [];
  private wasmContributions: Array<{
    menu_path: string[];
    command_id: string;
    label: string;
    shortcut?: string;
    order: number;
    is_separator: boolean;
  }> = [];
  private listeners = new Set<() => void>();

  constructor() {
    // Re-render menu tree whenever plugins, layout, or toolbars change
    pluginRegistry.subscribe(() => this.notify());
    toolboxStore.subscribe(() => this.notify());
    workbenchLayoutStore.subscribe(() => this.notify());
    documentStore.subscribe(() => this.notify());
    i18nManager.subscribe(() => this.notify());
    subscribeEditFocusScope(() => this.notify());
  }

  public async loadWasmContributions(): Promise<void> {
    if (isTauri) {
      try {
        const { getWasmPluginMenus } = await import('../api/modules/wasm_plugins');
        const menus = await getWasmPluginMenus();
        if (menus && menus.length > 0) {
          this.wasmContributions = menus;
          this.notify();
        }
      } catch (err) {
        console.warn('[MenuRegistry] Failed to load Wasm plugin menus:', err);
      }
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private syncTimeout: ReturnType<typeof setTimeout> | null = null;

  private notify() {
    this.listeners.forEach((cb) => {
      try {
        cb();
      } catch (err) {
        console.error('MenuRegistry listener error:', err);
      }
    });
    if (isTauri) {
      if (this.syncTimeout) clearTimeout(this.syncTimeout);
      this.syncTimeout = setTimeout(() => {
        this.syncNativeMenuTree();
      }, 100);
    }
  }

  private prevMenuFingerprint: string = '';

  public async syncNativeMenuTree(): Promise<void> {
    if (isTauri) {
      try {
        const tree = this.getMenuTree();
        // Compute structural and label fingerprint (excluding rapid UI states)
        const computeFingerprint = (nodes: MenuItemNode[]): string => {
          return nodes
            .map(
              (n) =>
                `${n.id}:${n.label}:${n.checked ? '1' : '0'}:${n.disabled ? '1' : '0'}:[${
                  n.children ? computeFingerprint(n.children) : ''
                }]`
            )
            .join(';');
        };

        const fingerprint = computeFingerprint(tree);
        if (fingerprint === this.prevMenuFingerprint) {
          return;
        }
        this.prevMenuFingerprint = fingerprint;

        await syncNativeMenu(tree);
      } catch (err) {
        console.warn('[MenuRegistry] Failed to sync native menu tree:', err);
      }
    }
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
      let localizedLabel = slot.label;
      if (slot.id === 'File') localizedLabel = t('menu.file', 'File');
      else if (slot.id === 'Edit') localizedLabel = t('menu.edit', 'Edit');
      else if (slot.id === 'View') localizedLabel = t('menu.view', 'View');
      else if (slot.id === 'Structure') localizedLabel = t('menu.structure', 'Structure');
      else if (slot.id === 'Analysis') localizedLabel = t('menu.spectroscopy', 'Analysis');
      else if (slot.id === 'Help') localizedLabel = t('menu.help', 'Help');

      rootNodes[slot.id] = {
        id: slot.id,
        label: localizedLabel,
        order: slot.order,
        type: 'normal',
        children: [],
      };
    }

    // Dynamic translation for submenu path segment names
    const localizeSubmenuSegment = (seg: string): string => {
      if (seg.startsWith('menu.submenu.')) {
        return t(seg, seg);
      }
      const segKey = `menu.submenu.${seg.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
      return t(segKey, seg);
    };

    // Predefined order for View top submenus to guarantee the exact requested architecture:
    // 1. Guides & Rulers (辅助线与标尺) -> 10
    // 2. Zoom (视口缩放) -> 20
    // 3. Windows (分析与视窗) -> 30
    // 4. Toolbars (工具栏) -> 40
    // 5. Split View (分屏视图) -> 50
    const SUBMENU_ORDER_MAP: Record<string, number> = {
      'File.New from Stationery': 12,
      'File.Open Recent': 17,
      'File.Export As': 23,
      'Edit.Copy As': 30,
      'Edit.Paste Special': 40,
      'Help.Open Samples': 25,
      'View.Editor Layout': 10,
      'View.Toolbars': 40,
    };

    const normalizeMenuPath = (path: string[]): string[] => {
      if (!path || path.length === 0) return path;
      if (path[0] === 'View' && path.length > 1) {
        const seg = path[1];
        if (seg.includes('Windows') || seg.includes('Colors')) {
          return ['View'];
        }
        if (seg.includes('Split') || seg.includes('Editor Layout') || seg.includes('Layout')) {
          return ['View', 'Editor Layout', ...path.slice(2)];
        }
        if (seg.includes('Toolbar')) {
          return ['View', 'Toolbars', ...path.slice(2)];
        }
      }
      return path;
    };

    const getOrCreateBranch = (rawPath: string[]): MenuItemNode[] => {
      const path = normalizeMenuPath(rawPath);
      if (path.length === 0) return [];
      const rootKey = path[0];
      if (rootKey === 'Plugins' || rootKey === 'Object') return [];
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
        const rawSeg = path[i];
        const segId = `${path.slice(0, i + 1).join('.')}`;
        let sub = currentList.find((item) => item.id === segId);
        if (!sub) {
          const customOrder = SUBMENU_ORDER_MAP[segId] ?? 50;
          sub = {
            id: segId,
            label: localizeSubmenuSegment(rawSeg),
            order: customOrder,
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

    // 1.1 Populate converged core slot contributions (File, Edit, View, Object, Structure, Help)
    const editScope = getCurrentEditFocusScope();
    const activeDoc = documentStore.activeDoc;
    const isCanvasDoc = documentStore.isActiveCanvasEditable();
    const hasSel = documentStore.hasSelection(activeDoc);
    const hasChemSel = documentStore.hasChemicalSelection(activeDoc);
    const hasEntities = documentStore.hasCanvasEntities(activeDoc);

    for (const item of ALL_CONVERGED_SLOT_ITEMS) {
      const branch = getOrCreateBranch([item.slot, ...(item.path || [])]);
      const itemKey = `menu.${item.id}`;
      let dynamicLabel = t(itemKey, item.label);
      let dynamicDisabled = item.disabled;
      let dynamicChecked = item.checked;

      if (item.id === 'view.toggle_grid') {
        dynamicChecked = toolboxStore.showGrid;
      } else if (item.id === 'view.snap_to_grid') {
        dynamicChecked = toolboxStore.snapToGrid;
      } else if (item.id === 'view.toggle_rulers') {
        dynamicChecked = toolboxStore.showRuler;
      } else if (item.id === 'view.toggle_crosshair') {
        dynamicChecked = toolboxStore.showCrosshair;
      } else if (item.id === 'view.toggle_inspector') {
        dynamicChecked = workbenchLayoutStore.secondarySidebarVisible;
      }

      if (item.id === 'file.close_workspace') {
        dynamicDisabled = !documentStore.workspacePath;
      } else if (item.id === 'file.close_editor') {
        dynamicDisabled = documentStore.documents.size === 0;
      } else if (item.id === 'file.revert') {
        dynamicDisabled = !activeDoc?.isDirty;
      } else if (item.slot === 'Edit' && item.type !== 'separator') {
        if (item.id === 'edit.show_clipboard') {
          dynamicDisabled = false;
        } else if (editScope === 'text_input') {
          const textAllowed = new Set([
            'edit.undo',
            'edit.redo',
            'edit.cut',
            'edit.copy',
            'edit.paste',
            'edit.clear',
            'edit.select_all',
          ]);
          dynamicDisabled = !textAllowed.has(item.id);
        } else if (editScope === 'explorer_tree') {
          const explorerAllowed = new Set([
            'edit.cut',
            'edit.copy',
            'edit.paste',
            'edit.clear',
            'edit.select_all',
            'edit.copy_cdxml',
          ]);
          dynamicDisabled = !explorerAllowed.has(item.id);
        } else if (!isCanvasDoc) {
          dynamicDisabled = item.id !== 'edit.copy';
        } else {
          switch (item.id) {
            case 'edit.undo': {
              dynamicDisabled = !activeDoc?.canUndo;
              const act = activeDoc?.canUndo
                ? formatLocalizedCommandActionLabel(activeDoc.undoLabel)
                : null;
              if (act) {
                dynamicLabel = t('menu.edit.undo_with_action', 'Undo {action}', { action: act });
              }
              break;
            }
            case 'edit.redo': {
              dynamicDisabled = !activeDoc?.canRedo;
              const act = activeDoc?.canRedo
                ? formatLocalizedCommandActionLabel(activeDoc.redoLabel)
                : null;
              if (act) {
                dynamicLabel = t('menu.edit.redo_with_action', 'Redo {action}', { action: act });
              }
              break;
            }
            case 'edit.repeat': {
              const canRep = Boolean(activeDoc?.canRedo || activeDoc?.canRepeat);
              dynamicDisabled = !canRep;
              const act = canRep
                ? formatLocalizedCommandActionLabel(activeDoc?.repeatLabel)
                : null;
              if (act) {
                dynamicLabel = t('menu.edit.repeat_with_action', 'Repeat {action}', {
                  action: act,
                });
              }
              break;
            }
            case 'edit.cut':
            case 'edit.copy':
            case 'edit.clear':
            case 'edit.copy_cdxml':
            case 'edit.copy_svg':
              dynamicDisabled = !hasSel;
              break;
            case 'edit.copy_smiles':
            case 'edit.copy_mol':
            case 'edit.copy_mol_v3000':
            case 'edit.copy_inchi':
            case 'edit.copy_inchikey':
              dynamicDisabled = !hasChemSel;
              break;
            case 'edit.copy_png':
            case 'edit.select_all':
            case 'edit.invert_selection':
              dynamicDisabled = !hasEntities;
              break;
            case 'edit.paste':
            case 'edit.paste_smiles':
            case 'edit.paste_name':
            case 'edit.paste_inchi':
            case 'edit.paste_mol_cdxml':
            case 'edit.paste_sequence':
              dynamicDisabled = false;
              break;
            default:
              break;
          }
        }
      }

      branch.push({
        id: item.id,
        commandId: item.commandId || item.id,
        label: dynamicLabel,
        shortcut: item.shortcut,
        order: item.order ?? 50,
        type: item.type || (dynamicChecked !== undefined ? 'checkbox' : 'normal'),
        checked: dynamicChecked,
        disabled: dynamicDisabled,
        icon: item.icon,
      });
    }

    // 2. Dynamic Toolbars Slot: ["View", "Toolbars"]
    const toolbarsBranch = getOrCreateBranch(['View', 'Toolbars']);
    const allToolbars = toolboxStore.toolbars;
    for (const [tbId, tbConfig] of Object.entries(allToolbars)) {
      toolbarsBranch.push({
        id: `toggle_toolbar_${tbId}`,
        commandId: `toggle_toolbar_${tbId}`,
        label: toolboxStore.getToolbarTitle(tbId),
        shortcut: pluginRegistry.getToolbarShortcut(tbId),
        type: 'checkbox',
        checked: Boolean(tbConfig.visible),
        order: tbId === 'main' ? 1 : tbId === 'quick' ? 2 : 10,
      });
    }

    // 3. Dynamic Open Recent Slot: ["File", "Open Recent"] (Recent Workspaces + Recent Files)
    const recentBranch = getOrCreateBranch(['File', 'Open Recent']);
    const recentWorkspaces = documentStore.recentWorkspaces || [];
    const recentDocs = documentStore.recentDocuments || [];

    if (recentWorkspaces.length > 0) {
      recentWorkspaces.slice(0, 6).forEach((wsPath, idx) => {
        const folderName = wsPath.split(/[/\\]/).pop() || wsPath;
        recentBranch.push({
          id: `open_workspace:${wsPath}`,
          commandId: `open_workspace:${wsPath}`,
          label: `📁 ${folderName}`,
          order: 5 + idx,
        });
      });
      if (recentDocs.length > 0) {
        recentBranch.push({
          id: 'recent_ws_files_separator',
          label: '',
          type: 'separator',
          order: 15,
        });
      }
    }

    if (recentDocs.length > 0) {
      recentDocs.slice(0, 10).forEach((doc, idx) => {
        recentBranch.push({
          id: `open_file:${doc.file_path}`,
          commandId: `open_file:${doc.file_path}`,
          label: `${doc.file_name} (${doc.file_format.toUpperCase()})`,
          order: 20 + idx,
        });
      });
    }

    if (recentWorkspaces.length > 0 || recentDocs.length > 0) {
      recentBranch.push({
        id: 'recent_separator',
        label: '',
        type: 'separator',
        order: 35,
      });
    } else {
      recentBranch.push({
        id: 'no_recent_files',
        label: t('menu.recent.none', 'No Recent Files'),
        disabled: true,
        order: 10,
      });
    }
    recentBranch.push({
      id: 'file.clear_recent',
      commandId: 'file.clear_recent',
      label: t('menu.recent.clear', 'Clear Recent'),
      disabled: recentWorkspaces.length === 0 && recentDocs.length === 0,
      order: 39,
    });

    // 4. Dynamic New from Stationery Slot: ["File", "从样式表新建 (New from Stationery)"]
    const stationeryBranch = getOrCreateBranch(['File', 'New from Stationery']);
    
    // 4.1 All 21 Official ChemDraw Journal Specifications
    STATIONERY_OFFICIAL_PRESETS.forEach((p, idx) => {
      stationeryBranch.push({
        id: `file.stationery_preset_${p.id}`,
        commandId: `file.stationery_preset_${p.id}`,
        label: getStationeryDisplayName(p),
        order: 10 + idx,
      });
    });

    stationeryBranch.push({
      id: 'stationery_sep_scanned',
      label: '',
      type: 'separator',
      order: 35,
    });

    // 4.2 Local Scanned Custom Disk Stationery (.cds, .cdxml, .json)
    const scanned = documentStore.stationeryList || [];
    const customScanned = scanned.filter(s => !s.is_builtin);
    if (customScanned.length > 0) {
      customScanned.forEach((s, idx) => {
        stationeryBranch.push({
          id: `stationery_file:${s.file_path}`,
          commandId: `stationery_file:${s.file_path}`,
          label: `📄 ${s.name} (${s.format.toUpperCase()})`,
          order: 36 + idx,
        });
      });
    } else {
      stationeryBranch.push({
        id: 'no_custom_stationery',
          label: t('menu.stationery.none', '(No custom stationery files)'),
        disabled: true,
        order: 36,
      });
    }

    stationeryBranch.push({
      id: 'stationery_sep_actions',
      label: '',
      type: 'separator',
      order: 70,
    });

    // 4.3 Action commands
    stationeryBranch.push({
      id: 'file.stationery_browse',
      commandId: 'file.stationery_browse',
        label: t('menu.stationery.browse', '📂 Browse Stationery from Disk...'),
      order: 71,
    });
    stationeryBranch.push({
      id: 'file.stationery_open_folder',
      commandId: 'file.stationery_open_folder',
        label: t('menu.stationery.folder', '📁 Open Stationery Folder'),
      order: 72,
    });
    stationeryBranch.push({
      id: 'file.stationery_refresh',
      commandId: 'file.stationery_refresh',
        label: t('menu.stationery.refresh', '🔄 Rescan Stationery'),
      order: 73,
    });

    // 5. Dynamic Open Samples Slot: relocated from File to ["Help", "Open Samples"]
    const samplesBranch = getOrCreateBranch(['Help', 'Open Samples']);
    const effectiveSamples = (documentStore.samplesList && documentStore.samplesList.length > 0)
      ? documentStore.samplesList
      : OFFICIAL_CHEMICAL_SAMPLES.map(meta => ({
          id: meta.id,
          command_id: meta.commandId,
          name: meta.name,
          en_name: meta.enName,
          file_name: meta.fileName,
          file_path: `samples/${meta.fileName}`,
          category: meta.category,
          description: meta.description,
          atom_count: meta.defaultAtoms,
          bond_count: meta.defaultBonds,
          file_size: 0,
        }));

    const CATEGORY_NAMES = [
      { key: 'Organic Reactions', label: 'Organic Reactions', order: 10 },
      { key: 'Structure & Stereochemistry', label: 'Structure & Stereochemistry', order: 20 },
      { key: 'Biochemical & Peptides', label: 'Biochemical & Peptides', order: 30 },
      { key: 'Cellular & Pathways', label: 'Cellular & Pathways', order: 40 },
      { key: 'ChemDraw Hotkeys & Guides', label: 'ChemDraw Hotkeys & Guides', order: 50 },
      { key: 'Custom Samples', label: 'Custom Samples', order: 60 },
    ];

    for (const cat of CATEGORY_NAMES) {
      const itemsInCat = effectiveSamples.filter(s => s.category === cat.key);
      if (itemsInCat.length > 0) {
        const catBranch = getOrCreateBranch(['Help', 'Open Samples', cat.label]);
        itemsInCat.forEach((s, idx) => {
          catBranch.push({
            id: s.command_id || `file.sample_${s.id}`,
            commandId: s.command_id || `file.sample_${s.id}`,
            label: i18nManager.getLocale() === 'zh-CN' ? s.name.split(' (')[0] : (s.en_name || s.name),
            order: 10 + idx,
          });
        });
      }
    }

    samplesBranch.push({
      id: 'samples_sep_actions',
      label: '',
      type: 'separator',
      order: 70,
    });
    samplesBranch.push({
      id: 'file.samples_open_folder',
      commandId: 'file.samples_open_folder',
      label: t('menu.samples.folder', '📁 Open Samples Folder'),
      order: 71,
    });
    samplesBranch.push({
      id: 'file.samples_refresh',
      commandId: 'file.samples_refresh',
      label: t('menu.samples.refresh', '🔄 Rescan Samples'),
      order: 72,
    });

    // 3. Top-level Plugins menu removed per UX design (marketplace accessible via top-right titlebar button)

    // 4. Collect declarative contributions from all installed/registered plugins
    const allPlugins = pluginRegistry.getAllPlugins();
    for (const manifest of allPlugins) {
      const contributes = manifest.contributes?.menus || [];
      for (const m of contributes) {
        const path = m.menu_path || (m.menu ? [m.menu.charAt(0).toUpperCase() + m.menu.slice(1)] : ['Plugins']);
        const branch = getOrCreateBranch(path);
        const cmdId = m.command_id || m.command || '';

        // Avoid duplicate toolbar, recent, or stationery items if already inserted
        if (cmdId.startsWith('toggle_toolbar_') && branch === toolbarsBranch) {
          continue;
        }
        if ((cmdId === 'file.clear_recent' || cmdId.startsWith('open_file:')) && branch === recentBranch) {
          continue;
        }
        if ((cmdId.startsWith('file.template_') || cmdId.startsWith('file.stationery_')) && branch === stationeryBranch) {
          continue;
        }
        if (
          RETIRED_TOOLBAR_MENU_CMDS.has(cmdId) ||
          cmdId.startsWith('file.apply_style_') ||
          cmdId === 'edit.clear_canvas' ||
          cmdId === 'edit.paste_mol' ||
          cmdId === 'edit.paste_cdxml' ||
          cmdId === 'edit.show_clipboard'
        ) {
          continue;
        }

        // Defensive check: avoid duplicate ID in branch
        if (cmdId && branch.some((it) => it.id === cmdId)) {
          continue;
        }

        branch.push({
          id: cmdId || `menu_${Date.now()}_${Math.random()}`,
          commandId: cmdId,
          label: cmdId ? t(`menu.${cmdId}`, m.label || cmdId) : (m.label || cmdId),
          shortcut: m.shortcut,
          order: m.order ?? 50,
          type: m.type || (m.checked !== undefined ? 'checkbox' : 'normal'),
          checked: m.checked,
        });
      }
    }

    // 4.1 Collect declarative contributions from Wasm sandbox microkernel plugins
    for (const wm of this.wasmContributions) {
      const path = wm.menu_path && wm.menu_path.length > 0 ? wm.menu_path : ['Plugins'];
      const branch = getOrCreateBranch(path);
      const cmdId = wm.command_id;
      if (wm.is_separator) {
        branch.push({
          id: `wasm_sep_${Math.random()}`,
          label: '',
          type: 'separator',
          order: wm.order ?? 50,
        });
      } else if (cmdId) {
        if (
          RETIRED_TOOLBAR_MENU_CMDS.has(cmdId) ||
          cmdId === 'edit.clear_canvas' ||
          cmdId === 'edit.paste_mol' ||
          cmdId === 'edit.paste_cdxml' ||
          cmdId === 'edit.show_clipboard'
        ) {
          continue;
        }
        if (!branch.some((it) => it.id === cmdId)) {
          branch.push({
            id: cmdId,
            commandId: cmdId,
            label: t(`menu.${cmdId}`, wm.label || cmdId),
            shortcut: wm.shortcut,
            order: wm.order ?? 50,
            type: 'normal',
          });
        }
      }
    }

    // 5. Append ad-hoc runtime contributions
    for (const m of this.customContributions) {
      const path = m.menu_path || ['Plugins'];
      const branch = getOrCreateBranch(path);
      const cmdId = m.command_id || m.command || '';
      if (cmdId && branch.some((it) => it.id === cmdId)) {
        continue;
      }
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

    // 6. Sort recursively by order and sanitize all nodes
    const sortAndSanitizeNodes = (nodes: MenuItemNode[], seenIds: Set<string>) => {
      nodes.sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
      for (const n of nodes) {
        // Sanitize shortcut
        if (n.shortcut) {
          const sc = n.shortcut.trim();
          n.shortcut = !sc.endsWith('+') ? sc : undefined;
        }

        // Deduplicate non-separator IDs across the entire native tree
        if (n.type !== 'separator') {
          if (seenIds.has(n.id)) {
            let counter = 2;
            while (seenIds.has(`${n.id}__${counter}`)) counter++;
            n.id = `${n.id}__${counter}`;
          }
          seenIds.add(n.id);
        }

        if (n.children && n.children.length > 0) {
          sortAndSanitizeNodes(n.children, seenIds);
        }
      }
    };

    delete rootNodes['Plugins'];
    delete rootNodes['n'];
    const result = Object.values(rootNodes);
    const globalSeenIds = new Set<string>();
    sortAndSanitizeNodes(result, globalSeenIds);
    return result;
  }

  /**
   * Universal command execution: dispatches command to toolbars, modals, or Wasm microkernel
   */
  public async dispatchCommand(commandId: string): Promise<boolean> {
    if (!commandId) return false;

    // 0. Converged core slot actions (File, Edit, View, Object, Structure)
    if (await executeMenuSlotAction(commandId)) {
      return true;
    }

    // 0. Recent workspaces & files dispatch
    if (commandId.startsWith('open_workspace:')) {
      const wsPath = commandId.replace('open_workspace:', '');
      await documentStore.loadWorkspace(wsPath);
      return true;
    }
    if (commandId.startsWith('open_file:')) {
      const filePath = commandId.replace('open_file:', '');
      await documentStore.openWorkspaceFile(filePath, { preview: false });
      return true;
    }
    if (commandId === 'file.clear_recent' || commandId === 'clear_recent') {
      await documentStore.clearRecentDocuments();
      for (const ws of [...documentStore.recentWorkspaces]) {
        documentStore.removeRecentWorkspace(ws);
      }
      return true;
    }

    // 0.1 Stationery from Disk & Presets dispatch
    if (commandId.startsWith('stationery_file:')) {
      const filePath = commandId.replace('stationery_file:', '');
      await documentStore.loadCustomStationery(filePath, true);
      return true;
    }
    if (commandId === 'file.stationery_browse' || commandId === 'browse_stationery') {
      await documentStore.browseStationeryFile(true);
      return true;
    }
    if (commandId === 'file.stationery_open_folder' || commandId === 'open_stationery_folder') {
      await documentStore.openStationeryDirectory();
      return true;
    }
    if (commandId === 'file.stationery_refresh' || commandId === 'rescan_stationery') {
      await documentStore.refreshStationery();
      return true;
    }
    if (commandId === 'file.apply_stationery_browse' || commandId === 'apply_stationery_browse') {
      await documentStore.browseStationeryFile(false);
      return true;
    }

    // 0.2 Official Samples dispatch
    if (commandId.startsWith('sample_file:')) {
      const filePath = commandId.replace('sample_file:', '');
      await documentStore.loadChemicalFile(filePath);
      return true;
    }
    if (commandId.startsWith('file.sample_') || commandId.startsWith('sample_')) {
      const sampleId = commandId.replace('file.sample_', '').replace('sample_', '');
      await documentStore.openSampleDocument(sampleId);
      return true;
    }
    if (commandId === 'file.samples_open_folder' || commandId === 'open_samples_folder') {
      await documentStore.openSamplesDirectory();
      return true;
    }
    if (commandId === 'file.samples_refresh' || commandId === 'rescan_samples') {
      await documentStore.refreshSamples();
      return true;
    }
    if (commandId.startsWith('file.stationery_preset_')) {
      const presetId = commandId.replace('file.stationery_preset_', '');
      await documentStore.openOrApplyStationeryPreset(presetId, true);
      return true;
    }
    if (commandId.startsWith('file.apply_style_') || commandId.startsWith('apply_style_')) {
      const raw = commandId.replace('file.apply_style_', '').replace('apply_style_', '');
      const presetMap: Record<string, string> = {
        acs: 'ACS1996',
        acs1996: 'ACS1996',
        adv_synth_catal: 'AdvSynthCatal',
        dark: 'DarkMode',
        dark_mode: 'DarkMode',
        idraw_styles: 'IDrawStyles',
        j_chin_chem_soc: 'JChinChemSoc',
        j_het_chem: 'JHetChem',
        j_mol_mod_1col: 'JMolMod1Col',
        j_mol_mod_2col: 'JMolMod2Col',
        labeled_monomers: 'LabeledMonomers',
        nature: 'NatureResearch',
        nature_research: 'NatureResearch',
        a4: 'NewA4',
        new_a4: 'NewA4',
        new_document: 'NewDocument',
        slide: 'NewSlide',
        new_slide: 'NewSlide',
        phytomedicine: 'Phytomedicine',
        rsc_1col: 'RSC1Col',
        rsc: 'RSC2Col',
        rsc_2col: 'RSC2Col',
        science_of_synthesis: 'ScienceOfSynthesis',
        terminal_carbons: 'ShowTerminalCarbons',
        synlett: 'SynthesisSynlett',
        verlag_helv: 'VerlagHelvChimActa',
        wiley: 'Wiley',
      };
      const targetPreset = presetMap[raw] || raw;
      await documentStore.openOrApplyStationeryPreset(targetPreset, false);
      return true;
    }
    if (commandId.startsWith('template_') || commandId.startsWith('file.template_')) {
      const raw = commandId.replace('file.template_', '').replace('template_', '');
      const presetMap: Record<string, string> = {
        acs: 'ACS1996',
        acs1996: 'ACS1996',
        adv_synth_catal: 'AdvSynthCatal',
        dark: 'DarkMode',
        dark_mode: 'DarkMode',
        idraw_styles: 'IDrawStyles',
        j_chin_chem_soc: 'JChinChemSoc',
        j_het_chem: 'JHetChem',
        j_mol_mod_1col: 'JMolMod1Col',
        j_mol_mod_2col: 'JMolMod2Col',
        labeled_monomers: 'LabeledMonomers',
        nature: 'NatureResearch',
        nature_research: 'NatureResearch',
        a4: 'NewA4',
        new_a4: 'NewA4',
        new_document: 'NewDocument',
        slide: 'NewSlide',
        new_slide: 'NewSlide',
        phytomedicine: 'Phytomedicine',
        rsc_1col: 'RSC1Col',
        rsc: 'RSC2Col',
        rsc_2col: 'RSC2Col',
        science_of_synthesis: 'ScienceOfSynthesis',
        terminal_carbons: 'ShowTerminalCarbons',
        synlett: 'SynthesisSynlett',
        verlag_helv: 'VerlagHelvChimActa',
        wiley: 'Wiley',
      };
      if (raw in presetMap) {
        documentStore.createNewDocumentFromPreset(presetMap[raw] as import('../types/chem').JournalPreset);
        return true;
      }
    }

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

    // 1.1 Dynamic commands registered by installed plugins (standalone_plugins & active extensions)
    if (await pluginRegistry.executeCommand(commandId)) {
      return true;
    }

    // 2. Modals & special UI dispatch
    if (commandId === 'plugins.open_manager' || commandId === 'open_plugin_manager') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager'));
      return true;
    }
    // Generic toggle command handler for dynamic toolbars and sidebar tabs
    if (commandId.endsWith('.toggle')) {
      const baseId = commandId.slice(0, -7);
      if (toolboxStore.toolbars[baseId]) {
        toolboxStore.toggleToolbar(baseId);
        return true;
      }
      if (pluginRegistry.isSidebarTabInstalled(baseId)) {
        if (toolboxStore.activeActivityTab === baseId && toolboxStore.sidebarVisible) {
          toolboxStore.toggleSidebar();
        } else {
          toolboxStore.setSidebarVisible(true);
          toolboxStore.setActiveActivityTab(baseId);
        }
        return true;
      }
    }
    if (commandId === 'toggle_inspector' || commandId === 'view.toggle_inspector') {
      workbenchLayoutStore.toggleSecondarySidebar();
      if (isTauri) {
        syncMenuChecked(commandId, workbenchLayoutStore.secondarySidebarVisible);
      }
      return true;
    }
    if (commandId === 'analysis_window' || commandId === 'view.analysis_window') {
      focusInspectorSection('analysis');
      return true;
    }
    if (commandId === 'properties_window' || commandId === 'view.properties_window') {
      focusInspectorSection('properties');
      return true;
    }
    if (commandId === 'info_window' || commandId === 'view.info_window') {
      focusInspectorSection('geometry');
      return true;
    }
    if (commandId === 'custom_zoom' || commandId === 'view.custom_zoom') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
      return true;
    }
    if (
      commandId === 'open_color_manager' ||
      commandId === 'view.open_color_manager' ||
      commandId === 'color_manager'
    ) {
      focusInspectorSection('color');
      return true;
    }
    if (
      commandId === 'open_font_manager' ||
      commandId === 'view.open_font_manager' ||
      commandId === 'font_manager'
    ) {
      focusInspectorSection('font');
      return true;
    }
    if (commandId === 'helm.open_sequence_builder' || commandId === 'open_helm_sequence_builder') {
      window.dispatchEvent(new CustomEvent('chemdraw-open-helm-sequence-builder'));
      return true;
    }
    if (
      commandId === 'toggle_splitter' ||
      commandId === 'view.toggle_splitter' ||
      commandId === 'add_splitter' ||
      commandId === 'view.split_right'
    ) {
      workbenchLayoutStore.splitEditor('right');
      return true;
    }
    if (commandId === 'view.split_down') {
      workbenchLayoutStore.splitEditor('down');
      return true;
    }
    if (commandId === 'view.split_left') {
      workbenchLayoutStore.splitEditor('left');
      return true;
    }
    if (commandId === 'view.split_up') {
      workbenchLayoutStore.splitEditor('up');
      return true;
    }
    if (commandId === 'view.layout_single') {
      workbenchLayoutStore.applyEditorGridLayout('single');
      return true;
    }
    if (commandId === 'view.layout_two_columns') {
      workbenchLayoutStore.applyEditorGridLayout('two_columns');
      return true;
    }
    if (commandId === 'view.layout_two_rows') {
      workbenchLayoutStore.applyEditorGridLayout('two_rows');
      return true;
    }
    if (commandId === 'view.layout_grid_2x2') {
      workbenchLayoutStore.applyEditorGridLayout('grid_2x2');
      return true;
    }
    if (commandId === 'view.reset_split_ratios') {
      workbenchLayoutStore.resetEditorSplitRatios();
      return true;
    }
    if (commandId === 'reset_layout' || commandId === 'view.reset_layout') {
      window.dispatchEvent(new CustomEvent('chemdraw-reset-layout'));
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
  (window as unknown as Record<string, unknown>).__CHEMDRAW_MENU_REGISTRY__ = menuRegistry;
}