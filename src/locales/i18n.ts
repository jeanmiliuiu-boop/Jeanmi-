import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './en.json';
import zhTranslations from './zh-CN.json';

i18next.use(initReactI18next).init({
  lng: 'en',
  resources: {
    en: {
      translation: enTranslations,
    },
    zh: {
      translation: zhTranslations,
    },
  },
});

export default i18next;
