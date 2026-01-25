import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { BrandsTrust } from "@/components/brands/brands-trust";
import { BuiltForSmarterOversightAndRealResults } from "./sections/built-for-smarter-oversight-and-real-results";
import { FromFirstCallToFullRollout } from "./sections/from-first-call-to-full-rollout";
import { Hero } from "./sections/hero";
import { MoreThanMachines } from "./sections/more-than-machines";
import { Testimonials } from "./sections/testimonials";
import { WeVeGotYourBack } from "./sections/we-ve-got-your-back";
import { WhyPlantManagersChooseTractian } from "./sections/why-plant-managers-choose-tractian";
import { FAQ } from "./sections/faq";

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
            <Testimonials />
            <BrandsTrust />
            <FromFirstCallToFullRollout />
            <MoreThanMachines />
            <FAQ dictionary={dictionary.plantManager.faq} />
        </div>
    );
}
