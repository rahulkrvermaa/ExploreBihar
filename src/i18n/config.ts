import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import type { Language } from '@/types';
import en from './locales/en.json';
import hi from './locales/hi.json';

export const LANGUAGE_STORAGE_KEY = 'biharverse.language';

export function getStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'hi') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

export function setStoredLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

export function syncHtmlLangAttribute(lang: Language): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

const initialLanguage = getStoredLanguage();
syncHtmlLangAttribute(initialLanguage);

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng: string) => {
  const normalized: Language = lng === 'hi' ? 'hi' : 'en';
  setStoredLanguage(normalized);
  syncHtmlLangAttribute(normalized);
});

export default i18n;
