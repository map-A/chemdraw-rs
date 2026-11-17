import React from 'react';
import { featureRegistry } from '../../plugin/featureRegistry';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';

interface ToolbarHostProps {
  dock: DockPosition;
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

export const ToolbarHost: React.FC<ToolbarHostProps> = ({ dock, onDragSnapChange }) => {
  const toolbox = useToolboxStore();
  const matchingToolbarIds = toolbox.getDockOrder(dock);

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
