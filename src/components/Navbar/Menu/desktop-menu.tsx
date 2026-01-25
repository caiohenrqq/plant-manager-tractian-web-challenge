import Link from "next/link";
import { ChevronDown } from "@/components/icons/ChevronDownIcon/chevron-down-icon";
import { NAV_LINKS } from "../navbar.constants";

interface DesktopMenuProps {
    openDropdown: string | null;
    onToggle: (name: string) => void;
    dictionary: any;
}

export const DesktopMenu = ({
    openDropdown,
    onToggle,
    dictionary,
}: DesktopMenuProps) => {
    return (
        <div
            data-slot="navbar-links"
            className="flex h-(--size-navbar-height) items-center"
        >
            {NAV_LINKS.map((link) => {
                const isOpen = openDropdown === link.name;
                const linkName = dictionary.links[link.key];

                return (
                    <div
                        data-slot="navbar-link-item"
                        key={link.name}
                        className="flex h-full items-center pl-4 xl:pl-8"
                    >
                        {link.hasDropdown ? (
                            <button
                                type="button"
                                aria-label={`Open ${linkName} menu`}
                                aria-expanded={isOpen}
                                onClick={() => onToggle(link.name)}
                                className="group flex cursor-pointer items-center gap-x-2"
                            >
                                <p className="select-none font-medium text-slate-500 transition-colors hover:text-blue-600 group-hover:text-blue-600 group-aria-expanded:text-blue-600">
                                    {linkName}
                                </p>

                                <ChevronDown
                                    className={`pointer-events-none h-3 w-3 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                                />
                            </button>
                        ) : (
                            <Link
                                href={link.href}
                                className="select-none font-medium text-slate-500 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                {linkName}
                            </Link>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
