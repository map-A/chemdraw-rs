/**
 * ChemDraw-RS Extensible Panel Registry
 * Aligned with GPUI panel architecture (chem-bridge/chemdraw-gpui/src/panels/registry.rs).
 */

import React from 'react';

export interface PanelDescriptor {
  id: string;
  title: string;
  icon?: string;
  defaultSlot?: 'PrimarySidebar' | 'SecondarySidebar' | 'BottomPanel';
  component: React.ComponentType;
}

class PanelRegistry {
  private panels: Map<string, PanelDescriptor> = new Map();

  public register(panel: PanelDescriptor): () => void {
    this.panels.set(panel.id, panel);
    return () => {
      this.panels.delete(panel.id);
    };
  }

  public get(id: string): PanelDescriptor | undefined {
    return this.panels.get(id);
  }

  public getAll(): PanelDescriptor[] {
    return Array.from(this.panels.values());
  }
}

export const panelRegistry = new PanelRegistry();
