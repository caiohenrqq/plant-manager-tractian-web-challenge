import "server-only";
import type { Locale } from "./i18n";

const dictionaries = {
    en: () =>
        import("@/dictionaries/en/plant-manager.json").then(
            (module) => module.default,
        ),
    es: () =>
        import("@/dictionaries/es/plant-manager.json").then(
            (module) => module.default,
        ),
    pt: () =>
        import("@/dictionaries/pt/plant-manager.json").then(
            (module) => module.default,
        ),
};

export const getDictionary = async (locale: Locale) => {
    console.log("Server received locale:", locale);
    return dictionaries[locale]();
};
