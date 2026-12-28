import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./Locales/en.json";
import ar from "./Locales/ar.json";

i18n.use(initReactI18next).use(LanguageDetector).init({
  supportedLngs: ["ar", "en"],
  nonExplicitSupportedLngs: true,
  resources: { en: { translation: en }, ar: { translation: ar } },
  detection: { order: ["localStorage", "navigator"], lookupLocalStorage: "i18nextLng" },
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});
export default i18n;
