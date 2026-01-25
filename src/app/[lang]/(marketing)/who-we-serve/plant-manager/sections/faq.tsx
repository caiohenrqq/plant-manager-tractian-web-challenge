"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { ChevronDown } from "@/components/icons/ChevronDownIcon/chevron-down-icon";

type FAQItem = {
    question: string;
    answer: string;
};

type FAQProps = {
    dictionary: {
        label: string;
        title: string;
        items: FAQItem[];
    };
};

export const FAQ = ({ dictionary }: FAQProps) => {
    const [openIndexes, setOpenIndexes] = useState<Set<number>>(
        () => new Set([0]),
    );

    const handleToggle = (index: number) => {
        setOpenIndexes((prev) => {
            const next = new Set(prev);

            if (next.has(index)) {
                next.delete(index);
            } else {
                next.add(index);
            }

            return next;
        });
    };

    return (
        <div className="relative w-full bg-slate-100 py-12 lg:py-16">
            <section className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 lg:max-w-6xl lg:gap-16">
                <article className="flex w-full flex-col gap-4">
                    <p className="uppercase text-blue-600 text-body-md text-center">
                        {dictionary.label}
                    </p>
                    <h2 className="text-center font-bold! text-slate-700 text-title-md lg:font-bold lg:text-title-lg!">
                        {dictionary.title}
                    </h2>
                </article>

                <div className="flex w-full flex-col gap-y-6">
                    {dictionary.items.map((item, index) => {
                        const isOpen = openIndexes.has(index);

                        return (
                            <button
                                key={item.question}
                                type="button"
                                onClick={() => handleToggle(index)}
                                className="cursor-pointer group w-full rounded-sm border border-slate-300 bg-transparent p-4 transition hover:border-blue-600"
                            >
                                <div className="mb-2 flex w-full items-center justify-between gap-3 transition-all">
                                    <h3
                                        className={twMerge(
                                            "text-left font-medium text-body-md! transition-all group-hover:brightness-110",
                                            isOpen
                                                ? "text-blue-600"
                                                : "text-slate-700 group-hover:text-blue-600",
                                        )}
                                    >
                                        {item.question}
                                    </h3>

                                    <figure>
                                        <ChevronDown
                                            className={twMerge(
                                                "transition-all ease-in-out",
                                                isOpen
                                                    ? "-rotate-90 text-blue-600"
                                                    : "rotate-90 text-slate-400",
                                            )}
                                        />
                                    </figure>
                                </div>

                                <p
                                    className={twMerge(
                                        "overflow-hidden text-left text-slate-500 text-body-md transition-all ease-in-out",
                                        isOpen ? "max-h-[400px]" : "max-h-0",
                                    )}
                                    // biome-ignore lint/security/noDangerouslySetInnerHtml: <rich text links>
                                    dangerouslySetInnerHTML={{
                                        __html: item.answer,
                                    }}
                                />
                            </button>
                        );
                    })}
                </div>
            </section>
        </div>
    );
};
