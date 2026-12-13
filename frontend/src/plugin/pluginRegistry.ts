import type {
  ChemdrawPluginManifest,
  PluginContext,
  PluginInstance,
  PluginSlotType,
  CommandContribution,
  ToolContribution,
  ViewContribution,
  OverlayContribution,
} from './pluginTypes';
import { documentStore } from '../store/documentStore';
import { toolboxStore } from '../store/toolboxStore';
import { externalPluginLoader } from './externalPluginLoader';

export interface MarketplacePluginItem {
  id: string;
  name: string;
  version: string;
  category: string;
  slotType: PluginSlotType;
  description: string;
  zipFileName: string;
  iconName?: string;
  manifest: ChemdrawPluginManifest;
}

// Vite dynamic glob: scans all local plugin manifests at compile time (Zero Hardcoding)
const internalPluginManifestModules = import.meta.glob<Record<string, unknown>>(
  '@plugins/*/plugin.json',
  { eager: true, import: 'default' }
);

const standalonePluginManifestModules = import.meta.glob<Record<string, unknown>>(
  '@standalone_plugins/*/plugin.json',
  { eager: true, import: 'default' }
);

function buildMarketplacePlugins(): MarketplacePluginItem[] {
  const mergedManifests: Record<string, ChemdrawPluginManifest> = {};

  const registerModule = (mod: Record<string, unknown>) => {
    if (mod && typeof mod.id === 'string' && typeof mod.name === 'string') {
      mergedManifests[mod.id] = mod as unknown as ChemdrawPluginManifest;
    }
  };

  for (const [, mod] of Object.entries(internalPluginManifestModules)) {
    registerModule(mod);
  }
  for (const [, mod] of Object.entries(standalonePluginManifestModules)) {
    registerModule(mod);
  }

  return Object.values(mergedManifests).map((manifest) => {
    const slotType: PluginSlotType =
      manifest.slot ||
      (manifest.slotConfig?.slot as PluginSlotType) ||
      (manifest.toolbar ? 'floating-toolbar' : manifest.type === 'language-pack' ? 'editor' : 'toolbar');

    let category = manifest.category || 'General';
    if (!manifest.category) {
      if (manifest.id.includes('copilot') || manifest.id.includes('ai')) {
        category = 'AI & Automation';
      } else if (manifest.type === 'language-pack' || manifest.id.includes('lang')) {
        category = 'Language Packs';
      } else if (slotType === 'sidebar') {
        category = 'Sidebars & Trees';
      } else if (slotType === 'bottom-panel') {
        category = 'Panels & Terminals';
      } else if (slotType === 'inspector') {
        category = 'Inspectors';
      } else {
        category = 'Chemical Drawing & Tools';
      }
    }

    const shortId = manifest.id.split('.').pop() || 'plugin';
    const zipFileName = `${shortId}_plugin.zip`;
    const iconName = manifest.slotConfig?.icon || (slotType === 'sidebar' ? 'Layers' : 'Puzzle');

    return {
      id: manifest.id,
      name: manifest.name,
      version: manifest.version || '1.0.0',
      category,
      slotType,
      description: manifest.description || '',
      zipFileName,
      iconName,
      manifest,
    };
  });
}

export const MARKETPLACE_PLUGINS: MarketplacePluginItem[] = buildMarketplacePlugins();

/**
 * Singleton Plugin Registry managing declarative extensions and lifecycle.
 */
class PluginRegistry {
  private plugins = new Map<string, PluginInstance>();
  private installedUserPlugins = new Map<string, ChemdrawPluginManifest>();
  private commandHandlers = new Map<string, () => void | Promise<void>>();
  private listeners = new Set<() => void>();

  constructor() {
    this.registerBuiltinCorePlugins();
    this.loadInstalledPlugins();
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
    window.dispatchEvent(new CustomEvent('chemdraw-plugin-changed'));
  }

