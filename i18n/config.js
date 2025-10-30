// i18n/config.js - i18next configuration
import '../lib/i18next.js';
const i18next = window.i18next;

console.log(i18next);

// Import translations
import en from './locales/en.js';
import vi from './locales/vi.js';
import tr from './locales/tr.js';

const resources = {
  en: { translation: en },
  vi: { translation: vi },
  tr: { translation: tr }
};

export const initI18n = () => {
  return new Promise((resolve, reject) => {
    i18next.init({
      lng: 'en',
      fallbackLng: 'en',
      debug: true, // Enable debug to see what's happening
      resources,
      interpolation: {
        escapeValue: false
      }
    }, (err, t) => {
      if (err) {
        console.error('i18next initialization failed:', err);
        reject(err);
      } else {
        console.log('i18next initialized successfully');
        resolve(t);
      }
    });
  });
};

export default i18next;

// Helper function to get current language
export const getCurrentLanguage = () => i18next.language || 'en';

// Helper function to change language
export const changeLanguage = (lng) => {
  return i18next.changeLanguage(lng);
};

// Helper function to get translation
export const t = (key, options = {}) => {
  return i18next.t(key, options);
};

// Available languages
export const availableLanguages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' }
];