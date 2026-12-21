import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { I18nManager } from "react-native";
import fr from "./locales/fr.json";
import en from "./locales/en.json";
import ar from "./locales/ar.json";
import ary from "./locales/ary.json";

export const languageOptions = [
  { code: "fr", label: "Français" }, { code: "ar", label: "العربية" },
  { code: "ary", label: "الدارجة" }, { code: "en", label: "English" },
] as const;
export type LanguageCode = typeof languageOptions[number]["code"];
export const isRTL = (language: string) => language === "ar" || language === "ary";
void i18n.use(initReactI18next).init({
  compatibilityJSON: "v4", lng: "fr", fallbackLng: "fr", resources: {
    fr: { translation: fr }, en: { translation: en }, ar: { translation: ar }, ary: { translation: ary },
  }, interpolation: { escapeValue: false },
});
export async function restoreLanguage() {
  const saved = await AsyncStorage.getItem("malak.language");
  if (saved && ["fr","en","ar","ary"].includes(saved)) {
    await i18n.changeLanguage(saved);
    I18nManager.allowRTL(isRTL(saved));\n    I18nManager.forceRTL(isRTL(saved));
  }
}
export async function changeLanguage(code: LanguageCode) {
  await i18n.changeLanguage(code);
  await AsyncStorage.setItem("malak.language", code);
  I18nManager.allowRTL(isRTL(code));\n  I18nManager.forceRTL(isRTL(code));
}
export default i18n;
