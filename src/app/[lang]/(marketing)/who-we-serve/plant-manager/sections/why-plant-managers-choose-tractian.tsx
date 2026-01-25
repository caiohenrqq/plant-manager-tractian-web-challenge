// src/app/[lang]/(marketing)/who-we-serve/plant-manager/sections/why-plant-managers.tsx

"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type WhyTab = {
    title: string;
    description: string;
    imageAlt: string;
    imageSrc: string;
};

const CheckBadgeIcon = () => {
    return (
        <svg
            aria-hidden="true"
            fill="none"
            height="14"
            viewBox="0 0 25 25"
            width="18"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M2.02344 11.5L10.0234 19.5M2.02344 11.5L10.0234 19.5"
                stroke="#fff"
                strokeWidth="1.8"
            />
            <path
                d="M9.02344 19.5L23.0234 5.5"
                stroke="#fff"
                strokeWidth="1.8"
            />
        </svg>
    );
};

export const WhyPlantManagersChooseTractian = () => {
    const tabs = useMemo<WhyTab[]>(
        () => [
            {
                title: "Prove the ROI, not just the effort",
                description:
                    "Stop debating maintenance investments. Tractian gives you real numbers tied to real results - failures prevented, hours saved, resources optimized. It’s the kind of data that makes budget conversations easier.",
                imageAlt: "Prove the ROI, not just the effort",
                imageSrc:
                    "/why-plant-managers-choose-tractian/prove-the-roi.avif",
            },
            {
                title: "Get ahead of downtime before it escalates",
                description:
                    "See the earliest signs of failure and take action before it snowballs into a crisis. Tractian helps your team to go from reactive firefighting to proactive planning - with fewer surprises and fewer urgent calls.",
                imageAlt: "Get ahead of downtime before it escalates",
                imageSrc: "/why-plant-managers-choose-tractian/get-ahead.avif",
            },
            {
                title: "Run a leaner, more effective team",
                description:
                    "Labor is tight, training takes time, and turnover hurts. Tractian gives your existing team tools that are intuitive and powerful - helping them improve their skills, solve problems faster, follow plans clearly, and deliver more every shift.",
                imageAlt: "Run a leaner, more effective team",
                imageSrc:
                    "/why-plant-managers-choose-tractian/run-a-leaner.avif",
            },
            {
                title: "Keep audits simple, compliance covered",
                description:
                    "Tractian helps standardize your processes, organize maintenance records, and generate reliable reports - so audits are easier, risks are reduced, and compliance becomes part of the daily routine.",
                imageAlt: "Keep audits simple, compliance covered",
                imageSrc:
                    "/why-plant-managers-choose-tractian/keeps-audit-simple.avif",
            },
        ],
        [],
    );

    const [activeIndex, setActiveIndex] = useState(0);
    const activeTab = tabs[activeIndex];
    const sectionRef = useRef<HTMLElement>(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry?.isIntersecting ?? false);
            },
            { threshold: 0.3 },
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // biome-ignore lint/correctness/useExhaustiveDependencies: <preventing infinite loop>
    useEffect(() => {
        if (!isInView) return;

        const timer = setTimeout(() => {
            setActiveIndex((prev) => (prev + 1) % tabs.length);
        }, 20000);

        return () => clearTimeout(timer);
    }, [activeIndex, tabs.length, isInView]);

    return (
        <section
            ref={sectionRef}
            data-slot="why-plant-managers-choose-tractian"
            className="w-full bg-slate-100 px-4 py-12 lg:py-16"
            style={{ overflowAnchor: "none" }}
        >
            <div
                data-slot="why-plant-managers-choose-tractian-container"
                className="mx-auto flex w-full max-w-2xl flex-col gap-8 lg:max-w-6xl lg:gap-16"
            >
                <article
                    data-slot="why-plant-managers-choose-tractian-header"
                    className="flex w-full flex-col gap-4"
                >
                    <p className="text-body-md uppercase text-blue-600">
                        WHY PLANT MANAGERS CHOOSE TRACTIAN
                    </p>
                    <h2 className="text-title-lg font-bold text-slate-700">
                        Run a tighter ship without extra burden
                    </h2>
                </article>

                <div
                    data-slot="why-plant-managers-choose-tractian-content"
                    className="flex w-full flex-col items-start gap-8 lg:min-h-[360px] lg:flex-row lg:justify-between"
                >
                    <div
                        data-slot="why-plant-managers-choose-tractian-tabs"
                        className="flex h-auto w-full flex-col gap-4 border-l-2 border-slate-300 lg:gap-6"
                    >
                        {tabs.map((tab, index) => {
                            const isActive = index === activeIndex;

                            return (
                                <button
                                    key={tab.title}
                                    type="button"
                                    data-slot="why-plant-managers-choose-tractian-tab"
                                    aria-label="Select Tab"
                                    aria-pressed={isActive}
                                    onClick={() => setActiveIndex(index)}
                                    className={[
                                        "cursor-pointer",
                                        "group w-full bg-transparent px-4 transition-all duration-300",
                                        "-ml-[2px] border-l-2",
                                        isActive
                                            ? "border-blue-500"
                                            : "border-slate-300",
                                    ].join(" ")}
                                >
                                    <div
                                        className={[
                                            "flex w-full items-center gap-3 transition-all duration-500 lg:justify-between",
                                            isActive ? "mb-2" : "mb-0",
                                        ].join(" ")}
                                    >
                                        <figure
                                            data-slot="why-plant-managers-choose-tractian-check"
                                            data-cid="homepage-checkbox"
                                            className={[
                                                "flex h-6 w-6 items-center justify-center transition-all duration-300 ease-in-out",
                                                isActive
                                                    ? "bg-blue-600"
                                                    : "bg-slate-400",
                                            ].join(" ")}
                                        >
                                            <CheckBadgeIcon />
                                        </figure>

                                        <h3
                                            className={[
                                                "w-full flex-1 text-left text-body-lg font-medium transition-all duration-500 lg:text-title-xs",
                                                isActive
                                                    ? "text-slate-700 lg:font-semibold group-hover:brightness-110"
                                                    : "text-slate-400 lg:font-semibold",
                                            ].join(" ")}
                                        >
                                            {tab.title}
                                        </h3>
                                    </div>

                                    <div
                                        data-slot="why-plant-managers-choose-tractian-tab-panel"
                                        className="overflow-hidden transition-all duration-500 ease-in-out"
                                        style={{
                                            maxHeight: isActive ? 720 : 0,
                                        }}
                                    >
                                        <div className="flex flex-col gap-1 text-left text-body-md text-slate-500">
                                            <p>{tab.description}</p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <figure
                        data-slot="why-plant-managers-choose-tractian-image"
                        className="relative flex aspect-[1071/749] h-full w-full justify-center rounded-sm lg:h-[320px] lg:aspect-auto"
                    >
                        {tabs.map((tab, index) => {
                            const isActive = index === activeIndex;
                            return (
                                <Image
                                    key={tab.imageSrc}
                                    alt={tab.imageAlt}
                                    priority={index === 0}
                                    loading={index === 0 ? "eager" : "lazy"}
                                    width={1071}
                                    height={749}
                                    className={[
                                        "h-full w-full rounded-sm object-contain transition-all duration-300 ease-in-out md:object-cover lg:object-contain",
                                        isActive
                                            ? "animate__animated animate__fadeIn animate__slow block"
                                            : "hidden",
                                    ].join(" ")}
                                    style={{ color: "transparent" }}
                                    src={tab.imageSrc}
                                />
                            );
                        })}
                    </figure>
                </div>
            </div>
        </section>
    );
};
