export const i18n = {
    defaultLocale: "en",
    locales: ["en", "es", "pt"],
} as const;

export type Locale = (typeof i18n.locales)[number];

export const PATHS = {
    en: "/en/who-we-serve/plant-manager",
    es: "/es/who-we-serve/plant-manager",
    pt: "/solucoes-para-gerentes-industriais",
} as const;
