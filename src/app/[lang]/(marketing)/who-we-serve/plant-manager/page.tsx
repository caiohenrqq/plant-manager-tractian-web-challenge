import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { BuiltForSmarterOversightAndRealResults } from "./sections/built-for-smarter-oversight-and-real-results";
import { Hero } from "./sections/hero";
import { WhyPlantManagersChooseTractian } from "./sections/why-plant-managers-choose-tractian";
import { WeVeGotYourBack } from "./sections/we-ve-got-your-back";

export default async function PlantManagerPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    const localeLang = lang as Locale;
    const dictionary = await getDictionary(localeLang);

    return (
        <div className="flex flex-col">
            <Hero dictionary={dictionary.plantManager.hero} />
            <WhyPlantManagersChooseTractian />
            <BuiltForSmarterOversightAndRealResults
                dictionary={dictionary.plantManager.oversight}
            />
            <WeVeGotYourBack />
        </div>
    );
}
