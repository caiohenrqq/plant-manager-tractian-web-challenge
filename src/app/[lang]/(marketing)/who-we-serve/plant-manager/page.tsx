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
            <Hero
                dictionary={dictionary.plantManager.hero}
                locale={localeLang}
            />
            <WhyPlantManagersChooseTractian
                dictionary={
                    dictionary.plantManager.why_plant_managers_choose_tractian
                }
            />
            <BuiltForSmarterOversightAndRealResults
                dictionary={dictionary.plantManager.oversight}
            />
            <WeVeGotYourBack
                dictionary={dictionary.plantManager.we_ve_got_your_back}
            />
            <Testimonials dictionary={dictionary.plantManager.testimonials} />
            <BrandsTrust dictionary={dictionary.plantManager.brands_trust} />
            <FromFirstCallToFullRollout
                dictionary={
                    dictionary.plantManager.from_first_call_to_full_rollout
                }
            />
            <MoreThanMachines
                dictionary={dictionary.plantManager.more_than_machines}
            />
            <FAQ dictionary={dictionary.plantManager.faq} />
        </div>
    );
}
