import pluginManifest from '../plugin.json';

// Automatically register Japanese Language Pack into ChemDraw-RS i18n
if (typeof window !== 'undefined') {
  const i18n = (window as any).__CHEMDRAW_I18N__;
  if (i18n && i18n.i18nManager && pluginManifest.contributes?.localizations) {
    for (const loc of pluginManifest.contributes.localizations) {
      i18n.i18nManager.registerLanguagePack(loc);
    }
  }
}

export default {
  id: 'chemdraw.plugin.lang.ja',
  manifest: pluginManifest,
};
