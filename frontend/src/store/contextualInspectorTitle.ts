import { t } from '../i18n';

export interface SelectionContextCounts {
  atomCount: number;
  bondCount: number;
  textCount: number;
  arrowCount: number;
  bracketCount: number;
  shapeCount: number;
}

export function resolveContextualInspectorTitle(counts: SelectionContextCounts): string {
  const categories =
    (counts.atomCount + counts.bondCount > 0 ? 1 : 0) +
    (counts.textCount > 0 ? 1 : 0) +
    (counts.arrowCount > 0 ? 1 : 0) +
    (counts.bracketCount > 0 ? 1 : 0) +
    (counts.shapeCount > 0 ? 1 : 0);

  if (categories > 1) {
    return t('plugin_inspector.ctx_arrange', 'Arrange & Format');
  }
  if (counts.textCount > 0) {
    return t('plugin_inspector.ctx_text', 'Text Format');
  }
  if (counts.atomCount + counts.bondCount > 0) {
    return t('plugin_inspector.ctx_structure', 'Structure & Science');
  }
  if (counts.arrowCount > 0) {
    return t('plugin_inspector.ctx_reaction', 'Reaction & Arrow');
  }
  if (counts.bracketCount > 0) {
    return t('plugin_inspector.ctx_bracket', 'Bracket & Polymer');
  }
  if (counts.shapeCount > 0) {
    return t('plugin_inspector.ctx_shape', 'Graphic Format');
  }
  return t('sidebar.properties_inspector', 'Document & Style');
}
