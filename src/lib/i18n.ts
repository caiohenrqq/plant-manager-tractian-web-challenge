export const i18n = {
    defaultLocale: "en",
    locales: ["en", "es", "pt"],
} as const;

export type Locale = (typeof i18n.locales)[number];

export const PATHS = {
    en: "/who-we-serve/plant-manager",
    es: "/who-we-serve/gerente-de-planta",
    pt: "/solucoes-para-gerentes-industriais",
} as const;
