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
import { ChemicalsPtIcon } from "@/components/icons/ChemicalsPtIcon/chemicals-pt-icon";
import { FoodBeveragePtIcon } from "@/components/icons/FoodBeveragePtIcon/food-beverage-pt-icon";
import { MiningPtIcon } from "@/components/icons/MiningPtIcon/mining-pt-icon";
import { PulpPaperIcon } from "@/components/icons/PulpPaperIcon/pulp-paper-icon";
import { UsinasAgricolaIcon } from "@/components/icons/UsinasAgricolaIcon/usinas-agricola-icon";

import { MENU_STYLES } from "../menu-styles";

type MenuIcon = ComponentType<{ className?: string }>;

type MenuItem = {
    title: string;
    href: string;
    Icon: MenuIcon;
    iconClassName?: string;
};

export interface WhoWeServeMenuProps {
    currentLanguage: string;
    dictionary: any;
}

const menuVariants = tv({
    slots: {
        root: "absolute left-0 top-full z-30 w-full bg-surface-raised",
        overlay: "absolute inset-0 h-full w-full",
        container: "relative mx-auto w-full max-w-7xl px-8 pb-12 pt-8",
        columns: "flex w-full gap-4 lg:justify-between",
        column: "animate__animated animate__fadeIn animate__fast flex w-full flex-col gap-6 border-l border-slate-300 pl-4",
        heading: "text-slate-500! text-body-sm",
        roleList: "flex w-full flex-col gap-4",
        sectorGrid: "grid w-full grid-cols-3 gap-4",
        link: "group flex w-full items-center gap-2",
        iconWrap:
            "flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-200 bg-white lg:bg-transparent",
        article: "flex w-full flex-1 flex-col",
        title: MENU_STYLES.LINK_TITLE,
        arrow: "h-3.5 w-3.5 text-blue-600 opacity-0 transition-all duration-150 group-hover:opacity-100",
    },
});

const buildHref = (currentLanguage: string, href: string) =>
    `/${currentLanguage}${href}`;

const roleItems = (currentLanguage: string, dictionary: any): MenuItem[] =>
    [
        {
            title: dictionary.items.plant_manager,
            href: buildHref(currentLanguage, "/who-we-serve/plant-manager"),
            Icon: PersonIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.reliability_engineer,
            href: buildHref(
                currentLanguage,
                "/who-we-serve/reliability-engineer",
            ),
            Icon: PersonIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.maintenance_engineer,
            href: buildHref(
                currentLanguage,
                "/who-we-serve/maintenance-engineer",
            ),
            Icon: PersonIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.manufacturing_engineer,
            href: buildHref(
                currentLanguage,
                "/who-we-serve/manufacturing-engineer",
            ),
            Icon: PersonIcon,
            iconClassName: "text-icon-subtle",
        },
    ].filter((item) => Boolean(item.title));

const sectorItems = (currentLanguage: string, dictionary: any): MenuItem[] => {
    if (currentLanguage === "pt") {
        const ptIconClassName = "h-5 w-5 text-slate-400";
        return [
            {
                title: dictionary.items.automotive_parts,
                href: buildHref(currentLanguage, "/industry/automotive"),
                Icon: AutomotivePartsIcon,
                iconClassName: ptIconClassName,
            },
            {
                title: dictionary.items.mining_metals,
                href: buildHref(currentLanguage, "/industry/mining-sector"),
                Icon: MiningPtIcon,
                iconClassName: ptIconClassName,
            },
            {
                title: dictionary.items.chemicals,
                href: buildHref(currentLanguage, "/industry/chemical"),
                Icon: ChemicalsPtIcon,
                iconClassName: ptIconClassName,
            },
            {
                title: dictionary.items.mills_agriculture,
                href: buildHref(
                    currentLanguage,
                    "/industry/mills-and-agriculture",
                ),
                Icon: UsinasAgricolaIcon,
                iconClassName: ptIconClassName,
            },
            {
                title: dictionary.items.food_beverage,
                href: buildHref(currentLanguage, "/industry/food-and-beverage"),
                Icon: FoodBeveragePtIcon,
                iconClassName: ptIconClassName,
            },
            {
                title: dictionary.items.pulp_paper,
                href: buildHref(currentLanguage, "/industry/pulp-and-paper"),
                Icon: PulpPaperIcon,
                iconClassName: ptIconClassName,
            },
        ].filter((item) => Boolean(item.title));
    }

    return [
        {
            title: dictionary.items.automotive_parts,
            href: buildHref(currentLanguage, "/industry/automotive"),
            Icon: AutomotivePartsIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.chemicals,
            href: buildHref(currentLanguage, "/industry/chemical"),
            Icon: ChemicalsIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.facilities,
            href: buildHref(
                currentLanguage,
                "/industry/facilities-maintenance-software",
            ),
            Icon: FacilitiesIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.fleet,
            href: buildHref(
                currentLanguage,
                "/industry/fleet-maintenance-software",
            ),
            Icon: FleetIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.food_beverage,
            href: buildHref(currentLanguage, "/industry/food-and-beverage"),
            Icon: FoodBeverageIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.heavy_equipment,
            href: buildHref(
                currentLanguage,
                "/industry/heavy-equipment-maintenance-software",
            ),
            Icon: HeavyEquipmentIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.manufacturing,
            href: buildHref(
                currentLanguage,
                "/industry/manufacturing-maintenance-software",
            ),
            Icon: ManufacturingIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.mills_agriculture,
            href: buildHref(currentLanguage, "/industry/mills-and-agriculture"),
            Icon: MillsAgricultureIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.mining_metals,
            href: buildHref(currentLanguage, "/industry/mining-sector"),
            Icon: MiningMetalsIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.oil_gas,
            href: buildHref(
                currentLanguage,
                "/industry/oil-gas-maintenance-software",
            ),
            Icon: OilGasIcon,
            iconClassName: "text-icon-subtle",
        },
        {
            title: dictionary.items.pulp_paper,
            href: buildHref(currentLanguage, "/industry/pulp-and-paper"),
            Icon: MillsAgricultureIcon,
            iconClassName: "text-icon-subtle",
        },
    ].filter((item) => Boolean(item.title));
};

const WhoWeServeMenu = ({
    currentLanguage,
    dictionary,
}: WhoWeServeMenuProps) => {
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

    const roles = roleItems(currentLanguage, dictionary);
    const sectors = sectorItems(currentLanguage, dictionary);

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
                        <p className={heading()}>{dictionary.by_role}</p>

                        <div className={roleList()}>
                            {roles.map((item) => renderItem(item))}
                        </div>
                    </div>

                    <div className={column()}>
                        <p className={heading()}>{dictionary.by_sector}</p>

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
