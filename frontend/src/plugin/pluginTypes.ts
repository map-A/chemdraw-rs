import type { Molecule, ChemTool } from '../types/chem';
import type { ChemOp } from '@/core';

/**
 * ChemDraw Plugin Manifest format following VS Code / Figma declarative contribution specifications.
 */
export type PluginSlotType = 'sidebar' | 'bottom-panel' | 'floating-toolbar' | 'inspector' | 'editor';

export interface PluginSlotContribution {
  slot: PluginSlotType;
  id: string;
  title: string;
  icon?: string;
  description?: string;
  entry?: string;
}

export interface LocalizationContribution {
  locale: string;
  name: string;
  translations?: Record<string, string>;
  path?: string;
}

export interface ToolbarContribution {
  id: string;
  title?: string;
  category?: 'main' | 'standard' | 'other' | 'window' | 'plugin';
  dock?: 'floating' | 'top' | 'left' | 'right' | 'bottom';
  pos?: { x: number; y: number };
  defaultWidth?: number;
  minWidth?: number;
}

export interface ChemdrawPluginManifest {
  id: string;
  name: string;
  version: string;
  description: string;
  category?: string;
  author?: string;
  homepage?: string;
  icon?: string;
  activationEvents?: string[];
  type?: string;
  entry?: {
    ui?: string;
    main?: string;
  } | string;
  slot?: PluginSlotType;
  slotConfig?: PluginSlotContribution;
  toolbar?: ToolbarContribution;
  contributes?: {
    slots?: PluginSlotContribution[];
    toolbars?: ToolbarContribution[];
    commands?: CommandContribution[];
    tools?: ToolContribution[];
    views?: ViewContribution[];
    overlays?: OverlayContribution[];
    templates?: TemplateContribution[];
    menus?: MenuContribution[];
    localizations?: LocalizationContribution[];
  };
}

export interface CommandContribution {
  id: string;
  title: string;
  description?: string;
  category?: string;
  shortcut?: string;
  icon?: string;
}

export interface ToolContribution {
  id: string;
  label: string;
  icon: string;
  category: 'bond' | 'ring' | 'atom' | 'charge' | 'arrow' | 'bracket' | 'query' | 'other';
  shortcut?: string;
}

export interface ViewContribution {
  id: string;
  title: string;
  location: 'sidebar' | 'secondary' | 'panel' | 'dialog';
  icon?: string;
  defaultVisible?: boolean;
}

export interface OverlayContribution {
  id: string;
  title: string;
  enabledByDefault?: boolean;
}

export interface TemplateContribution {
  id: string;
  name: string;
  category: string;
  smiles?: string;
}

export interface MenuContribution {
  command?: string;
  command_id?: string;
  menu?: string;
  menu_path?: string[];
  label?: string;
  shortcut?: string;
  group?: string;
  order?: number;
  type?: 'normal' | 'checkbox' | 'separator';
  checked?: boolean;
}

/**
 * Headless execution context passed to plugin activate()
 */
export interface PluginContext {
  pluginId: string;
  getMolecule: () => Molecule;
  applyTransaction: (op: ChemOp) => void;
  registerCommand: (commandId: string, handler: () => void | Promise<void>) => void;
  activeTool: ChemTool;
  setActiveTool: (tool: ChemTool) => void;
  canvas?: unknown;
}

/**
 * Runtime instantiated plugin wrapper
 */
export interface PluginInstance {
  manifest: ChemdrawPluginManifest;
  activated: boolean;
  activate?: (ctx: PluginContext) => Promise<void> | void;
  deactivate?: () => Promise<void> | void;
}
