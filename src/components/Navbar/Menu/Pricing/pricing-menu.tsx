/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <Purely decorative> */
"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { tv } from "tailwind-variants";

import { CmmsIcon } from "@/components/icons/CmmsIcon/cmms-icon";
import { ConditionMonitoringIcon } from "@/components/icons/ConditionMonitoringIcon/condition-monitoring-icon";
import { HoverArrowIcon } from "@/components/icons/HoverArrowIcon/hover-arrow-icon";

import { MENU_STYLES } from "../menu-styles";

type MenuIcon = ComponentType<{ className?: string }>;

type PricingItem = {
    title: string;
    href: string;
    Icon: MenuIcon;
    iconClassName?: string;
};

export interface PricingMenuProps {
    currentLanguage: string;
    dictionary: any;
}

const menuVariants = tv({
    slots: {
        container:
            "relative z-30 mx-auto w-full max-w-[970px] bg-slate-50 px-8 pb-12 pt-8",
        columns: "flex w-full gap-4 lg:justify-between",
        column: "animate__animated animate__fadeIn animate__fast flex w-full border-l border-slate-300 pl-4",
        link: "group flex w-full items-center gap-2",
        iconWrap:
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-neutral-200 bg-white lg:bg-transparent",
        article: "flex w-full flex-1 flex-col",
        title: MENU_STYLES.LINK_TITLE,
        arrow: "h-3.5 w-3.5 text-blue-600 opacity-0 transition-all duration-150 group-hover:opacity-100",
    },
});

const buildHref = (currentLanguage: string, href: string) =>
    href.startsWith("http") ? href : `/${currentLanguage}${href}`;

export const PricingMenu = ({
    currentLanguage,
    dictionary,
}: PricingMenuProps) => {
    const {
        container,
        columns,
        column,
        link,
        iconWrap,
        article,
        title,
        arrow,
    } = menuVariants();

    const pricingItems: PricingItem[] = [
        {
            title: dictionary.items.condition_monitoring,
            href: "/smart-trac/sensor-pricing",
            Icon: ConditionMonitoringIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.cmms_software,
            href: "/solutions/cmms/pricing",
            Icon: CmmsIcon,
            iconClassName: "text-icon-subtle",
        },
    ];

    return (
        <div className={container()}>
            <div className={columns()}>
                {pricingItems.map((item) => (
                    <div key={item.title} className={column()}>
                        <Link
                            className={link()}
                            href={buildHref(currentLanguage, item.href)}
                        >
                            <figure className={iconWrap()}>
                                <item.Icon
                                    className={
                                        item.iconClassName ?? "text-icon-subtle"
                                    }
                                />
                            </figure>

                            <article className={article()}>
                                <div className="flex items-center gap-2">
                                    <p className={title()}>{item.title}</p>
                                    <HoverArrowIcon className={arrow()} />
                                </div>
                            </article>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};
