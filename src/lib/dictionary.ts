import "server-only";
import type { Locale } from "./i18n";

const dictionaries = {
    en: async () => ({
        plantManager: (await import("@/dictionaries/en/plant-manager.json"))
            .default,
        navbar: (await import("@/dictionaries/en/navbar.json")).default,
        footer: (await import("@/dictionaries/en/footer.json")).default,
    }),
    es: async () => ({
        plantManager: (await import("@/dictionaries/es/plant-manager.json"))
            .default,
        navbar: (await import("@/dictionaries/es/navbar.json")).default,
        footer: (await import("@/dictionaries/es/footer.json")).default,
    }),
    pt: async () => ({
        plantManager: (await import("@/dictionaries/pt/plant-manager.json"))
            .default,
        navbar: (await import("@/dictionaries/pt/navbar.json")).default,
        footer: (await import("@/dictionaries/pt/footer.json")).default,
    }),
};

export const getDictionary = async (locale: Locale) => {
    console.log("Server received locale:", locale);
    return dictionaries[locale]();
};
