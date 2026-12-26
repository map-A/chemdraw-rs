import type { FeatureModule } from './featureRegistry';
import { featureRegistry } from './featureRegistry';
import type { ChemdrawPluginManifest } from './pluginTypes';
import { i18nManager } from '../i18n';

export type PluginModuleLoader = () => Promise<FeatureModule>;

// Eagerly index standalone (10 toolbars) & internal plugin manifests alongside lazy UI module loaders
const standalonePluginManifests = import.meta.glob<Record<string, unknown>>(
  '@standalone_plugins/*/plugin.json',
  { eager: true, import: 'default' }
);
const standalonePluginModules = import.meta.glob<FeatureModule>('@standalone_plugins/*/src/index.ts');

const internalPluginManifests = import.meta.glob<Record<string, unknown>>(
  '@plugins/*/plugin.json',
  { eager: true, import: 'default' }
);
const internalPluginModules = import.meta.glob<FeatureModule>('@plugins/*/ui/index.ts');

/**
 * Dynamic External Plugin Loader & Host Runtime.
 * 
 * Standalone and third-party plugins are installed dynamically by the user at runtime.
 * This loader provides public installation and registration APIs (dynamic import,
 * pre-registered loaders, or bundle URLs) without hardcoding repository filesystem paths.
 */
class ExternalPluginLoader {
  private customLoaders = new Map<string, PluginModuleLoader>();
  private loadedPlugins = new Map<string, FeatureModule>();

  constructor() {
    for (const [manifestPath, manifest] of Object.entries(standalonePluginManifests)) {
      const pluginId = typeof manifest?.id === 'string' ? manifest.id : '';
      if (!pluginId) continue;
      const entryPath = manifestPath.replace(/\/plugin\.json$/, '/src/index.ts');
      const loader = standalonePluginModules[entryPath];
      if (loader) {
        this.registerLoader(pluginId, loader);
      }
    }
    for (const [manifestPath, manifest] of Object.entries(internalPluginManifests)) {
      const pluginId = typeof manifest?.id === 'string' ? manifest.id : '';
      if (!pluginId) continue;
      const entryPath = manifestPath.replace(/\/plugin\.json$/, '/ui/index.ts');
      const loader = internalPluginModules[entryPath];
      if (loader && !this.customLoaders.has(this.normalizeId(pluginId))) {
        this.registerLoader(pluginId, loader);
      }
    }
  }

  public getLoadedModule(pluginId: string): FeatureModule | undefined {
    return this.loadedPlugins.get(this.normalizeId(pluginId));
  }

  /**
   * Registers a dynamic loader for an external plugin.
   * Can be called by plugin installers, dev sandboxes, or host extensions.
   */
  public registerLoader(pluginId: string, loader: PluginModuleLoader): void {
    this.customLoaders.set(this.normalizeId(pluginId), loader);
  }

  /**
   * Directly registers an already-imported or instantiated plugin module.
   */
  public registerModule(pluginId: string, module: FeatureModule): void {
    const normId = this.normalizeId(pluginId);
    this.loadedPlugins.set(normId, module);
    this.mountModule(module);
  }

  /**
   * Dynamically loads and activates an external plugin.
   * Resolves module from registered loaders, package bundle, or dynamic entry URL.
   */
  public async loadPlugin(manifest: ChemdrawPluginManifest): Promise<boolean> {
    const pluginId = manifest.id;
    const normId = this.normalizeId(pluginId);

    if (this.loadedPlugins.has(normId)) {
      return true;
    }

    try {
      let module: FeatureModule | undefined;

      // 1. Check if a dynamic loader was explicitly registered for this plugin
      const loader = this.customLoaders.get(normId);
      if (loader) {
        module = await loader();
      }

      // 2. If no pre-registered loader, check dynamic entry URL (e.g. CDN, Blob URL, or local server)
      if (!module && manifest.entry) {
        const entryPath =
          typeof manifest.entry === 'string'
            ? manifest.entry
            : manifest.entry.ui || manifest.entry.main;

        if (
          entryPath &&
          (entryPath.startsWith('http://') ||
            entryPath.startsWith('https://') ||
            entryPath.startsWith('blob:') ||
            entryPath.startsWith('data:'))
        ) {
          module = (await import(/* @vite-ignore */ entryPath)) as FeatureModule;
        }
      }

      if (!module) {
        if (manifest.contributes?.localizations && manifest.contributes.localizations.length > 0) {
          for (const loc of manifest.contributes.localizations) {
            i18nManager.registerLanguagePack(loc);
          }
          return true;
        }
        return false;
      }

      this.loadedPlugins.set(normId, module);
      this.mountModule(module);

      // Register localizations if plugin contributes language packs
      if (manifest.contributes?.localizations) {
        for (const loc of manifest.contributes.localizations) {
          i18nManager.registerLanguagePack(loc);
        }
      }

      return true;
    } catch (err) {
      console.error(`[ExternalPluginLoader] Failed to load plugin ${pluginId}:`, err);
      return false;
    }
  }

  /**
   * Installs and activates an external plugin from raw JavaScript bundle code.
   * Useful when unpacking a user-provided .zip / .cdxpkg archive containing an entry bundle.
   */
  public async installFromBundleCode(
    manifest: ChemdrawPluginManifest,
    bundleCode: string
  ): Promise<boolean> {
    try {
      const blob = new Blob([bundleCode], { type: 'application/javascript' });
      const blobUrl = URL.createObjectURL(blob);
      const module = (await import(/* @vite-ignore */ blobUrl)) as FeatureModule;
      URL.revokeObjectURL(blobUrl);

      this.registerModule(manifest.id, module);

      if (manifest.contributes?.localizations) {
        for (const loc of manifest.contributes.localizations) {
          i18nManager.registerLanguagePack(loc);
        }
      }

      return true;
    } catch (err) {
      console.error(`[ExternalPluginLoader] Failed to install plugin from bundle ${manifest.id}:`, err);
      return false;
    }
  }

  /**
   * Unloads an external plugin and unregisters its components from featureRegistry.
   */
  public unloadPlugin(pluginId: string): void {
    const normId = this.normalizeId(pluginId);
    const module = this.loadedPlugins.get(normId);
    if (!module) return;

    // Unregister views
    const views = module.views || module.default?.views;
    if (views) {
      for (const id of Object.keys(views)) {
        featureRegistry.unregisterPanel(id);
      }
    }

    // Unregister toolbars
    const toolbars = module.toolbars || module.default?.toolbars;
    if (toolbars) {
      for (const id of Object.keys(toolbars)) {
        featureRegistry.unregisterToolbar(id);
      }
    }

    // Unregister modals
    const modals = module.modals || module.default?.modals;
    if (modals) {
      for (const id of Object.keys(modals)) {
        featureRegistry.unregisterModal(id);
      }
    }

    this.loadedPlugins.delete(normId);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-plugin-unloaded', { detail: { pluginId } }));
    }
  }

  private mountModule(module: FeatureModule) {
    featureRegistry.registerPluginModule(module);
  }

  private normalizeId(pluginId: string): string {
    return pluginId.toLowerCase().trim();
  }
}

export const externalPluginLoader = new ExternalPluginLoader();
