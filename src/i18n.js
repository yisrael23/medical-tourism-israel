import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enTranslation from '../../public/locales/en/translation.json';
import heTranslation from '../../public/locales/he/translation.json';
import arTranslation from '../../public/locales/ar/translation.json';
import ruTranslation from '../../public/locales/ru/translation.json';

// Define the resources
const resources = {
  en: {
    translation: enTranslation
  },
  he: {
    translation: heTranslation
  },
  ar: {
    translation: arTranslation
  },
  ru: {
    translation: ruTranslation
  }
};

// Detect language from browser or use default
const browserLanguage = navigator.language.split('-')[0];
const supportedLanguages = ['en', 'he', 'ar', 'ru'];
const defaultLanguage = supportedLanguages.includes(browserLanguage) ? browserLanguage : 'en';

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: defaultLanguage, // language to use
    fallbackLng: 'en', // fallback language if translation is missing
    supportedLngs: supportedLanguages, // supported languages

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;