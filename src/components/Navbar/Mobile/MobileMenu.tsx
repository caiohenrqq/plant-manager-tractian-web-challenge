import Link from "next/link";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { DemoRequestModal } from "@/components/DemoRequestModal/demo-request-modal";
import { ChevronDown } from "@/components/icons/ChevronDownIcon/chevron-down-icon";
import { LanguageSelector } from "@/components/LanguageSelector/language-selector";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "../navbar.constants";
import { SolutionsMenu } from "./Menus/SolutionsMenu";
import { WhoWeServeMenu } from "./Menus/WhoWeServeMenu";
import { ResourcesMenu } from "./Menus/ResourcesMenu";
import { CompanyMenu } from "./Menus/CompanyMenu";
import { PricingMenu } from "./Menus/PricingMenu";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    currentLanguage: string;
    openDropdown: string | null;
    onToggleDropdown: (name: string) => void;
    dictionary: any;
}

export const MobileMenu = ({
    isOpen,
    onClose,
    currentLanguage,
    openDropdown,
    onToggleDropdown,
    dictionary,
}: MobileMenuProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const buildHref = (href: string) =>
        href.startsWith("http") ? href : `/${currentLanguage}${href}`;

    const renderDropdownContent = (linkName: string) => {
        switch (linkName) {
            case "Solutions":
                return (
                    <SolutionsMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary}
                        onClose={onClose}
                    />
                );
            case "Who We Serve":
                return (
                    <WhoWeServeMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary}
                        onClose={onClose}
                    />
                );
            case "Resources":
                return (
                    <ResourcesMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary}
                        onClose={onClose}
                    />
                );
            case "Company":
                return (
                    <CompanyMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary}
                        onClose={onClose}
                    />
                );
            case "Pricing":
                return (
                    <PricingMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary}
                        onClose={onClose}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div
            data-slot="navbar-mobile-panel"
            className={twMerge(
                "lg:hidden fixed right-0 w-full bg-surface border-t border-border-subtle overflow-y-auto transition-transform duration-300 ease-in-out z-50",
                isOpen ? "translate-x-0" : "translate-x-full",
            )}
            style={{
                top: "var(--mobile-menu-top,56px)",
                height: "calc(100dvh - var(--mobile-menu-top,56px))",
                paddingBottom: "env(safe-area-inset-bottom)",
            }}
        >
            <div className="pt-4">
                {NAV_LINKS.map((link) => {
                    const isDropdownOpen = openDropdown === link.name;
                    const linkName = dictionary.links[link.key];

                    return (
                        <div key={link.name} className="w-full">
                            {link.hasDropdown ? (
                                <>
                                    <button
                                        type="button"
                                        aria-label={`Open ${linkName} menu`}
                                        aria-expanded={isDropdownOpen}
                                        onClick={() =>
                                            onToggleDropdown(link.name)
                                        }
                                        className="flex w-full items-center justify-between px-4 py-3 hover:brightness-125 text-foreground-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <span className="text-body-md">
                                            {linkName}
                                        </span>
                                        <ChevronDown
                                            className={twMerge(
                                                "size-4 transition-transform duration-200",
                                                isDropdownOpen
                                                    ? "rotate-180"
                                                    : "",
                                            )}
                                        />
                                    </button>

                                    {isDropdownOpen
                                        ? renderDropdownContent(link.name)
                                        : null}
                                </>
                            ) : (
                                <Link
                                    href={buildHref(link.href)}
                                    onClick={onClose}
                                    className="flex w-full items-center justify-between px-4 py-3 hover:brightness-125 text-foreground-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                                >
                                    <span className="text-body-md">
                                        {linkName}
                                    </span>
                                </Link>
                            )}
                        </div>
                    );
                })}

                <div className="w-full">
                    <LanguageSelector
                        currentLocale={currentLanguage}
                        isMobile
                    />
                </div>

                <div className="flex items-center justify-between gap-4 bg-surface px-4 py-6">
                    <Link
                        href="https://app.tractian.com/"
                        target="_blank"
                        onClick={onClose}
                        className="w-full"
                    >
                        <Button variant="outline" className="w-full">
                            {dictionary.actions.login}
                        </Button>
                    </Link>

                    <Button
                        className="w-full"
                        onClick={() => setIsModalOpen(true)}
                    >
                        {dictionary.actions.get_demo}
                    </Button>

                    <DemoRequestModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        dictionary={dictionary.demo_request_modal}
                    />
                </div>
            </div>
        </div>
    );
};
