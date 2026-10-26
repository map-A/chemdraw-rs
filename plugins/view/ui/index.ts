import { CustomZoomModal } from './CustomZoomModal';
import { AnalysisWindowModal } from './AnalysisWindowModal';
import { ChemicalPropertiesModal } from './ChemicalPropertiesModal';
import { InfoWindowModal } from './InfoWindowModal';

export { CustomZoomModal, AnalysisWindowModal, ChemicalPropertiesModal, InfoWindowModal };

export const modals = {
  custom_zoom: CustomZoomModal,
  analysis_window: AnalysisWindowModal,
  chemical_properties_window: ChemicalPropertiesModal,
  info_window: InfoWindowModal,
};

export const views = {};

export default {
  views,
  modals,
};
