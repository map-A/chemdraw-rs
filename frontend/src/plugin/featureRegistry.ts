import { useEffect, useState, type ComponentType } from 'react';
import { ChemToolsBox } from '../components/toolbars/chem_tools';
import { QuickCadHud } from '../components/toolbars/quick_toolbar';
import { InspectorPanel } from '../components/inspector/InspectorPanel';
import { CustomZoomModal } from '../components/modals';
import type { PluginContext } from './pluginTypes';

export interface FeatureModule {
  views?: Record<string, ComponentType<Record<string, unknown>>>;
  toolbars?: Record<string, ComponentType<Record<string, unknown>>>;
  modals?: Record<string, ComponentType<Record<string, unknown>>>;
  activate?: (ctx: PluginContext) => Promise<void> | void;
  deactivate?: () => Promise<void> | void;
  default?: {
    views?: Record<string, ComponentType<Record<string, unknown>>>;
    toolbars?: Record<string, ComponentType<Record<string, unknown>>>;
    modals?: Record<string, ComponentType<Record<string, unknown>>>;
    activate?: (ctx: PluginContext) => Promise<void> | void;
    deactivate?: () => Promise<void> | void;
  };
}

// Vite dynamic glob: scans built-in internal view/modal slices under @plugins/*/ui/index.ts.
// Note: Optional toolbars live in standalone_plugins/ and are mounted strictly on install via ExternalPluginLoader.
const pluginUiModules = import.meta.glob<FeatureModule>('@plugins/*/ui/index.ts', {
  eager: true,
});

class FeatureRegistry {
  private panelComponents: Map<string, ComponentType<Record<string, unknown>>> = new Map();
  private toolbarComponents: Map<string, ComponentType<Record<string, unknown>>> = new Map();
  private modalComponents: Map<string, ComponentType<Record<string, unknown>>> = new Map();
  private listeners = new Set<() => void>();

  constructor() {
    this.scanAndRegister();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  private scanAndRegister() {
    this.panelComponents.set('inspector', InspectorPanel as unknown as ComponentType<Record<string, unknown>>);
    this.toolbarComponents.set('main', ChemToolsBox as unknown as ComponentType<Record<string, unknown>>);
    this.toolbarComponents.set('quick', QuickCadHud as unknown as ComponentType<Record<string, unknown>>);
    this.modalComponents.set('custom_zoom', CustomZoomModal as unknown as ComponentType<Record<string, unknown>>);

    for (const [, mod] of Object.entries(pluginUiModules)) {
      this.registerPluginModuleInternal(mod, { includeToolbars: false });
    }
  }

  private registerPluginModuleInternal(
    mod: FeatureModule,
    options: { includeToolbars: boolean } = { includeToolbars: true }
  ) {
    const views = mod.views || mod.default?.views;
    if (views) {
      for (const [id, comp] of Object.entries(views)) {
        this.panelComponents.set(id, comp);
      }
    }
    if (options.includeToolbars) {
      const toolbars = mod.toolbars || mod.default?.toolbars;
      if (toolbars) {
        for (const [id, comp] of Object.entries(toolbars)) {
          this.toolbarComponents.set(id, comp);
        }
      }
    }
    const modals = mod.modals || mod.default?.modals;
    if (modals) {
      for (const [id, comp] of Object.entries(modals)) {
        this.modalComponents.set(id, comp);
      }
    }
  }

  public registerPluginModule(mod: FeatureModule) {
    this.registerPluginModuleInternal(mod, { includeToolbars: true });
    this.notify();
  }

  public getPanel(id: string): ComponentType<any> | undefined {
    const found = this.panelComponents.get(id);
    if (found) return found;
    if (id === 'inspector' && InspectorPanel) {
      this.panelComponents.set(
        'inspector',
        InspectorPanel as unknown as ComponentType<Record<string, unknown>>
      );
      return InspectorPanel;
    }
    return undefined;
  }

  public getAllPanels(): Record<string, ComponentType<any>> {
    const res: Record<string, ComponentType<any>> = {};
    for (const [k, v] of this.panelComponents.entries()) {
      res[k] = v;
    }
    return res;
  }

  public getToolbar(id: string): ComponentType<any> | undefined {
    return this.toolbarComponents.get(id);
  }

  public getAllToolbars(): Record<string, ComponentType<any>> {
    const res: Record<string, ComponentType<any>> = {};
    for (const [k, v] of this.toolbarComponents.entries()) {
      res[k] = v;
    }
    return res;
  }

  public getModal(id: string): ComponentType<any> | undefined {
    return this.modalComponents.get(id);
  }

  public getAllModals(): Record<string, ComponentType<any>> {
    const res: Record<string, ComponentType<any>> = {};
    for (const [k, v] of this.modalComponents.entries()) {
      res[k] = v;
    }
    return res;
  }

  public registerToolbar(id: string, comp: ComponentType<any>) {
    this.toolbarComponents.set(id, comp);
    this.notify();
  }

  public unregisterToolbar(id: string) {
    this.toolbarComponents.delete(id);
    this.notify();
  }

  public registerPanel(id: string, comp: ComponentType<any>) {
    this.panelComponents.set(id, comp);
    this.notify();
  }

  public unregisterPanel(id: string) {
    this.panelComponents.delete(id);
    this.notify();
  }

  public registerModal(id: string, comp: ComponentType<any>) {
    this.modalComponents.set(id, comp);
    this.notify();
  }

  public unregisterModal(id: string) {
    this.modalComponents.delete(id);
    this.notify();
  }
}

export const featureRegistry = new FeatureRegistry();

export function useFeatureRegistryVersion(): number {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    return featureRegistry.subscribe(() => {
      setVersion((v) => v + 1);
    });
  }, []);
  return version;
}

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__CHEMDRAW_FEATURE_REGISTRY__ = featureRegistry;
}
