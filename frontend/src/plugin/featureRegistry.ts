import type { ComponentType } from 'react';
import { ObjectToolbar } from '../components/toolbars/ObjectToolbar';
import {
  CustomZoomModal,
  AnalysisWindowModal,
  ChemicalPropertiesModal,
  InfoWindowModal,
} from '../components/modals';

export interface FeatureModule {
  views?: Record<string, ComponentType<any>>;
  toolbars?: Record<string, ComponentType<any>>;
  modals?: Record<string, ComponentType<any>>;
  default?: {
    views?: Record<string, ComponentType<any>>;
    toolbars?: Record<string, ComponentType<any>>;
    modals?: Record<string, ComponentType<any>>;
  };
}

// Vite dynamic glob: scans all internal plugins under @plugins/*/ui/index.ts at build time
const pluginUiModules = import.meta.glob<FeatureModule>('@plugins/*/ui/index.ts', {
  eager: true,
});

class FeatureRegistry {
  private panelComponents: Map<string, ComponentType<any>> = new Map();
  private toolbarComponents: Map<string, ComponentType<any>> = new Map();
  private modalComponents: Map<string, ComponentType<any>> = new Map();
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
    this.toolbarComponents.set('object', ObjectToolbar);
    this.modalComponents.set('custom_zoom', CustomZoomModal);
    this.modalComponents.set('analysis_window', AnalysisWindowModal);
    this.modalComponents.set('chemical_properties_window', ChemicalPropertiesModal);
    this.modalComponents.set('info_window', InfoWindowModal);

    for (const [, mod] of Object.entries(pluginUiModules)) {
      this.registerPluginModuleInternal(mod);
    }
  }

  private registerPluginModuleInternal(mod: FeatureModule) {
    const views = mod.views || mod.default?.views;
    if (views) {
      for (const [id, comp] of Object.entries(views)) {
        this.panelComponents.set(id, comp);
      }
    }
    const toolbars = mod.toolbars || mod.default?.toolbars;
    if (toolbars) {
      for (const [id, comp] of Object.entries(toolbars)) {
        this.toolbarComponents.set(id, comp);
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
    this.registerPluginModuleInternal(mod);
    this.notify();
  }

  public getPanel(id: string): ComponentType<any> | undefined {
    return this.panelComponents.get(id);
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

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__CHEMDRAW_FEATURE_REGISTRY__ = featureRegistry;
}
