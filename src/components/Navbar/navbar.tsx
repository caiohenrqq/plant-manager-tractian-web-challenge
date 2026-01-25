/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <Purely decorative> */
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CloseIcon } from "../icons/CloseIcon/close-icon";
import { HamburgerIcon } from "../icons/HamburgerIcon/hamburger-icon";
import { TractianLogo } from "../TractianLogo/tractian-logo";
import { CompanyMenu } from "./Menu/Company/company-menu";
import { DesktopMenu } from "./Menu/desktop-menu";
import { PricingMenu } from "./Menu/Pricing/pricing-menu";
import { ResourcesMenu } from "./Menu/Resources/resources-menu";
import { SolutionsMenu } from "./Menu/Solutions/solutions-menu";
import { WhoWeServeMenu } from "./Menu/WhoWeServe/who-we-serve-menu";
import { MobileMenu } from "./Mobile/MobileMenu";
import { NavbarActions } from "./navbar-actions";

interface NavbarProps {
    dictionary: any;
}

export const Navbar = ({ dictionary }: NavbarProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const navbarRef = useRef<HTMLDivElement>(null);
    const params = useParams();

    const currentLanguage = (params?.lang as string) || "en";

    const handleDropdownToggle = (name: string) => {
        setOpenDropdown((current) => (current === name ? null : name));
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target as Node)
            ) {
                setOpenDropdown(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const isSolutionsOpen = openDropdown === "Solutions";
    const isWhoWeServeOpen = openDropdown === "Who We Serve";
    const isResourcesOpen = openDropdown === "Resources";
    const isCompanyOpen = openDropdown === "Company";
    const isPricingOpen = openDropdown === "Pricing";

    return (
        <header
            ref={navbarRef}
            data-slot="navbar"
            className={[
                "sticky top-0 z-50 w-full",
                "bg-surface-muted",
                "flex flex-col items-center justify-center",
                "text-foreground-strong",
            ].join(" ")}
        >
            <nav data-slot="navbar-nav" className="w-full">
                <div
                    data-slot="navbar-container"
                    className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-4 py-2 lg:px-8 lg:py-0"
                >
                    <div
                        data-slot="navbar-row"
                        className="hidden h-(--size-navbar-height) w-full items-center justify-between lg:flex"
                    >
                        <div
                            data-slot="navbar-left"
                            className="flex items-center gap-x-4"
                        >
                            <Link
                                href="/"
                                aria-label="Home"
                                className="inline-flex"
                            >
                                <TractianLogo />
                            </Link>

                            <DesktopMenu
                                openDropdown={openDropdown}
                                onToggle={handleDropdownToggle}
                                dictionary={dictionary}
                            />
                        </div>

                        <NavbarActions
                            currentLanguage={currentLanguage}
                            dictionary={dictionary}
                        />
                    </div>

                    <div
                        data-slot="navbar-mobile-row"
                        className="flex w-full items-center justify-between lg:hidden"
                    >
                        <Link
                            href="/"
                            aria-label="Home"
                            className="inline-flex"
                        >
                            <TractianLogo />
                        </Link>

                        <Button
                            type="button"
                            variant="ghost"
                            aria-label={
                                isMobileMenuOpen ? "Close Menu" : "Open Menu"
                            }
                            onClick={() =>
                                setIsMobileMenuOpen((value) => !value)
                            }
                            className="flex h-10 w-10 items-center justify-center p-0 hover:bg-transparent"
                        >
                            {isMobileMenuOpen ? (
                                <CloseIcon className="h-4 w-4 text-slate-500" />
                            ) : (
                                <HamburgerIcon className="h-6 w-6 text-blue-600" />
                            )}
                        </Button>
                    </div>
                </div>

                {openDropdown !== null && (
                    <button
                        type="button"
                        className="absolute top-full left-0 hidden h-screen w-full bg-black/60 backdrop-blur-[1px] lg:block"
                        onClick={() => setOpenDropdown(null)}
                    />
                )}

                {isSolutionsOpen ? (
                    <SolutionsMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary.solutions}
                    />
                ) : null}

                {isWhoWeServeOpen ? (
                    <WhoWeServeMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary.who_we_serve}
                    />
                ) : null}

                {isResourcesOpen ? (
                    <ResourcesMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary.resources}
                    />
                ) : null}

                {isCompanyOpen ? (
                    <CompanyMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary.company}
                    />
                ) : null}

                {isPricingOpen ? (
                    <PricingMenu
                        currentLanguage={currentLanguage}
                        dictionary={dictionary.pricing}
                    />
                ) : null}

                <MobileMenu
                    isOpen={isMobileMenuOpen}
                    onClose={() => setIsMobileMenuOpen(false)}
                    currentLanguage={currentLanguage}
                    openDropdown={openDropdown}
                    onToggleDropdown={handleDropdownToggle}
                    dictionary={dictionary}
                />
            </nav>
        </header>
    );
};
