"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

type OversightTab = {
    label: string;
    title: string;
    description: string;
    bullets: string[];
    imageAlt: string;
    imageSrc: string;
};

const LOOP_INTERVAL_MS = 30000;

const TAB_IMAGES = [
    {
        imageAlt: "Reports for Scalability",
        imageSrc:
            "/built-for-smarter-oversight-and-real-results/reports-for-scalability.avif",
    },
    {
        imageAlt: "Operational Oversight",
        imageSrc:
            "/built-for-smarter-oversight-and-real-results/operational-oversight.avif",
    },
    {
        imageAlt: "Multi-Site Visibility",
        imageSrc:
            "/built-for-smarter-oversight-and-real-results/multisite-visibility.avif",
    },
    {
        imageAlt: "No Labor Gaps",
        imageSrc:
            "/built-for-smarter-oversight-and-real-results/no-labor-gaps.avif",
    },
];

interface BuiltForSmarterOversightAndRealResultsProps {
    dictionary: {
        title: string;
        tabs: Array<{
            label: string;
            title: string;
            description: string;
            bullets: string[];
        }>;
    };
}

export const BuiltForSmarterOversightAndRealResults = ({
    dictionary,
}: BuiltForSmarterOversightAndRealResultsProps) => {
    const tabs = useMemo<OversightTab[]>(
        () =>
            dictionary.tabs.map((tab, index) => {
                const imageData = TAB_IMAGES[index] ?? TAB_IMAGES[0];

                return {
                    ...tab,
                    imageAlt: imageData?.imageAlt ?? "Default Alt Text",
                    imageSrc: imageData?.imageSrc ?? "/default-image-path.avif",
                };
            }),
        [dictionary.tabs],
    );

    const [activeIndex, setActiveIndex] = useState(0);
    const activeTab = tabs[activeIndex];

    const autoLoopRef = useRef<number | null>(null);

    const startAutoLoop = useCallback(() => {
        if (autoLoopRef.current) window.clearInterval(autoLoopRef.current);

        autoLoopRef.current = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % tabs.length);
        }, LOOP_INTERVAL_MS);
    }, [tabs.length]);

    useEffect(() => {
        startAutoLoop();
        return () => {
            if (autoLoopRef.current) window.clearInterval(autoLoopRef.current);
        };
    }, [startAutoLoop]);

    const handleSelect = (index: number) => {
        setActiveIndex(index);
        startAutoLoop();
    };

    if (!activeTab) return null;

    return (
        <section
            data-slot="built-for-smarter-oversight"
            className="relative w-full bg-white px-4 py-12 lg:px-16 lg:py-20"
            style={{ overflowAnchor: "none" }}
        >
            <div className="mx-auto flex max-w-xl flex-col items-center gap-8 text-slate-700 lg:max-w-6xl lg:gap-12">
                <article className="flex w-full flex-col items-start gap-4 lg:items-center">
                    <h2 className="mt-4 w-full text-left text-title-md font-bold! lg:text-center">
                        {dictionary.title}
                    </h2>
                </article>

                <section className="w-full">
                    <div className="mx-auto flex w-full flex-col gap-12">
                        <div className="relative mx-auto mt-2 flex w-full flex-col bg-[#F4F4F9] py-1 sm:flex-row sm:bg-transparent sm:py-0 lg:mt-0">
                            {tabs.map((tab, index) => {
                                const isActive = index === activeIndex;

                                return (
                                    <div
                                        key={tab.label}
                                        className={twMerge(
                                            "ease relative col-span-1 flex w-full items-center justify-center border-b px-1 pb-[3px] pt-1 transition-all duration-300 sm:px-0 sm:py-0",
                                            "border-transparent bg-[#F4F4F9] sm:rounded-none sm:bg-transparent",
                                            isActive
                                                ? "rounded-md sm:border-b-blue-600"
                                                : "sm:border-b-slate-300 lg:hover:bg-transparent",
                                        )}
                                    >
                                        <button
                                            type="button"
                                            aria-label="Select Tab"
                                            aria-pressed={isActive}
                                            onClick={() => handleSelect(index)}
                                            className={twMerge(
                                                "cursor-pointer w-full rounded-sm px-6 py-1.5 transition-all duration-100 text-body-sm! sm:w-auto sm:items-start sm:p-4 sm:duration-300 sm:text-tag md:text-body-sm lg:text-body-md! lg:rounded-none lg:px-2 lg:text-body-md xl:px-4 2xl:px-6",
                                                isActive
                                                    ? "bg-white font-bold! text-slate-700 shadow-sm sm:bg-transparent sm:font-bold sm:shadow-none"
                                                    : "text-slate-500 hover:text-slate-600 sm:bg-transparent",
                                            )}
                                        >
                                            {tab.label}
                                        </button>
                                    </div>
                                );
                            })}

                            <hr
                                className="absolute bottom-0 hidden transition-all duration-500 xl:block xl:border xl:border-blue-600"
                                style={{
                                    width: 288,
                                    left: 288 * activeIndex,
                                }}
                            />
                        </div>

                        <article className="flex w-full justify-between gap-8 lg:gap-12">
                            <div className="animate__animated animate__fadeIn flex w-full flex-col items-center justify-between gap-8 transition duration-500 ease-in-out lg:min-h-[437px] lg:flex-row lg:gap-16">
                                <div className="flex w-full flex-col gap-8 lg:max-w-[382px] lg:gap-12">
                                    <article className="flex flex-col items-center gap-4 lg:max-w-[382px] lg:items-start">
                                        <h3 className="text-title-xs font-bold">
                                            {activeTab.title}
                                        </h3>

                                        <p className="text-body-md text-slate-500">
                                            {activeTab.description}
                                        </p>

                                        <ul className="ml-4 flex w-full list-disc flex-col gap-1">
                                            {activeTab.bullets.map((item) => {
                                                return (
                                                    <li
                                                        key={item}
                                                        className="text-body-md text-slate-500"
                                                    >
                                                        {item}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </article>
                                </div>

                                <figure className="aspect-video w-full rounded-sm">
                                    <div className="relative h-full w-full">
                                        <button
                                            type="button"
                                            aria-label="Zoom In"
                                            className="absolute inset-0 block cursor-zoom-in"
                                        >
                                            <div className="group absolute inset-0 flex h-full w-full items-center justify-center" />
                                        </button>

                                        {tabs.map((tab, index) => {
                                            const isActive =
                                                index === activeIndex;
                                            return (
                                                <Image
                                                    key={tab.imageSrc}
                                                    alt={tab.imageAlt}
                                                    src={tab.imageSrc}
                                                    priority={index === 0}
                                                    width={1920}
                                                    height={1080}
                                                    className={[
                                                        "h-full w-full object-contain",
                                                        isActive
                                                            ? "animate__animated animate__fadeIn animate__slow block"
                                                            : "hidden",
                                                    ].join(" ")}
                                                    style={{
                                                        color: "transparent",
                                                    }}
                                                />
                                            );
                                        })}
                                    </div>
                                </figure>
                            </div>
                        </article>
                    </div>
                </section>
            </div>
        </section>
    );
};
