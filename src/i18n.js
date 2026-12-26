import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import tr from "./locales/tr/common.json";
import en from "./locales/en/common.json";
import ar from "./locales/ar/common.json";

// Dil adresten belirlenir (bkz. routes.js); main.jsx ve entry-server.jsx ayarlar.
i18n.use(initReactI18next).init({
  resources: {
    tr: { common: tr },
    en: { common: en },
    ar: { common: ar }
  },
  lng: "tr",
  fallbackLng: "tr",
  ns: ["common"],
  defaultNS: "common",
  interpolation: { escapeValue: false }
});

export default i18n;
