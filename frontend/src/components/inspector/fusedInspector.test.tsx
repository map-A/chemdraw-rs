import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { InspectorPanel } from './InspectorPanel';
import { computeFallbackGeometry } from './LiveGeometryStrip';
import { featureRegistry } from '../../plugin/featureRegistry';
import { MARKETPLACE_PLUGINS } from '../../plugin/pluginRegistry';
import { menuRegistry } from '../../plugin/menuRegistry';
import { documentStore } from '../../store/documentStore';
import { workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { i18nManager } from '../../i18n';

describe('Built-in fused Right Panel Inspector (migrated from View -> Windows)', () => {
  beforeEach(() => {
    i18nManager.setLocale('en-US');
    localStorage.setItem('chemdraw_inspector_geometry_collapsed', '0');
    const doc = documentStore.ensureDoc('fused-inspector-test');
    documentStore.setActiveDocument(doc.id);
    doc.molecule = {
      atoms: [
        { id: 1, element: 'C', pos: [100, 200], charge: 0 },
        { id: 2, element: 'C', pos: [142, 200], charge: 0 },
        { id: 3, element: 'O', pos: [163, 163.63], charge: 0 },
      ],
      bonds: [
        { id: 10, source: 1, target: 2, bond_type: 'Single' },
        { id: 11, source: 2, target: 3, bond_type: 'Single' },
      ],
      texts: [],
      arrows: [],
      brackets: [],
      shapes: [],
    };
    documentStore.clearSelection(doc.id);
  });

  it('registers Inspector natively in featureRegistry and removes retired plugins/modals from marketplace', () => {
    expect(featureRegistry.getPanel('inspector')).toBe(InspectorPanel);
    expect(featureRegistry.getModal('analysis_window')).toBeUndefined();
    expect(featureRegistry.getModal('chemical_properties_window')).toBeUndefined();
    expect(featureRegistry.getModal('info_window')).toBeUndefined();

    const marketIds = MARKETPLACE_PLUGINS.map((m) => m.id);
    expect(marketIds).not.toContain('chemdraw.plugin.inspector');
    expect(marketIds).not.toContain('chemdraw.plugin.font_manager');
    expect(marketIds).not.toContain('chemdraw.plugin.color_palette');
  });

  it('computes live CAD geometry metrics for whole canvas, 2-atom distance, and 3-atom angle', () => {
    const doc = documentStore.activeDoc!;
    const canvasGeo = computeFallbackGeometry(doc.molecule, []);
    expect(canvasGeo.mode).toBe('canvas');
    expect(canvasGeo.atomCount).toBe(3);
    expect(canvasGeo.widthPt).toBe(63);

    const pairGeo = computeFallbackGeometry(doc.molecule, [
      doc.molecule.atoms[0],
      doc.molecule.atoms[1],
    ]);
    expect(pairGeo.mode).toBe('pair');
    expect(pairGeo.lengthAngstrom).toBe(1.54);
    expect(pairGeo.angleDeg).toBe(0);

    const tripletGeo = computeFallbackGeometry(doc.molecule, doc.molecule.atoms);
    expect(tripletGeo.mode).toBe('triplet');
    expect(tripletGeo.angleDeg).toBeCloseTo(120, 0);
  });

  it('fuses Geometry Strip, Color Palette, Font Typography, and Analysis & Props with smart below-structure stamping', async () => {
    const spyStamp = vi.spyOn(documentStore, 'addTextAnnotation').mockImplementation(() => 1);

    render(<InspectorPanel />);

    // 1. Live Geometry Strip + Style & Theme inline cards visible with 0 selection
    expect(screen.getByTestId('inspector-live-geometry')).toBeDefined();
    expect(screen.getByTestId('inspector-color-palette-card')).toBeDefined();
    expect(screen.getByTestId('inspector-font-typography-card')).toBeDefined();

    // 2. Legacy command redirects auto-open SecondarySideBar & switch to Analysis & Props tab
    workbenchLayoutStore.toggleSecondarySidebar(false);
    expect(workbenchLayoutStore.secondarySidebarVisible).toBe(false);

    await menuRegistry.dispatchCommand('view.properties_window');
    expect(workbenchLayoutStore.secondarySidebarVisible).toBe(true);

    await waitFor(() => {
      expect(screen.getByTestId('inspector-analysis-props')).toBeDefined();
    });
    expect(screen.getByText('Elemental & Mass Analysis')).toBeDefined();
    expect(screen.getByText('Physicochemical Properties')).toBeDefined();

    // 3. Stamp to Canvas places caption centered beneath the molecule bounding box (maxY=200 -> y=228)
    const stampBtn = screen.getByText('Stamp to Canvas');
    fireEvent.click(stampBtn);

    await waitFor(() => {
      expect(spyStamp).toHaveBeenCalledTimes(1);
    });
    const stampedPayload = spyStamp.mock.calls[0]?.[0];
    expect(stampedPayload?.pos?.[1]).toBe(228);

    spyStamp.mockRestore();
  });
});
