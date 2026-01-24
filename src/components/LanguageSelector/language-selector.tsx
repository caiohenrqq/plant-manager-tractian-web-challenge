"use client";

import { type ComponentProps, useEffect, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { tv, type VariantProps } from "tailwind-variants";
import { ChevronDown } from "../icons/ChevronDownIcon/chevron-down-icon";
import { GlobeIcon } from "../icons/GlobeIcon/globe-icon";

const languageSelectorVariants = tv({
    slots: {
        root: [
            "relative inline-flex w-full flex-col py-4",
            "lg:w-auto lg:max-w-none lg:flex-row lg:px-0 lg:py-2",
        ].join(" "),
        trigger: [
            "group flex w-full items-center justify-between gap-x-2 rounded-sm px-4 py-1 text-body-sm focus:outline-none cursor-pointer",
            "lg:bg-transparent lg:bg-opacity-20 lg:px-2 lg:text-slate-50",
            "xl:pl-3 xl:text-body-md",
        ].join(" "),
        left: "flex items-center gap-x-4",
        globe: "text-slate-500 transition-all duration-150 group-hover:text-blue-600",
        label: "font-medium text-slate-500 transition-all duration-150 text-body-sm group-hover:text-blue-600 lg:hidden",
        chevron:
            "pointer-events-none h-4 w-4 text-slate-500 transition-transform hover:text-blue-600 group-hover:text-blue-600 lg:h-3 lg:w-3",
        content: [
            "absolute left-0 top-10 z-[1000]",
            "flex w-full flex-col items-center",
            "rounded-sm border border-slate-300 bg-slate-50 p-2",
            "text-slate-500 transition-opacity duration-default ease-in-out text-body-sm",
            "lg:left-3 lg:top-8 lg:w-auto lg:border-2",
            "xl:text-body-md",
        ].join(" "),
        item: [
            "flex w-full items-center gap-x-2 rounded-sm px-3 py-2",
            "text-body-md hover:bg-slate-100",
            "lg:py-2 lg:text-body-sm",
        ].join(" "),
        itemLabel: "whitespace-nowrap text-body-sm cursor-pointer",
    },
    variants: {
        isMobile: {
            true: {
                root: "w-full py-0",
                trigger: "px-4 py-3",
                label: "lg:hidden",
                content: "static left-auto top-auto mt-2 w-full lg:border-0",
            },
            false: {},
        },
    },
    defaultVariants: {
        isMobile: false,
    },
});

const languages = [
    { code: "pt", label: "Português (Brasil)" },
    { code: "en", label: "English (United States)" },
    { code: "es", label: "Español (México)" },
] as const;

type LanguageCode = (typeof languages)[number]["code"];

export interface LanguageSelectorProps
    extends ComponentProps<"div">,
        VariantProps<typeof languageSelectorVariants> {
    currentLocale: string;
    isMobile?: boolean;
}

export const LanguageSelector = ({
    currentLocale,
    isMobile = false,
    className,
    ...props
}: LanguageSelectorProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const listboxId = useId();
    const rootRef = useRef<HTMLDivElement | null>(null);

    const {
        root,
        trigger,
        left,
        globe,
        label,
        chevron,
        content,
        item,
        itemLabel,
    } = languageSelectorVariants({ isMobile });

    const currentLanguage =
        languages.find(
            (language) => language.code === (currentLocale as LanguageCode),
        ) ?? languages[1];

    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target as Node | null;
            if (!target) return;
            if (!rootRef.current?.contains(target)) setIsOpen(false);
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        window.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div
            ref={rootRef}
            data-slot="language-selector"
            className={twMerge(root(), className)}
            {...props}
        >
            <button
                type="button"
                aria-label="Switch Language Button"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={listboxId}
                onClick={() => setIsOpen((prev) => !prev)}
                className={trigger()}
            >
                <div className={left()}>
                    <figure>
                        <GlobeIcon className={globe()} />
                    </figure>

                    <p className={label()}>{currentLanguage.label}</p>
                </div>

                <ChevronDown
                    className={`${chevron()} ${isOpen ? "-rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div
                    id={listboxId}
                    role="listbox"
                    aria-label="Language options"
                    className={content()}
                >
                    {languages.map((language) => {
                        const isCurrent =
                            language.code === (currentLocale as LanguageCode);

                        return (
                            <button
                                key={language.code}
                                type="button"
                                className={twMerge(
                                    item(),
                                    isCurrent
                                        ? "bg-slate-200 hover:bg-slate-200"
                                        : "",
                                )}
                                onClick={() => {
                                    setIsOpen(false);
                                    window.location.href = `/${language.code}`;
                                }}
                            >
                                <p className={itemLabel()}>{language.label}</p>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