  private loadInstalledPlugins() {
    try {
      const raw = localStorage.getItem('chemdraw_installed_plugins');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            let manifest: ChemdrawPluginManifest | undefined;
            if (typeof item === 'string') {
              const market = MARKETPLACE_PLUGINS.find(m => m.id === item);
              if (market) manifest = market.manifest;
            } else if (item && item.id) {
              manifest = item;
            }
            if (manifest) {
              this.installedUserPlugins.set(manifest.id, manifest);
              this.registerPlugin(manifest);
              externalPluginLoader.loadPlugin(manifest).then(() => {
                this.notify();
              }).catch(() => {});
            }
          }
        }
      }
    } catch {
      // ignore
    }
  }

  private saveInstalledPlugins() {
    try {
      const list = Array.from(this.installedUserPlugins.values());
      localStorage.setItem('chemdraw_installed_plugins', JSON.stringify(list));
    } catch {
      // ignore
    }
  }

  /**
   * Install a plugin from manifest
   */
  public async installPlugin(manifest: ChemdrawPluginManifest) {
    const hadLoaded = await externalPluginLoader.loadPlugin(manifest);
    const requiresUiBundle = Boolean(manifest.entry || manifest.toolbar || manifest.slot || manifest.slotConfig);
    if (!hadLoaded && requiresUiBundle && !manifest.contributes?.localizations?.length) {
      throw new Error(`Unable to load plugin entry bundle for "${manifest.id}"`);
    }

    this.installedUserPlugins.set(manifest.id, manifest);
    this.registerPlugin(manifest);
    this.saveInstalledPlugins();

    // Enable corresponding slot layout
    const slot = manifest.slot || manifest.slotConfig?.slot;
    const slotId = manifest.slotConfig?.id;

    if (slot === 'sidebar' && slotId) {
      toolboxStore.installPluginSidebarTab(slotId);
    }
    if (manifest.toolbar) {
      toolboxStore.registerDynamicToolbar({
        id: manifest.toolbar.id,
        title: manifest.toolbar.title || manifest.name,
        category: manifest.toolbar.category || 'plugin',
        visible: false,
        dock: manifest.toolbar.dock || 'floating',
        pos: manifest.toolbar.pos || { x: 300, y: 150 },
      });
    }

    this.notify();
  }

  /**
   * Uninstall an installed user plugin
   */
  public uninstallPlugin(pluginId: string) {
    const manifest = this.installedUserPlugins.get(pluginId);
    if (!manifest) return;

    externalPluginLoader.unloadPlugin(pluginId);

    this.installedUserPlugins.delete(pluginId);
    this.plugins.delete(pluginId);
    this.saveInstalledPlugins();

    // Disable corresponding slot layout
    const slot = manifest.slot || manifest.slotConfig?.slot;
    const slotId = manifest.slotConfig?.id;

    if (slot === 'sidebar' && slotId) {
      toolboxStore.uninstallPluginSidebarTab(slotId);
    }
    if (manifest.toolbar) {
      toolboxStore.unregisterDynamicToolbar(manifest.toolbar.id);
    }

    this.notify();
  }

  public isPluginInstalled(pluginId?: string): boolean {
    if (!pluginId) return false;
    return this.installedUserPlugins.has(pluginId);
  }

  public isSidebarTabInstalled(tabId: string): boolean {
    if (tabId === 'explorer' || tabId === 'search') return true;
    for (const manifest of this.installedUserPlugins.values()) {
      if (manifest.slot === 'sidebar' || manifest.slotConfig?.slot === 'sidebar') {
        if (manifest.slotConfig?.id === tabId) return true;
      }
    }
    return false;
  }

  public isBottomPanelInstalled(panelId: string): boolean {
    for (const manifest of this.installedUserPlugins.values()) {
      if (manifest.slot === 'bottom-panel' || manifest.slotConfig?.slot === 'bottom-panel') {
        if (manifest.slotConfig?.id === panelId) return true;
      }
    }
    return false;
  }

  public isInspectorSectionInstalled(sectionId: string): boolean {
    for (const manifest of this.installedUserPlugins.values()) {
      if (manifest.slot === 'inspector' || manifest.slotConfig?.slot === 'inspector') {
        if (manifest.slotConfig?.id === sectionId) return true;
      }
    }
    return false;
  }

  public getMarketplacePlugins(): MarketplacePluginItem[] {
    return MARKETPLACE_PLUGINS;
  }

  public getInstalledPlugins(): ChemdrawPluginManifest[] {
    return Array.from(this.installedUserPlugins.values());
  }

  public getInstalledUserPlugins(): ChemdrawPluginManifest[] {
    return Array.from(this.installedUserPlugins.values());
  }

  /**
   * Register a new plugin manifest and optional activate/deactivate lifecycle hooks
   */
  public registerPlugin(
    manifest: ChemdrawPluginManifest,
    activate?: (ctx: PluginContext) => Promise<void> | void,
    deactivate?: () => Promise<void> | void
  ) {
    const instance: PluginInstance = {
      manifest,
      activated: false,
      activate,
      deactivate,
    };

    this.plugins.set(manifest.id, instance);

    if (
      manifest.activationEvents?.includes('*') ||
      manifest.activationEvents?.includes('onStartup')
    ) {
      this.activatePlugin(manifest.id);
    }
  }

  public async activatePlugin(pluginId: string): Promise<boolean> {
    const plugin = this.plugins.get(pluginId);
    if (!plugin) return false;
    if (plugin.activated) return true;

    try {
      if (plugin.activate) {
        const ctx: PluginContext = {
          pluginId,
          getMolecule: () => {
            const doc = documentStore.activeDoc;
            return doc ? doc.molecule : { atoms: [], bonds: [] };
          },
          applyTransaction: (op) => {
            documentStore.applyTransaction(op);
          },
          registerCommand: (commandId, handler) => {
            this.commandHandlers.set(commandId, handler);
          },
          activeTool: documentStore.activeTool,
          setActiveTool: (tool) => {
            documentStore.setActiveTool(tool);
          },
        };
        await plugin.activate(ctx);
      }
      plugin.activated = true;
      return true;
    } catch {
      return false;
    }
  }

  public getAllPlugins(): ChemdrawPluginManifest[] {
    return Array.from(this.plugins.values()).map((p) => p.manifest);
  }

  public getContributedCommands(): CommandContribution[] {
    const commands: CommandContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.commands) {
        commands.push(...p.manifest.contributes.commands);
      }
    }
    return commands;
  }

  public getContributedTools(): ToolContribution[] {
    const tools: ToolContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.tools) {
        tools.push(...p.manifest.contributes.tools);
      }
    }
    return tools;
  }

  public getContributedViews(): ViewContribution[] {
    const views: ViewContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.views) {
        views.push(...p.manifest.contributes.views);
      }
    }
    return views;
  }

  public getContributedOverlays(): OverlayContribution[] {
    const overlays: OverlayContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.overlays) {
        overlays.push(...p.manifest.contributes.overlays);
      }
    }
    return overlays;
  }

  /**
   * Register default built-in core framework plugins (ChemTools, Properties, NMR, Overlays)
   * Dispatches via events without directly importing internal plugin stores.
   */
  private registerBuiltinCorePlugins() {
    this.registerPlugin({
      id: 'chemdraw.builtin.chemtools',
      name: 'Chemical Drawing Tools',
      version: '1.0.0',
      description: 'Standard chemical drawing tools (Single, Double, Triple, Wedges, Rings, Arrows, Brackets)',
      activationEvents: ['onStartup'],
      contributes: {
        tools: [
          { id: 'single', label: 'Single Bond', icon: 'Slash', category: 'bond', shortcut: '1' },
          { id: 'double', label: 'Double Bond', icon: 'Equal', category: 'bond', shortcut: '2' },
          { id: 'triple', label: 'Triple Bond', icon: 'Menu', category: 'bond', shortcut: '3' },
          { id: 'wedge', label: 'Wedge Bond', icon: 'Play', category: 'bond', shortcut: 'w' },
          { id: 'dash', label: 'Hash Bond', icon: 'Square', category: 'bond', shortcut: 'd' },
          { id: 'ring_benzene', label: 'Benzene', icon: 'Hexagon', category: 'ring', shortcut: 'b' },
          { id: 'ring_cyclopentane', label: 'Cyclopentane', icon: 'Pentagon', category: 'ring' },
          { id: 'ring_cyclohexane', label: 'Cyclohexane', icon: 'Hexagon', category: 'ring' },
        ],
      },
    });

    this.registerPlugin(
      {
        id: 'chemdraw.builtin.properties',
        name: 'Chemical Properties Inspector',
        version: '1.0.0',
        description: 'Instant calculation of molecular formula, molecular weight, elemental analysis, exact mass',
        activationEvents: ['*'],
        contributes: {
          views: [
            { id: 'properties', title: 'Chemical Properties', location: 'sidebar', icon: 'Calculator' },
          ],
          commands: [
            { id: 'chemdraw.properties.refresh', title: 'Refresh Chemical Properties', category: 'Structure' },
          ],
        },
      },
      (ctx) => {
        ctx.registerCommand('chemdraw.properties.refresh', () => {
          window.dispatchEvent(new CustomEvent('chemdraw-refresh-analysis'));
        });
      }
    );

    this.registerPlugin(
      {
        id: 'chemdraw.builtin.nmr',
        name: 'NMR Spectrum Predictor',
        version: '1.0.0',
        description: 'Interactive 1H and 13C NMR chemical shift and multiplicity spectrum simulation',
        activationEvents: ['*'],
        contributes: {
          views: [
            { id: 'nmr', title: 'NMR Predictor', location: 'panel', icon: 'Activity' },
          ],
          commands: [
            { id: 'chemdraw.nmr.predict1h', title: 'Predict 1H NMR', category: 'Analysis' },
            { id: 'chemdraw.nmr.predict13c', title: 'Predict 13C NMR', category: 'Analysis' },
          ],
        },
      },
      (ctx) => {
        ctx.registerCommand('chemdraw.nmr.predict1h', () => {
          window.dispatchEvent(new CustomEvent('chemdraw-predict-nmr', { detail: { nucleus: '1H' } }));
        });
        ctx.registerCommand('chemdraw.nmr.predict13c', () => {
          window.dispatchEvent(new CustomEvent('chemdraw-predict-nmr', { detail: { nucleus: '13C' } }));
        });
      }
    );

    this.registerPlugin(
      {
        id: 'chemdraw.builtin.overlays',
        name: 'CAD Viewport Overlays',
        version: '1.0.0',
        description: 'CAD-grade Crosshair hairline, mm/px Rulers, and Grid snapping aids',
        activationEvents: ['onStartup'],
        contributes: {
          overlays: [
            { id: 'crosshair', title: 'Crosshair', enabledByDefault: false },
            { id: 'ruler', title: 'Ruler', enabledByDefault: false },
            { id: 'grid', title: 'Grid', enabledByDefault: true },
          ],
        },
      }
    );
  }
}

export const pluginRegistry = new PluginRegistry();

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__CHEMDRAW_PLUGIN_REGISTRY__ = pluginRegistry;
}
