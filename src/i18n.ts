import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import es from './locales/es.json';

export const LANGUAGES = ['es', 'en'] as const;
export type Lang = (typeof LANGUAGES)[number];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
    // Detected browser language first; Spanish is the troupe's default.
    fallbackLng: 'es',
    supportedLngs: [...LANGUAGES],
    nonExplicitSupportedLngs: true, // "es-ES" → "es"
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'improv.lang',
    },
    interpolation: { escapeValue: false },
  });

/** Normalized active language ("es" | "en"). */
export function activeLang(): Lang {
  return i18n.resolvedLanguage === 'en' ? 'en' : 'es';
}

// Keep <html lang> in sync with the active language.
function syncHtmlLang(lng?: string) {
  document.documentElement.lang = (lng ?? i18n.resolvedLanguage ?? 'es').split('-')[0];
}
i18n.on('languageChanged', syncHtmlLang);
syncHtmlLang();

export default i18n;
