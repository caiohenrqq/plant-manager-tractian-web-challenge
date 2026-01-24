import Link from "next/link";
import { LanguageSelector } from "../LanguageSelector/language-selector";

interface NavbarActionsProps {
    currentLanguage: string;
}

export function NavbarActions({ currentLanguage }: NavbarActionsProps) {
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
                Login
            </Link>

            <button
                type="button"
                aria-label="Get demo"
                className="w-full max-w-fit rounded-sm px-4 py-2 text-center text-body-md text-blue-600 outline-1 outline-blue-600 transition ease-in-out duration-150 hover:outline-2 active:outline-4 disabled:cursor-not-allowed disabled:text-slate-300 disabled:outline-slate-300"
            >
                Get Demo
            </button>
        </div>
    );
}
