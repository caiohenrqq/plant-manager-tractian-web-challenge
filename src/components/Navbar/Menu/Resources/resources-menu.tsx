"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { tv } from "tailwind-variants";

import { BlogIcon } from "@/components/icons/BlogIcon/blog-icon";
import { CalculatorsIcon } from "@/components/icons/CalculatorsIcon/calculators-icon";
import { CaseStudiesIcon } from "@/components/icons/CaseStudiesIcon/case-studies-icon";
import { ChatgptPluginsIcon } from "@/components/icons/ChatgptPluginsIcon/chatgpt-plugins-icon";
import { EbooksIcon } from "@/components/icons/EbooksIcon/ebooks-icon";
import { EventsWebinarsIcon } from "@/components/icons/EventsWebinarsIcon/events-webinars-icon";
import { HelpCenterIcon } from "@/components/icons/HelpCenterIcon/help-center-icon";
import { HoverArrowIcon } from "@/components/icons/HoverArrowIcon/hover-arrow-icon";
import { ProductUpdatesIcon } from "@/components/icons/ProductUpdatesIcon/product-updates-icon";
import { SopsIcon } from "@/components/icons/SopsIcon/sops-icon";
import { TemplatesIcon } from "@/components/icons/TemplatesIcon/templates-icon";
import { TractianAcademyIcon } from "@/components/icons/TractianAcademyIcon/tractian-academy-icon";

type MenuIcon = ComponentType<{ className?: string }>;

type MenuItem = {
    title: string;
    href: string;
    Icon: MenuIcon;
    iconClassName?: string;
};

export interface ResourcesMenuProps {
    currentLanguage: string;
}

const menuVariants = tv({
    slots: {
        root: "absolute left-0 top-full z-30 w-full",
        overlay: "absolute inset-0 h-full w-full",
        container:
            "relative mx-auto h-[254px] w-full max-w-[970px] bg-[#f8fafc] px-8 pb-12 pt-8 text-[#334155] leading-6",
        columns: "flex w-full gap-4 lg:justify-between",
        column: "animate__animated animate__fadeIn animate__fast flex w-full flex-col gap-6 border-l border-slate-300 pl-4",
        heading: "text-slate-500 text-body-sm",
        grid: "grid w-full grid-cols-3 gap-4",
        list: "flex w-full flex-col gap-4",
        link: "group flex w-full items-center gap-2",
        iconWrap:
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-neutral-200 bg-white lg:bg-transparent",
        article: "flex w-full flex-1 flex-col",
        title: "text-slate-500 transition-all duration-150 group-hover:text-blue-600 lg:font-semibold lg:text-slate-700 text-title-sm",
        arrow: "h-3.5 w-3.5 text-blue-600 opacity-0 transition-all duration-150 group-hover:opacity-100",
        rightColumn: "w-full max-w-[30%]",
    },
});

const buildHref = (currentLanguage: string, href: string) =>
    `/${currentLanguage}${href}`;

const resourcesCenterItems = (currentLanguage: string): MenuItem[] => [
    {
        title: "Case Studies",
        href: buildHref(currentLanguage, "/case-studies"),
        Icon: CaseStudiesIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Ebooks",
        href: buildHref(currentLanguage, "/resources"),
        Icon: EbooksIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Blog",
        href: buildHref(currentLanguage, "/blog"),
        Icon: BlogIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Templates",
        href: buildHref(currentLanguage, "/resources"),
        Icon: TemplatesIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Calculators",
        href: buildHref(
            currentLanguage,
            "/resources/calculators/maintenance-calculators",
        ),
        Icon: CalculatorsIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Events & Webinars",
        href: buildHref(currentLanguage, "/events/hub"),
        Icon: EventsWebinarsIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "SOPs",
        href: buildHref(currentLanguage, "/assets"),
        Icon: SopsIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "ChatGPT Plugins",
        href: buildHref(currentLanguage, "/resources/ai-agents"),
        Icon: ChatgptPluginsIcon,
        iconClassName: "text-icon-subtle",
    },
];

const customerHubItems = (): MenuItem[] => [
    {
        title: "Product Updates",
        href: "https://releases.tractian.com/",
        Icon: ProductUpdatesIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Tractian Academy",
        href: "https://academy.tractian.com/en",
        Icon: TractianAcademyIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Help Center",
        href: "https://faq.tractian.com/en/",
        Icon: HelpCenterIcon,
        iconClassName: "text-icon-subtle",
    },
];

export const ResourcesMenu = ({ currentLanguage }: ResourcesMenuProps) => {
    const {
        root,
        overlay,
        container,
        columns,
        column,
        heading,
        grid,
        list,
        link,
        iconWrap,
        article,
        title,
        arrow,
        rightColumn,
    } = menuVariants();

    const resources = resourcesCenterItems(currentLanguage);
    const customerHub = customerHubItems();

    const renderItem = (item: MenuItem) => (
        <Link key={item.title} className={link()} href={item.href}>
            <figure className={iconWrap()}>
                {item.iconClassName ? (
                    <item.Icon className={item.iconClassName} />
                ) : (
                    <item.Icon />
                )}
            </figure>

            <article className={article()}>
                <div className="flex items-center gap-2">
                    <p className={title()}>{item.title}</p>
                    <HoverArrowIcon className={arrow()} />
                </div>
            </article>
        </Link>
    );

    return (
        <div className={root()}>
            <div className={overlay()} />

            <div className={container()}>
                <div className={columns()}>
                    <div className={column()}>
                        <p className={heading()}>Resources Center</p>
                        <div className={grid()}>
                            {resources.map((item) => renderItem(item))}
                        </div>
                    </div>

                    <div className={`${column()} ${rightColumn()}`}>
                        <p className={heading()}>Customer Hub</p>
                        <div className={list()}>
                            {customerHub.map((item) => renderItem(item))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
