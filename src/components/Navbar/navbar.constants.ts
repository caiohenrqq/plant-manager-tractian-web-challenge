export type NavbarLink = {
    name: string;
    href: string;
    hasDropdown?: boolean;
};

export const NAV_LINKS: NavbarLink[] = [
    { name: "Solutions", href: "/solutions", hasDropdown: true },
    { name: "Who We Serve", href: "/who-we-serve", hasDropdown: true },
    { name: "Resources", href: "/resources", hasDropdown: true },
    { name: "Company", href: "/company", hasDropdown: true },
    { name: "Pricing", href: "/pricing", hasDropdown: true },
];
