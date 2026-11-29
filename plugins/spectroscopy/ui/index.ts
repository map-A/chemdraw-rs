import { NmrPanel } from './nmr/NmrPanel';

export { NmrPanel };

export const views = {
  nmr: NmrPanel,
};

export default {
  views,
};

export * from './common/types';
export * from './common/spectroscopyStore';
export * from './nmr/NmrPanel';
