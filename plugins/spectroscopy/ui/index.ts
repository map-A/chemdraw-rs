import { NmrPanel } from './NmrPanel';
import { PeriodicTableModal } from './PeriodicTableModal';
import { InspectorPanel } from './InspectorPanel';
import { StoichiometryWindow } from './StoichiometryWindow';
import { AnalysisWindow } from './AnalysisWindow';
import { ChemicalPropertiesWindow } from './ChemicalPropertiesWindow';
import { PeriodicTableWindow } from './PeriodicTableWindow';
import { InfoWindow } from './InfoWindow';

export {
  NmrPanel,
  PeriodicTableModal,
  InspectorPanel,
  StoichiometryWindow,
  AnalysisWindow,
  ChemicalPropertiesWindow,
  PeriodicTableWindow,
  InfoWindow,
};

export const views = {
  nmr: NmrPanel,
  inspector: InspectorPanel,
};

export const toolbars = {
  analysis_window: AnalysisWindow,
  properties_window: ChemicalPropertiesWindow,
  info_window: InfoWindow,
  periodic_table_window: PeriodicTableWindow,
  stoichiometry_window: StoichiometryWindow,
};

export const modals = {
  periodic_table: PeriodicTableModal,
};

export default {
  views,
  toolbars,
  modals,
};

export * from './types';
export * from './chemStats';
export * from './spectroscopyStore';
