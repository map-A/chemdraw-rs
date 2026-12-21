import { ChemToolsBox } from './ChemToolsBox';
import { CharacterMapWindow } from './CharacterMapWindow';
import { activateOrCycleToolByHotkey } from './chemToolsCatalog';

export {
  ChemToolsBox,
  CharacterMapWindow,
  activateOrCycleToolByHotkey,
};

export const toolbars = {
  main: ChemToolsBox,
  character_map_window: CharacterMapWindow,
};

export default {
  toolbars,
};
