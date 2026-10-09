import React from 'react';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
import { ChemToolsBox } from '../layout/ChemToolsBox';
import { QuickToolbar } from '../layout/QuickToolbar';

// Built-in Toolbars & Windows (Separate individual files)
import { StyleToolbar } from './builtin/StyleToolbar';
import { ObjectToolbar } from './builtin/ObjectToolbar';
import { StructureToolbar } from './builtin/StructureToolbar';
import { TextToolbar } from './builtin/TextToolbar';
import { HighlightColorToolbar } from './builtin/HighlightColorToolbar';
import { RingFillToolbar } from './builtin/RingFillToolbar';
import { ArrowsToolbar } from './builtin/ArrowsToolbar';
import { BracketsToolbar } from './builtin/BracketsToolbar';
import { ChainsToolbar } from './builtin/ChainsToolbar';
import { ChemicalSymbolsToolbar } from './builtin/ChemicalSymbolsToolbar';
import { ColorsToolbar } from './builtin/ColorsToolbar';
import { CurvesToolbar } from './builtin/CurvesToolbar';
import { DottedBondsToolbar } from './builtin/DottedBondsToolbar';
import { DrawingElementsToolbar } from './builtin/DrawingElementsToolbar';
import { FragmentsToolbar } from './builtin/FragmentsToolbar';
import { MultipleBondsToolbar } from './builtin/MultipleBondsToolbar';
import { PenToolsToolbar } from './builtin/PenToolsToolbar';
import { AnalysisWindow } from './builtin/AnalysisWindow';
import { ChemicalPropertiesWindow } from './builtin/ChemicalPropertiesWindow';
import { InfoWindow } from './builtin/InfoWindow';
import { PeriodicTableWindow } from './builtin/PeriodicTableWindow';
import { CharacterMapWindow } from './builtin/CharacterMapWindow';
import { Chem3DHotLinkWindow } from './builtin/Chem3DHotLinkWindow';
import { StoichiometryWindow } from './builtin/StoichiometryWindow';

// Plugin Toolbars (Separate modular plugins)
import { HelmToolbar } from './plugins/HelmToolbar';
import { BioDrawToolbar } from './plugins/BioDrawToolbar';
import { ChromatographyToolbar } from './plugins/ChromatographyToolbar';
import { OrbitalsToolbar } from './plugins/OrbitalsToolbar';
import { QueryToolsToolbar } from './plugins/QueryToolsToolbar';
import { AccessoriesToolbar } from './plugins/AccessoriesToolbar';
import { PolymorphMonomerToolbar } from './plugins/PolymorphMonomerToolbar';
import { TemplateLibraryToolbar } from './plugins/TemplateLibraryToolbar';
import { MarkushQueryToolbar } from './plugins/MarkushQueryToolbar';

interface ToolbarHostProps {
  dock: DockPosition;
  onDragSnapChange?: any;
}

export const ToolbarHost: React.FC<ToolbarHostProps> = ({ dock, onDragSnapChange }) => {
  const toolbox = useToolboxStore();

  const renderToolbarById = (id: string) => {
    switch (id) {
      // Core Primary Toolbars
      case 'main':
        return <ChemToolsBox key={id} onDragSnapChange={onDragSnapChange} />;
      case 'quick':
        return <QuickToolbar key={id} onDragSnapChange={onDragSnapChange} />;

      // Built-in Standard Toolbars
      case 'style':
        return <StyleToolbar key={id} />;
      case 'text':
        return <TextToolbar key={id} />;
      case 'object':
        return <ObjectToolbar key={id} />;
      case 'structure':
        return <StructureToolbar key={id} />;
      case 'highlight_color':
        return <HighlightColorToolbar key={id} />;
      case 'ring_fill':
        return <RingFillToolbar key={id} />;

      // Built-in Other Toolbars
      case 'arrows':
        return <ArrowsToolbar key={id} />;
      case 'brackets':
        return <BracketsToolbar key={id} />;
      case 'chains':
        return <ChainsToolbar key={id} />;
      case 'chemical_symbols':
        return <ChemicalSymbolsToolbar key={id} />;
      case 'colors':
        return <ColorsToolbar key={id} />;
      case 'curves':
        return <CurvesToolbar key={id} />;
      case 'dotted_bonds':
        return <DottedBondsToolbar key={id} />;
      case 'drawing_elements':
        return <DrawingElementsToolbar key={id} />;
      case 'fragments':
        return <FragmentsToolbar key={id} />;
      case 'multiple_bonds':
        return <MultipleBondsToolbar key={id} />;
      case 'pen_tools':
        return <PenToolsToolbar key={id} />;

      // Built-in Analysis & Diagnostic Floating Windows
      case 'analysis_window':
        return <AnalysisWindow key={id} />;
      case 'properties_window':
        return <ChemicalPropertiesWindow key={id} />;
      case 'info_window':
        return <InfoWindow key={id} />;
      case 'periodic_table_window':
        return <PeriodicTableWindow key={id} />;
      case 'character_map_window':
        return <CharacterMapWindow key={id} />;
      case 'chem3d_window':
        return <Chem3DHotLinkWindow key={id} />;
      case 'stoichiometry_window':
        return <StoichiometryWindow key={id} />;

      // Modular Plugins
      case 'helm':
        return <HelmToolbar key={id} />;
      case 'biodraw':
        return <BioDrawToolbar key={id} />;
      case 'chromatography':
        return <ChromatographyToolbar key={id} />;
      case 'orbitals':
        return <OrbitalsToolbar key={id} />;
      case 'query_tools':
        return <QueryToolsToolbar key={id} />;
      case 'accessories':
        return <AccessoriesToolbar key={id} />;
      case 'polymorph_monomers':
        return <PolymorphMonomerToolbar key={id} />;
      case 'templates_plugin':
        return <TemplateLibraryToolbar key={id} />;
      case 'markush_query':
        return <MarkushQueryToolbar key={id} />;

      default:
        return null;
    }
  };

  const matchingToolbarIds = Object.keys(toolbox.toolbars).filter(id => {
    const tb = toolbox.toolbars[id];
    return tb && tb.visible && tb.dock === dock;
  });

  if (matchingToolbarIds.length === 0) return null;

  return (
    <>
      {matchingToolbarIds.map(id => renderToolbarById(id))}
    </>
  );
};
