"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { tv } from "tailwind-variants";

import { AutomotivePartsIcon } from "@/components/icons/AutomotivePartsIcon/automotive-parts-icon";
import { ChemicalsIcon } from "@/components/icons/ChemicalsIcon/chemicals-icon";
import { FacilitiesIcon } from "@/components/icons/FacilitiesIcon/facilities-icon";
import { FleetIcon } from "@/components/icons/FleetIcon/fleet-icon";
import { FoodBeverageIcon } from "@/components/icons/FoodBeverageIcon/food-beverage-icon";
import { HeavyEquipmentIcon } from "@/components/icons/HeavyEquipmentIcon/heavy-equipment-icon";
import { HoverArrowIcon } from "@/components/icons/HoverArrowIcon/hover-arrow-icon";
import { ManufacturingIcon } from "@/components/icons/ManufacturingIcon/manufacturing-icon";
import { MillsAgricultureIcon } from "@/components/icons/MillsAgricultureIcon/mills-agriculture-icon";
import { MiningMetalsIcon } from "@/components/icons/MiningMetalsIcon/mining-metals-icon";
import { OilGasIcon } from "@/components/icons/OilGasIcon/oil-gas-icon";
import { PersonIcon } from "@/components/icons/PersonIcon/person-icon";

type MenuIcon = ComponentType<{ className?: string }>;

type MenuItem = {
    title: string;
    href: string;
    Icon: MenuIcon;
    iconClassName?: string;
};

export interface WhoWeServeMenuProps {
    currentLanguage: string;
}

const menuVariants = tv({
    slots: {
        root: "absolute left-0 top-full z-30 w-full bg-surface-raised",
        overlay: "absolute inset-0 h-full w-full",
        container: "relative mx-auto w-full max-w-7xl px-8 pb-12 pt-8",
        columns: "flex w-full gap-4 lg:justify-between",
        column: "animate__animated animate__fadeIn animate__fast flex w-full flex-col gap-6 border-l border-slate-300 pl-4",
        heading: "text-slate-500 text-body-sm",
        roleList: "flex w-full flex-col gap-4",
        sectorGrid: "grid w-full grid-cols-3 gap-4",
        link: "group flex w-full items-center gap-2",
        iconWrap:
            "flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 bg-white lg:bg-transparent",
        article: "flex w-full flex-1 flex-col",
        title: "text-slate-500 font-semibold transition-all duration-150 group-hover:text-blue-600 lg:text-slate-700 text-title-sm",
        arrow: "h-3.5 w-3.5 text-blue-600 opacity-0 transition-all duration-150 group-hover:opacity-100",
    },
});

const buildHref = (currentLanguage: string, href: string) =>
    `/${currentLanguage}${href}`;

const roleItems = (currentLanguage: string): MenuItem[] => [
    {
        title: "Plant Manager",
        href: buildHref(currentLanguage, "/who-we-serve/plant-manager"),
        Icon: PersonIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Reliability Engineer",
        href: buildHref(currentLanguage, "/who-we-serve/reliability-engineer"),
        Icon: PersonIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Maintenance Engineer",
        href: buildHref(currentLanguage, "/who-we-serve/maintenance-engineer"),
        Icon: PersonIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Manufacturing Engineer",
        href: buildHref(
            currentLanguage,
            "/who-we-serve/manufacturing-engineer",
        ),
        Icon: PersonIcon,
        iconClassName: "text-icon-subtle",
    },
];

const sectorItems = (currentLanguage: string): MenuItem[] => [
    {
        title: "Automotive & Parts ",
        href: buildHref(currentLanguage, "/industry/automotive"),
        Icon: AutomotivePartsIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Chemicals",
        href: buildHref(currentLanguage, "/industry/chemical"),
        Icon: ChemicalsIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Facilities",
        href: buildHref(
            currentLanguage,
            "/industry/facilities-maintenance-software",
        ),
        Icon: FacilitiesIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Fleet",
        href: buildHref(
            currentLanguage,
            "/industry/fleet-maintenance-software",
        ),
        Icon: FleetIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Food & Beverage",
        href: buildHref(currentLanguage, "/industry/food-and-beverage"),
        Icon: FoodBeverageIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Heavy Equipment",
        href: buildHref(
            currentLanguage,
            "/industry/heavy-equipment-maintenance-software",
        ),
        Icon: HeavyEquipmentIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Manufacturing",
        href: buildHref(
            currentLanguage,
            "/industry/manufacturing-maintenance-software",
        ),
        Icon: ManufacturingIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Mills & Agriculture",
        href: buildHref(currentLanguage, "/industry/mills-and-agriculture"),
        Icon: MillsAgricultureIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Mining & Metals ",
        href: buildHref(currentLanguage, "/industry/mining-sector"),
        Icon: MiningMetalsIcon,
        iconClassName: "text-icon-subtle",
    },
    {
        title: "Oil & Gas",
        href: buildHref(
            currentLanguage,
            "/industry/oil-gas-maintenance-software",
        ),
        Icon: OilGasIcon,
        iconClassName: "text-icon-subtle",
    },
];

const WhoWeServeMenu = ({ currentLanguage }: WhoWeServeMenuProps) => {
    const {
        root,
        overlay,
        container,
        columns,
        column,
        heading,
        roleList,
        sectorGrid,
        link,
        iconWrap,
        article,
        title,
        arrow,
    } = menuVariants();

    const roles = roleItems(currentLanguage);
    const sectors = sectorItems(currentLanguage);

    const renderItem = (item: MenuItem) => (
        <Link key={item.href} className={link()} href={item.href}>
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
                    <div className={`${column()} max-w-[25%]`}>
                        <p className={heading()}>By Role</p>

                        <div className={roleList()}>
                            {roles.map((item) => renderItem(item))}
                        </div>
                    </div>

                    <div className={column()}>
                        <p className={heading()}>By Sector</p>

                        <div className={sectorGrid()}>
                            {sectors.map((item) => renderItem(item))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { WhoWeServeMenu };
