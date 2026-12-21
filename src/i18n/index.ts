import en from "./locales/en.json"; import fr from "./locales/fr.json"; import ar from "./locales/ar.json"; import ary from "./locales/ary.json";
export const translations={en,fr,ar,ary};
export type Locale=keyof typeof translations;
export const defaultLocale:Locale="fr";