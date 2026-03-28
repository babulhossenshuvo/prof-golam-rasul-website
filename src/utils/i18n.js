import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import bn from '../locales/bn.json';
import en from '../locales/en.json';
import ar from '../locales/ar.json';

const resources = {
  bengali: { translation: bn },
  english: { translation: en },
  arabic: { translation: ar }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'bengali',
    fallbackLng: 'english',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
