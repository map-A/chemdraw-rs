import { useState, useEffect } from 'react';
import { zhCN } from './locales/zhCN';
import { enUS } from './locales/enUS';

export type SupportedLocale = 'zh-CN' | 'en-US';

export interface LanguagePackMeta {
  locale: string;
  name: string;
  translations?: Record<string, string>;
}

const STORAGE_KEY = 'chemdraw_display_locale';

// Built-in dictionaries
const BUILTIN_TRANSLATIONS: Record<string, Record<string, string>> = {
  'zh-CN': zhCN,
  'en-US': enUS,
};

class I18nManager {
  private currentLocale: SupportedLocale | string;
  private translations: Record<string, Record<string, string>> = { ...BUILTIN_TRANSLATIONS };
  private availableLocales: LanguagePackMeta[] = [
    { locale: 'zh-CN', name: 'Simplified Chinese' },
    { locale: 'en-US', name: 'English (US)' },
  ];
  private listeners = new Set<() => void>();

  constructor() {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    this.currentLocale = saved || 'zh-CN';
  }

  public getLocale(): string {
    return this.currentLocale;
  }

  public getAvailableLocales(): LanguagePackMeta[] {
    return this.availableLocales;
  }

  public setLocale(newLocale: SupportedLocale | string): void {
    this.currentLocale = newLocale;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, newLocale);
      } catch {}
      window.dispatchEvent(
        new CustomEvent('chemdraw-locale-changed', { detail: newLocale })
      );
    }
    this.notify();
  }

  public registerLanguagePack(pack: LanguagePackMeta): void {
    if (pack.translations) {
      this.translations[pack.locale] = {
        ...(this.translations[pack.locale] || {}),
        ...pack.translations,
      };
    }
    const idx = this.availableLocales.findIndex(l => l.locale === pack.locale);
    if (idx >= 0) {
      this.availableLocales[idx] = { ...this.availableLocales[idx], name: pack.name };
    } else {
      this.availableLocales.push({ locale: pack.locale, name: pack.name });
    }
    this.notify();
  }

  public t(key: string, defaultText: string, params?: Record<string, string | number>): string {
    const dict = this.translations[this.currentLocale] || this.translations['zh-CN'] || {};
    let text = dict[key] || defaultText;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      }
    }
    return text;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

export const i18nManager = new I18nManager();

/**
 * Universal translate function
 */
export function t(
  key: string,
  defaultText: string,
  params?: Record<string, string | number>
): string {
  return i18nManager.t(key, defaultText, params);
}

/**
 * React Hook for i18n
 */
export function useTranslation() {
  const [locale, setLocaleState] = useState(i18nManager.getLocale());
  const [availableLocales, setLocales] = useState(i18nManager.getAvailableLocales());

  useEffect(() => {
    return i18nManager.subscribe(() => {
      setLocaleState(i18nManager.getLocale());
      setLocales([...i18nManager.getAvailableLocales()]);
    });
  }, []);

  return {
    locale,
    setLocale: (newLoc: SupportedLocale | string) => i18nManager.setLocale(newLoc),
    availableLocales,
    t: (key: string, defaultText: string, params?: Record<string, string | number>) =>
      i18nManager.t(key, defaultText, params),
  };
}

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__CHEMDRAW_I18N__ = {
    t,
    i18nManager,
  };
}
