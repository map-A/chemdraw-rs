import type { FeatureModule } from './featureRegistry';
import { featureRegistry } from './featureRegistry';
import type { ChemdrawPluginManifest } from './pluginTypes';
import { i18nManager } from '../i18n';

// Vite lazy module loaders (code-split chunks, only fetched and evaluated on demand when plugin is installed or activated)
const standaloneLoaders = import.meta.glob<FeatureModule>(
  '../../../standalone_plugins/*/src/index.ts'
);

class ExternalPluginLoader {
  private loadedPlugins = new Map<string, FeatureModule>();

  /**
   * Dynamically loads and activates an external/standalone plugin.
   */
  public async loadPlugin(manifest: ChemdrawPluginManifest): Promise<boolean> {
    const pluginId = manifest.id;
    if (this.loadedPlugins.has(pluginId)) {
      return true;
    }

    try {
      const loader = this.findLoaderForPlugin(manifest);
      if (!loader) {
        return false;
      }

      // Execute dynamic code-split chunk import
      const module = await loader();
      this.loadedPlugins.set(pluginId, module);

      // Register views, modals, and toolbars into featureRegistry
      featureRegistry.registerPluginModule(module);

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
   * Unloads an external plugin and unregisters its components from featureRegistry.
   */
  public unloadPlugin(pluginId: string): void {
    const module = this.loadedPlugins.get(pluginId);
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

    this.loadedPlugins.delete(pluginId);
  }

  private findLoaderForPlugin(manifest: ChemdrawPluginManifest) {
    const pluginId = manifest.id.toLowerCase();
    const cleanId = pluginId.replace(/^chemdraw\.plugin\./, '').replace(/_/g, '-');
    const rawId = pluginId.replace(/^chemdraw\.plugin\./, '');

    for (const [filePath, loader] of Object.entries(standaloneLoaders)) {
      const lowerPath = filePath.toLowerCase();
      if (
        lowerPath.includes(cleanId) ||
        lowerPath.includes(rawId) ||
        lowerPath.includes(pluginId)
      ) {
        return loader;
      }
    }
    return undefined;
  }
}

export const externalPluginLoader = new ExternalPluginLoader();
