import { structureAnalysisStore } from "@plugins/structure_analysis/ui";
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

export const MARKETPLACE_PLUGINS: MarketplacePluginItem[] = [
  // 1. Sidebar Slot Plugins
  {
    id: 'chemdraw.plugin.ai_copilot',
    name: 'Copilot',
    version: '1.0.0',
    category: 'AI & Automation',
    slotType: 'sidebar',
    description: ' ChemDraw-RS:  Claude OpenAI DeepSeek API，、、//，。',
    zipFileName: 'chemdraw_ai_copilot.cdxpkg',
    iconName: 'Bot',
    manifest: {
      id: 'chemdraw.plugin.ai_copilot',
      name: 'Copilot',
      version: '1.0.0',
      description: ' ChemDraw-RS:  Claude OpenAI DeepSeek API，、、//，。',
      author: 'ChemDraw-RS Community',
      type: 'sidebar',
      slot: 'sidebar',
      slotConfig: {
        slot: 'sidebar',
        id: 'ai_copilot',
        title: 'AI  (Copilot)',
        icon: 'Bot',
      },
      contributes: {
        menus: [
          {
            menu_path: ['Tools', 'AI '],
            command_id: 'ai_copilot.toggle',
            label: '🤖  AI  (Copilot)...',
            shortcut: 'CommandOrControl+Shift+A',
            order: 1,
          },
        ],
        commands: [
          {
            id: 'ai_copilot.toggle',
            title: ' AI ',
            description: ' AI /',
          },
        ],
      },
    },
  },
  {
    id: 'chemdraw.plugin.retrosynthesis',
    name: 'Retrosynthesis Tree',
    version: '1.0.0',
    category: '',
    slotType: 'sidebar',
    description: '、、。',
    zipFileName: 'retrosynthesis_plugin.zip',
    iconName: 'GitFork',
    manifest: {
      id: 'chemdraw.plugin.retrosynthesis',
      name: 'Retrosynthesis Tree',
      version: '1.0.0',
      description: '、、。',
      author: 'ChemDraw-RS Official',
      slot: 'sidebar',
      slotConfig: { slot: 'sidebar', id: 'retrosynthesis', title: ' (Retrosynthesis)', icon: 'GitFork' },
    },
  },
  {
    id: 'chemdraw.plugin.eln',
    name: 'Lab Notebook',
    version: '1.0.0',
    category: '',
    slotType: 'sidebar',
    description: '，、TLC  Markdown 。',
    zipFileName: 'eln_plugin.zip',
    iconName: 'BookMarked',
    manifest: {
      id: 'chemdraw.plugin.eln',
      name: 'Lab Notebook',
      version: '1.0.0',
      description: '，、TLC  Markdown 。',
      author: 'ChemDraw-RS Official',
      slot: 'sidebar',
      slotConfig: { slot: 'sidebar', id: 'eln', title: 'ELN  (Notebook)', icon: 'BookMarked' },
    },
  },
  {
    id: 'chemdraw.plugin.chem_library',
    name: 'Screening Drawer',
    version: '1.0.0',
    category: '',
    slotType: 'sidebar',
    description: '、FDA 、， Lipinski 。',
    zipFileName: 'chem_library_plugin.zip',
    iconName: 'Layers',
    manifest: {
      id: 'chemdraw.plugin.chem_library',
      name: 'Screening Drawer',
      version: '1.0.0',
      description: '、FDA 、， Lipinski 。',
      author: 'ChemDraw-RS Official',
      slot: 'sidebar',
      slotConfig: { slot: 'sidebar', id: 'library', title: ' (Library)', icon: 'Layers' },
    },
  },

  // 2. Bottom-Panel Slot Plugins
  {
    id: 'chemdraw.plugin.chemscript',
    name: 'ChemScript REPL',
    version: '1.0.0',
    category: '',
    slotType: 'bottom-panel',
    description: 'Python JavaScript ，、、MMFF94 。',
    zipFileName: 'chemdraw_chemscript.cdxpkg',
    iconName: 'Terminal',
    manifest: {
      id: 'chemdraw.plugin.chemscript',
      name: 'ChemScript REPL',
      version: '1.0.0',
      description: 'Python JavaScript ，、、MMFF94 。',
      author: 'ChemDraw-RS Official',
      slot: 'bottom-panel',
      slotConfig: { slot: 'bottom-panel', id: 'chemscript', title: '🐍 Python ChemScript', icon: 'Terminal' },
    },
  },
  {
    id: 'chemdraw.plugin.dft_monitor',
    name: 'DFT Monitor',
    version: '1.0.0',
    category: '',
    slotType: 'bottom-panel',
    description: ' (B3LYP wB97X-D PBE0) ， SCF 、HOMO/LUMO  Gaussian 。',
    zipFileName: 'dft_monitor_plugin.zip',
    iconName: 'Activity',
    manifest: {
      id: 'chemdraw.plugin.dft_monitor',
      name: 'DFT Monitor',
      version: '1.0.0',
      description: ' (B3LYP wB97X-D PBE0) ， SCF 、HOMO/LUMO  Gaussian 。',
      author: 'ChemDraw-RS Official',
      slot: 'bottom-panel',
      slotConfig: { slot: 'bottom-panel', id: 'dft_monitor', title: '⚛ DFT ', icon: 'Activity' },
    },
  },

  // 3. Inspector Slot Plugins
  {
    id: 'chemdraw.plugin.crystal_cell',
    name: 'Crystal Cell',
    version: '1.0.0',
    category: '',
    slotType: 'inspector',
    description: ':  230 、、 V 。',
    zipFileName: 'crystal_cell_plugin.zip',
    iconName: 'Boxes',
    manifest: {
      id: 'chemdraw.plugin.crystal_cell',
      name: 'Crystal Cell',
      version: '1.0.0',
      description: ':  230 、、 V 。',
      author: 'ChemDraw-RS Official',
      slot: 'inspector',
      slotConfig: { slot: 'inspector', id: 'crystal_cell', title: ' (Crystal Cell)', icon: 'Boxes' },
    },
  },
  {
    id: 'chemdraw.plugin.biomacromolecules',
    name: 'Biomacromolecules & HELM',
    version: '1.2.0',
    category: '',
    slotType: 'floating-toolbar',
    description: '、α-β-、、，PDB、HELMpI。',
    zipFileName: 'biomacromolecules_plugin.zip',
    iconName: 'Dna',
    manifest: {
      id: 'chemdraw.plugin.biomacromolecules',
      name: 'Biomacromolecules & HELM',
      version: '1.2.0',
      description: '、α-β-、、，PDB、HELMpI。',
      author: 'ChemDraw-RS Official',
      slot: 'inspector',
      toolbar: { id: 'biomacromolecules', title: ' (Biomacromolecules)', category: 'standard', dock: 'floating', pos: { x: 220, y: 140 } },
      slotConfig: { slot: 'inspector', id: 'biomacromolecules', title: ' (Residues & HELM)', icon: 'Dna' },
    },
  },

  // 4. Floating Toolbars Plugins
  {
    id: 'chemdraw.plugin.helm_monomer',
    name: 'HELM Monomers',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: '、 (A, C, G, U, T)、、，。',
    zipFileName: 'helm_monomer_plugin.zip',
    iconName: 'Dna',
    manifest: {
      id: 'chemdraw.plugin.helm_monomer',
      name: 'HELM Monomers',
      version: '1.0.0',
      description: '、 (A, C, G, U, T)、、，。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'helm', title: 'HELM  (HELM Monomers)', category: 'standard', dock: 'floating', pos: { x: 160, y: 100 } },
      contributes: {
        menus: [
          {
            menu_path: ['View', ' (Toolbars)'],
            command_id: 'toggle_toolbar_helm',
            label: 'HELM  (HELM Monomers)',
            type: 'checkbox',
            order: 30,
          },
          {
            menu_path: ['Structure', ' (Biopolymers)'],
            command_id: 'helm.open_sequence_builder',
            label: 'HELM  (HELM Builder)...',
            order: 20,
          },
        ],
      },
    },
  },
  {
    id: 'chemdraw.plugin.biodraw',
    name: 'BioDraw',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: '、、 DNA、 IgG 。',
    zipFileName: 'biodraw_plugin.zip',
    iconName: 'HeartPulse',
    manifest: {
      id: 'chemdraw.plugin.biodraw',
      name: 'BioDraw',
      version: '1.0.0',
      description: '、、 DNA、 IgG 。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'biodraw', title: 'BioDraw  (BioDraw)', category: 'standard', dock: 'floating', pos: { x: 200, y: 120 } },
    },
  },
  {
    id: 'chemdraw.plugin.chromatography',
    name: 'Chromatography TLC',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: ' TLC ，、、 Rf 。',
    zipFileName: 'chromatography_plugin.zip',
    iconName: 'FlaskConical',
    manifest: {
      id: 'chemdraw.plugin.chromatography',
      name: 'Chromatography TLC',
      version: '1.0.0',
      description: ' TLC ，、、 Rf 。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'chromatography', title: ' (Chromatography)', category: 'plugin', dock: 'floating', pos: { x: 260, y: 240 } },
    },
  },
  {
    id: 'chemdraw.plugin.orbitals',
    name: 'Orbitals',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: ' s、p、d 、π 。',
    zipFileName: 'orbitals_plugin.zip',
    iconName: 'CircleDot',
    manifest: {
      id: 'chemdraw.plugin.orbitals',
      name: 'Orbitals',
      version: '1.0.0',
      description: ' s、p、d 、π 。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'orbitals', title: ' (Orbitals)', category: 'plugin', dock: 'floating', pos: { x: 400, y: 380 } },
    },
  },
  {
    id: 'chemdraw.plugin.query_tools',
    name: 'Query Tools',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: ' Q、 A、 X、 M  Markush 。',
    zipFileName: 'query_tools_plugin.zip',
    iconName: 'Search',
    manifest: {
      id: 'chemdraw.plugin.query_tools',
      name: 'Query Tools',
      version: '1.0.0',
      description: ' Q、 A、 X、 M  Markush 。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'query_tools', title: ' (Query Tools)', category: 'plugin', dock: 'floating', pos: { x: 440, y: 420 } },
    },
  },
  {
    id: 'chemdraw.plugin.accessories',
    name: 'Accessories',
    version: '1.2.0',
    category: '',
    slotType: 'floating-toolbar',
    description: '、、、。',
    zipFileName: 'accessories_plugin.zip',
    iconName: 'Beaker',
    manifest: {
      id: 'chemdraw.plugin.accessories',
      name: 'Accessories',
      version: '1.0.0',
      description: '、、、。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'accessories', title: ' (Accessories)', category: 'plugin', dock: 'floating', pos: { x: 300, y: 220 } },
    },
  },
  {
    id: 'chemdraw.plugin.template_library',
    name: 'Templates',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: ' (、、 Hexose、)。',
    zipFileName: 'template_library_plugin.zip',
    iconName: 'BookOpen',
    manifest: {
      id: 'chemdraw.plugin.template_library',
      name: 'Templates',
      version: '1.0.0',
      description: ' (、、 Hexose、)。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'templates_plugin', title: ' (Templates)', category: 'plugin', dock: 'floating', pos: { x: 320, y: 240 } },
    },
  },
  {
    id: 'chemdraw.plugin.markush_query',
    name: 'Markush Query',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: 'Markush 、R1-R4 。',
    zipFileName: 'markush_query_plugin.zip',
    iconName: 'Compass',
    manifest: {
      id: 'chemdraw.plugin.markush_query',
      name: 'Markush Query',
      version: '1.0.0',
      description: 'Markush 、R1-R4 。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'markush_query', title: 'Markush ', category: 'plugin', dock: 'floating', pos: { x: 340, y: 260 } },
    },
  },
  {
    id: 'chemdraw.plugin.polymorph_monomers',
    name: 'Polymorph Monomers',
    version: '1.0.0',
    category: '',
    slotType: 'floating-toolbar',
    description: ' 20 、D-。',
    zipFileName: 'polymorph_monomers_plugin.zip',
    iconName: 'Package',
    manifest: {
      id: 'chemdraw.plugin.polymorph_monomers',
      name: 'Polymorph Monomers',
      version: '1.0.0',
      description: ' 20 、D-。',
      author: 'ChemDraw-RS Official',
      type: 'toolbar',
      toolbar: { id: 'polymorph_monomers', title: '/', category: 'plugin', dock: 'floating', pos: { x: 260, y: 140 } },
    },
  },
  {
    id: 'chemdraw.plugin.lang.ja',
    name: 'Japanese Language Pack',
    version: '1.0.0',
    category: '',
    slotType: 'editor',
    description: 'ChemDraw-RS のローカライゼーションパックプラグイン。',
    zipFileName: 'chemdraw_lang_ja.cdxpkg',
    iconName: 'Globe',
    manifest: {
      id: 'chemdraw.plugin.lang.ja',
      name: 'Japanese Language Pack',
      version: '1.0.0',
      description: 'ChemDraw-RS のローカライゼーションパックプラグイン。',
      author: 'ChemDraw-RS Community',
      type: 'language-pack',
      contributes: {
        localizations: [
          {
            locale: 'ja-JP',
            name: 'Japanese',
            translations: {
              'menu.file': 'ファイル',
              'menu.edit': '',
              'menu.view': '',
              'menu.object': 'オブジェクト',
              'menu.structure': '',
              'menu.spectroscopy': 'スペクトルと',
              'menu.tools': 'ツール',
              'menu.plugins': 'プラグインと',
              'menu.help': 'ヘルプ',
              'activity.explorer': 'エクスプローラー (Explorer)',
              'activity.search': ' (Search)',
              'settings.title': 'とシステム',
              'settings.language': ' (Display Language)',
              'status.ready': '',
            },
          },
        ],
      },
    },
  },
];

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
    this.installedUserPlugins.set(manifest.id, manifest);
    this.registerPlugin(manifest);
    this.saveInstalledPlugins();

    // Dynamically load external plugin components into featureRegistry
    await externalPluginLoader.loadPlugin(manifest);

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
   * Register default built-in core plugins (ChemTools, Properties, NMR, Overlays)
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
          { id: 'single', label: ' (Single)', icon: 'Slash', category: 'bond', shortcut: '1' },
          { id: 'double', label: ' (Double)', icon: 'Equal', category: 'bond', shortcut: '2' },
          { id: 'triple', label: ' (Triple)', icon: 'Menu', category: 'bond', shortcut: '3' },
          { id: 'wedge', label: ' (Wedge)', icon: 'Play', category: 'bond', shortcut: 'w' },
          { id: 'dash', label: ' (Dash)', icon: 'Square', category: 'bond', shortcut: 'd' },
          { id: 'ring_benzene', label: ' (Benzene)', icon: 'Hexagon', category: 'ring', shortcut: 'b' },
          { id: 'ring_cyclopentane', label: ' (Cyclopentane)', icon: 'Pentagon', category: 'ring' },
          { id: 'ring_cyclohexane', label: ' (Cyclohexane)', icon: 'Hexagon', category: 'ring' },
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
            { id: 'properties', title: '', location: 'sidebar', icon: 'Calculator' },
          ],
          commands: [
            { id: 'chemdraw.properties.refresh', title: '', category: 'Structure' },
          ],
        },
      },
      (ctx) => {
        ctx.registerCommand('chemdraw.properties.refresh', () => {
          structureAnalysisStore.refreshAnalysis();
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
            { id: 'nmr', title: '', location: 'panel', icon: 'Activity' },
          ],
          commands: [
            { id: 'chemdraw.nmr.predict1h', title: ' 1H-NMR ', category: 'Analysis' },
            { id: 'chemdraw.nmr.predict13c', title: ' 13C-NMR ', category: 'Analysis' },
          ],
        },
      },
      (ctx) => {
        ctx.registerCommand('chemdraw.nmr.predict1h', () => {
          structureAnalysisStore.refreshAnalysis();
        });
        ctx.registerCommand('chemdraw.nmr.predict13c', () => {
          structureAnalysisStore.refreshAnalysis();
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
            { id: 'crosshair', title: ' (Crosshair)', enabledByDefault: false },
            { id: 'ruler', title: 'CAD  (Ruler)', enabledByDefault: false },
            { id: 'grid', title: ' (Grid)', enabledByDefault: true },
          ],
        },
      }
    );
  }
}

export const pluginRegistry = new PluginRegistry();

if (typeof window !== 'undefined') {
  (window as any).__CHEMDRAW_PLUGIN_REGISTRY__ = pluginRegistry;
}