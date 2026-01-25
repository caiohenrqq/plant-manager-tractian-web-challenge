"use client";

import Image from "next/image";
import type { FC } from "react";
import { CargillLogo } from "@/components/icons/CargillLogo/cargill-logo";
import { CarrierLogo } from "@/components/icons/CarrierLogo/carrier-logo";
import { CatLogo } from "@/components/icons/CatLogo/cat-logo";
import { HyundaiLogo } from "@/components/icons/HyundaiLogo/hyundai-logo";
import { InNOutBurgerLogo } from "@/components/icons/InNOutBurgerLogo/in-n-out-burger-logo";
import { KraftHeinzLogo } from "@/components/icons/KraftHeinzLogo/kraft-heinz-logo";
import { QuakerHoughtonLogo } from "@/components/icons/QuakerHoughtonLogo/quaker-houghton-logo";
import { SlbOneSubseaLogo } from "@/components/icons/SlbOneSubseaLogo/slb-one-subsea-logo";
import { TateAndLyleLogo } from "@/components/icons/TateAndLyleLogo/tate-and-lyle-logo";
import { WeyerhaeuserIcon } from "@/components/icons/WeyerhaeuserIcon/weyerhaeuser-icon";

const BRANDS = [
    {
        id: "weyerhaeuser",
        component: <WeyerhaeuserIcon className="h-6 w-auto max-w-[120px]" />,
    },
    {
        id: "berry",
        component: (
            <Image
                src="/berry-logo.avif"
                alt="Berry Global"
                width={120}
                height={32}
                className="h-8 w-auto max-w-[120px] object-contain"
            />
        ),
    },
    {
        id: "in-n-out",
        component: <InNOutBurgerLogo className="h-8 w-auto max-w-[120px]" />,
    },
    {
        id: "cargill",
        component: <CargillLogo className="h-8 w-auto max-w-[120px]" />,
    },
    {
        id: "carrier",
        component: <CarrierLogo className="h-8 w-auto max-w-[120px]" />,
    },
    {
        id: "kraft-heinz",
        component: <KraftHeinzLogo className="h-8 w-auto max-w-[120px]" />,
    },
    {
        id: "slb",
        component: <SlbOneSubseaLogo className="h-8 w-auto max-w-[120px]" />,
    },
    {
        id: "hyundai",
        component: <HyundaiLogo className="h-6 w-auto max-w-[120px]" />,
    },
    {
        id: "quaker",
        component: <QuakerHoughtonLogo className="h-8 w-auto max-w-[120px]" />,
    },
    {
        id: "tate",
        component: <TateAndLyleLogo className="h-8 w-auto max-w-[120px]" />,
    },
    {
        id: "cat",
        component: <CatLogo className="h-8 w-auto max-w-[80px]" />,
    },
    {
        id: "voestalpine",
        component: (
            <Image
                src="/voestalpine.avif"
                alt="voestalpine"
                width={160}
                height={32}
                className="h-6 w-auto max-w-[140px] object-contain"
            />
        ),
    },
    {
        id: "owens",
        component: (
            <Image
                src="/owens.avif"
                alt="Owens-Illinois"
                width={140}
                height={32}
                className="h-8 w-auto max-w-[120px] object-contain"
            />
        ),
    },
    {
        id: "ldc",
        component: (
            <Image
                src="/ldc.avif"
                alt="Louis Dreyfus Company"
                width={100}
                height={32}
                className="h-8 w-auto max-w-[100px] object-contain"
            />
        ),
    },
];

type BrandsTrustDictionary = {
    title: string;
};

interface BrandsTrustProps {
    dictionary: BrandsTrustDictionary;
}

export const BrandsTrust: FC<BrandsTrustProps> = ({ dictionary }) => {
    return (
        <section className="w-full py-16">
            <h2 className="mx-auto max-w-2xl px-4 text-center text-slate-500 text-body-md lg:px-0">
                {dictionary.title}
            </h2>

            <div className="mx-auto mt-12 hidden w-full flex-wrap justify-center gap-12 px-4 lg:grid lg:max-w-6xl lg:grid-cols-7 lg:items-center lg:justify-items-center">
                {BRANDS.map((brand) => (
                    <div
                        key={brand.id}
                        className="flex items-center justify-center"
                    >
                        {brand.component}
                    </div>
                ))}
            </div>

            <div className="mt-12 w-full overflow-hidden lg:hidden">
                <div className="animate-scroll flex gap-4 md:gap-x-8">
                    {[...BRANDS, ...BRANDS].map((brand, index) => (
                        <div
                            key={`${brand.id}-${index}`}
                            className="flex w-[160px] flex-shrink-0 items-center justify-center"
                        >
                            {brand.component}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
