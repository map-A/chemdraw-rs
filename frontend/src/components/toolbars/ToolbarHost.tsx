import React from 'react';
import { featureRegistry } from '../../plugin/featureRegistry';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';

interface ToolbarHostProps {
  dock: DockPosition;
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

const IN_CANVAS_HOSTED_IDS = new Set(['main', 'chem_tools', 'quick', 'general']);

/**
 * Renders free-floating window-level toolbars, excluding `main` and `quick` which are mounted
 * as in-canvas magnetic CAD docks/capsules inside `#layout-slot-central`.
 */
export const ToolbarHost: React.FC<ToolbarHostProps> = ({ dock, onDragSnapChange }) => {
  const toolbox = useToolboxStore();
  const matchingToolbarIds = toolbox
    .getDockOrder(dock)
    .filter((id) => !IN_CANVAS_HOSTED_IDS.has(id));

  if (matchingToolbarIds.length === 0) return null;

  return (
    <>
      {matchingToolbarIds.map((id) => {
        const FeatToolbar = featureRegistry.getToolbar(id);
        if (FeatToolbar) {
          return <FeatToolbar key={id} onDragSnapChange={onDragSnapChange} />;
        }
        return null;
      })}
    </>
  );
};

/**
 * Canvas-scoped HUD Capsule Host for `Quick CAD Bar` (`toolbarId="quick"`).
 */
export const QuickCadHudHost: React.FC = () => {
  useToolboxStore();
  const QuickHudComp = featureRegistry.getToolbar('quick');
  if (!QuickHudComp) return null;
  return <QuickHudComp />;
};

/**
 * Canvas-scoped Magnetic Drawing Tool Dock Host for `Main Drawing Toolbox` (`toolbarId="main"`).
 */
export const MainChemToolsHost: React.FC = () => {
  useToolboxStore();
  const MainToolsComp = featureRegistry.getToolbar('main');
  if (!MainToolsComp) return null;
  return <MainToolsComp />;
};
