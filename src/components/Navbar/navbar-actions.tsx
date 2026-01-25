"use client";

import Link from "next/link";
import { useState } from "react";
import type { DemoRequestModalDictionary } from "../DemoRequestModal/demo-request-modal";
import { DemoRequestModal } from "../DemoRequestModal/demo-request-modal";
import { LanguageSelector } from "../LanguageSelector/language-selector";

interface NavbarActionsProps {
    currentLanguage: string;
    dictionary: {
        actions: {
            login: string;
            get_demo: string;
        };
        demo_request_modal: DemoRequestModalDictionary;
    };
}

export function NavbarActions({
    currentLanguage,
    dictionary,
}: NavbarActionsProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div
            data-slot="navbar-right"
            className="flex items-center gap-x-8 lg:gap-x-4 xl:gap-x-8"
        >
            <LanguageSelector currentLocale={currentLanguage} />

            <Link
                href="/login"
                className="hidden xl:block select-none font-medium text-foreground-muted transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                {dictionary.actions.login}
            </Link>

            <button
                type="button"
                aria-label="Get demo"
                onClick={() => setIsModalOpen(true)}
                className="cursor-pointer w-full max-w-fit rounded-xs px-4 py-2 text-center text-body-md text-blue-600 outline-1 outline-blue-600 transition ease-in-out duration-150 hover:outline-2 active:outline-4 disabled:cursor-not-allowed disabled:text-slate-300 disabled:outline-slate-300"
            >
                {dictionary.actions.get_demo}
            </button>

            <DemoRequestModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                dictionary={dictionary.demo_request_modal}
            />
        </div>
    );
}
