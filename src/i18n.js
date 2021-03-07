import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en_Person from './locales/en/person';
import zh_Person from './locales/zh/person';

// the translations
// (tip move them in a JSON file and import them)
const resources = {
  en: {
    person: {
      ...en_Person,
    },
  },
  zh: {
    person: {
      ...zh_Person,
    },
  },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: localStorage.getItem('lang') || 'zh',

    keySeparator: false, // we do not use keys in form messages.welcome

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

window.t = i18n.t;
export default i18n;
