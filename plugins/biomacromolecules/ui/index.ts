import { BiomacromoleculesInspector } from './BiomacromoleculesInspector';
import { BiomacromoleculesToolbar } from './BiomacromoleculesToolbar';

export { BiomacromoleculesInspector, BiomacromoleculesToolbar };

export const toolbars = {
  biomacromolecules: BiomacromoleculesToolbar,
};

export const views = {
  biomacromolecules: BiomacromoleculesInspector,
};

export default {
  toolbars,
  views,
};
