export type NavbarLink = {
    key: "solutions" | "who_we_serve" | "resources" | "company" | "pricing";
    name: string;
    href: string;
    hasDropdown?: boolean;
};

export const NAV_LINKS: NavbarLink[] = [
    { key: "solutions", name: "Solutions", href: "/solutions", hasDropdown: true },
    { key: "who_we_serve", name: "Who We Serve", href: "/who-we-serve", hasDropdown: true },
    { key: "resources", name: "Resources", href: "/resources", hasDropdown: true },
    { key: "company", name: "Company", href: "/company", hasDropdown: true },
    { key: "pricing", name: "Pricing", href: "/pricing", hasDropdown: true },
];
