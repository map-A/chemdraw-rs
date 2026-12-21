import React from 'react';
import { featureRegistry } from '../../plugin/featureRegistry';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';

interface ToolbarHostProps {
  dock: DockPosition;
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

/**
 * Renders free-floating window-level toolbars, excluding `quick` which is mounted
 * as an in-canvas magnetic HUD capsule inside the central workbench viewport.
 */
export const ToolbarHost: React.FC<ToolbarHostProps> = ({ dock, onDragSnapChange }) => {
  const toolbox = useToolboxStore();
  const matchingToolbarIds = toolbox
    .getDockOrder(dock)
    .filter((id) => id !== 'quick' && id !== 'general');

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
 * Mounted inside `#layout-slot-central` so it automatically centers within the active canvas
 * regardless of left/right sidebar width changes.
 */
export const QuickCadHudHost: React.FC = () => {
  useToolboxStore();
  const QuickHudComp = featureRegistry.getToolbar('quick');
  if (!QuickHudComp) return null;
  return <QuickHudComp />;
};
