import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { LanguageSelector } from "@/components/LanguageSelector/language-selector";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "@/components/icons/ChevronDownIcon/chevron-down-icon";
import { NAV_LINKS } from "../navbar.constants";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    currentLanguage: string;
    openDropdown: string | null;
    onToggleDropdown: (name: string) => void;
}

export const MobileMenu = ({
    isOpen,
    onClose,
    currentLanguage,
    openDropdown,
    onToggleDropdown,
}: MobileMenuProps) => {
    const buildHref = (href: string) =>
        href.startsWith("http") ? href : `/${currentLanguage}${href}`;

    const getDropdownItems = (name: string) => {
        switch (name) {
            case "Solutions":
                return [
                    { title: "Condition Monitoring", href: "/#" },
                    { title: "CMMS", href: "/#" },
                    { title: "OEE", href: "/#" },
                ];
            case "Who We Serve":
                return [
                    {
                        title: "Plant Manager",
                        href: "/who-we-serve/plant-manager",
                    },
                    {
                        title: "Reliability Engineer",
                        href: "/who-we-serve/reliability-engineer",
                    },
                    {
                        title: "Maintenance Engineer",
                        href: "/who-we-serve/maintenance-engineer",
                    },
                    {
                        title: "Manufacturing Engineer",
                        href: "/who-we-serve/manufacturing-engineer",
                    },
                ];
            case "Resources":
                return [
                    { title: "Case Studies", href: "/case-studies" },
                    { title: "Ebooks", href: "/resources" },
                    { title: "Blog", href: "/blog" },
                    { title: "Calculators", href: "/resources/calculators" },
                ];
            case "Company":
                return [
                    { title: "About Us", href: "/about" },
                    { title: "Careers", href: "https://careers.tractian.com/" },
                    { title: "Newsroom", href: "/press" },
                ];
            case "Pricing":
                return [
                    {
                        title: "Condition Monitoring",
                        href: "/smart-trac/sensor-pricing",
                    },
                    {
                        title: "CMMS Software",
                        href: "/solutions/cmms/pricing",
                    },
                ];
            default:
                return [];
        }
    };

    return (
        <div
            data-slot="navbar-mobile-panel"
            className={twMerge(
                "lg:hidden absolute right-0 w-full bg-surface border-t border-border-subtle overflow-y-auto transition-transform duration-300 ease-in-out z-50",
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
                    const items = getDropdownItems(link.name);

                    return (
                        <div key={link.name} className="w-full">
                            {link.hasDropdown ? (
                                <>
                                    <button
                                        type="button"
                                        aria-label={`Open ${link.name} menu`}
                                        aria-expanded={isDropdownOpen}
                                        onClick={() =>
                                            onToggleDropdown(link.name)
                                        }
                                        className="flex w-full items-center justify-between px-4 py-3 hover:brightness-125 text-foreground-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <span className="text-body-md">
                                            {link.name}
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

                                    {isDropdownOpen ? (
                                        <div className="ml-4 mb-2 space-y-3 border-l-2 border-border-subtle bg-surface-raised py-2 pl-4">
                                            {items.map((item) => (
                                                <Link
                                                    key={item.title}
                                                    href={buildHref(item.href)}
                                                    className="block py-1 text-sm text-foreground-subtle"
                                                    onClick={onClose}
                                                >
                                                    {item.title}
                                                </Link>
                                            ))}
                                        </div>
                                    ) : null}
                                </>
                            ) : (
                                <Link
                                    href={buildHref(link.href)}
                                    onClick={onClose}
                                    className="flex w-full items-center justify-between px-4 py-3 hover:brightness-125 text-foreground-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                                >
                                    <span className="text-body-md">
                                        {link.name}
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
                            Login
                        </Button>
                    </Link>

                    <Link href="#" onClick={onClose} className="w-full">
                        <Button className="w-full">Get Demo</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};
