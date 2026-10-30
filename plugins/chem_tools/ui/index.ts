import { ChemToolsBox } from './ChemToolsBox';
import { ArrowsToolbar } from './ArrowsToolbar';
import { BracketsToolbar } from './BracketsToolbar';
import { ChainsToolbar } from './ChainsToolbar';
import { ChemicalSymbolsToolbar } from './ChemicalSymbolsToolbar';
import { CurvesToolbar } from './CurvesToolbar';
import { DottedBondsToolbar } from './DottedBondsToolbar';
import { DrawingElementsToolbar } from './DrawingElementsToolbar';
import { FragmentsToolbar } from './FragmentsToolbar';
import { MultipleBondsToolbar } from './MultipleBondsToolbar';
import { PenToolsToolbar } from './PenToolsToolbar';
import { RingFillToolbar } from './RingFillToolbar';
import { CharacterMapWindow } from './CharacterMapWindow';
import './registerPrimitives';

export {
  ChemToolsBox,
  ArrowsToolbar,
  BracketsToolbar,
  ChainsToolbar,
  ChemicalSymbolsToolbar,
  CurvesToolbar,
  DottedBondsToolbar,
  DrawingElementsToolbar,
  FragmentsToolbar,
  MultipleBondsToolbar,
  PenToolsToolbar,
  RingFillToolbar,
  CharacterMapWindow,
};

export const toolbars = {
  main: ChemToolsBox,
  chem_tools: ChemToolsBox,
  arrows: ArrowsToolbar,
  brackets: BracketsToolbar,
  chains: ChainsToolbar,
  chemical_symbols: ChemicalSymbolsToolbar,
  curves: CurvesToolbar,
  dotted_bonds: DottedBondsToolbar,
  drawing_elements: DrawingElementsToolbar,
  fragments: FragmentsToolbar,
  multiple_bonds: MultipleBondsToolbar,
  pen_tools: PenToolsToolbar,
  ring_fill: RingFillToolbar,
  character_map_window: CharacterMapWindow,
};

export default {
  toolbars,
};
export * from './ringGeometry';
