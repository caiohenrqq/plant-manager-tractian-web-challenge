"use client";

import Link from "next/link";
import type { ElementType } from "react";
import { tv } from "tailwind-variants";

import { AiFailureDetectionIcon } from "@/components/icons/AiFailureDetectionIcon/ai-failure-detection-icon";
import { CmmsIcon } from "@/components/icons/CmmsIcon/cmms-icon";
import { ConditionMonitoringIcon } from "@/components/icons/ConditionMonitoringIcon/condition-monitoring-icon";
import { CustomDashboardsIcon } from "@/components/icons/CustomDashboardsIcon/custom-dashboards-icon";
import { DigitizedQualityIcon } from "@/components/icons/DigitizedQualityIcon/digitized-quality-icon";
import { DowntimePreventionIcon } from "@/components/icons/DowntimePreventionIcon/downtime-prevention-icon";
import { HoverArrowIcon } from "@/components/icons/HoverArrowIcon/hover-arrow-icon";
import { IntegrationsIcon } from "@/components/icons/IntegrationsIcon/integrations-icon";
import { InventoryIcon } from "@/components/icons/InventoryIcon/inventory-icon";
import { ItemIcon } from "@/components/icons/ItemIcon/item-icon";
import { OeeIcon } from "@/components/icons/OeeIcon/oee-icon";
import { OperatorPerformanceIcon } from "@/components/icons/OperatorPerformanceIcon/operator-performance-icon";
import { PreventiveMaintenanceIcon } from "@/components/icons/PreventiveMaintenanceIcon/preventive-maintenance-icon";
import { ProductionTrackingIcon } from "@/components/icons/ProductionTrackingIcon/production-tracking-icon";
import { ReliabilityIcon } from "@/components/icons/ReliabilityIcon/reliability-icon";
import { SensorSpecificationsIcon } from "@/components/icons/SensorSpecificationsIcon/sensor-specifications-icon";
import { SopsIcon } from "@/components/icons/SopsIcon/sops-icon";
import { UtilityAnalyticsIcon } from "@/components/icons/UtilityAnalyticsIcon/utility-analytics-icon";
import { VibrationSensorIcon } from "@/components/icons/VibrationSensorIcon/vibration-sensor-icon";
import { WorkOrderIcon } from "@/components/icons/WorkOrderIcon/work-order-icon";

import { MENU_STYLES } from "../menu-styles";

interface SolutionItem {
    title: string;
    description: string;
    href: string;
}

interface SolutionCategory {
    title: string;
    href?: string;
    items: SolutionItem[];
}

export interface SolutionsMenuProps {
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
        categoryLink: "group flex w-full items-center gap-2",
        itemsWrap: "flex w-full flex-col gap-4",
        itemLink: "group flex w-full items-center gap-2",
        iconWrap:
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-neutral-200 bg-white lg:bg-transparent",
        article: "flex w-full flex-1 flex-col",
        titleLg: MENU_STYLES.LINK_TITLE_LG,
        titleSm: MENU_STYLES.LINK_TITLE,
        arrow: "h-3.5 w-3.5 text-blue-600 opacity-0 transition-all duration-150 group-hover:opacity-100",
        desc: MENU_STYLES.DESCRIPTION,
    },
});

const buildHref = (currentLanguage: string, href: string) =>
    `/${currentLanguage}${href}`;

const solutionsData = (currentLanguage: string, dictionary: any) => ({
    condition_monitoring: {
        title: dictionary.condition_monitoring.title,
        href: buildHref(currentLanguage, "/#"),
        items: dictionary.condition_monitoring.items.map((item: any) => ({
            ...item,
            href: buildHref(currentLanguage, item.href),
        })),
    },
    cmms: {
        title: dictionary.cmms.title,
        href: buildHref(currentLanguage, "/#"),
        items: dictionary.cmms.items.map((item: any) => ({
            ...item,
            href: buildHref(currentLanguage, item.href),
        })),
    },
    oee: {
        title: dictionary.oee.title,
        href: buildHref(currentLanguage, "/#"),
        items: dictionary.oee.items.map((item: any) => ({
            ...item,
            href: buildHref(currentLanguage, item.href),
        })),
    },
});

export const SolutionsMenu = ({
    currentLanguage,
    dictionary,
}: SolutionsMenuProps) => {
    const {
        root,
        overlay,
        container,
        columns,
        column,
        categoryLink,
        itemsWrap,
        itemLink,
        iconWrap,
        article,
        titleLg,
        titleSm,
        arrow,
        desc,
    } = menuVariants();

    const data = solutionsData(currentLanguage, dictionary);

    const conditionMonitoringItemIcons: ElementType[] = [
        VibrationSensorIcon,
        AiFailureDetectionIcon,
        ReliabilityIcon,
        DowntimePreventionIcon,
        SensorSpecificationsIcon,
    ];

    const cmmsItemIcons: ElementType[] = [
        SopsIcon,
        WorkOrderIcon,
        InventoryIcon,
        PreventiveMaintenanceIcon,
        IntegrationsIcon,
    ];

    const oeeItemIcons: ElementType[] = [
        ProductionTrackingIcon,
        OperatorPerformanceIcon,
        DigitizedQualityIcon,
        CustomDashboardsIcon,
        UtilityAnalyticsIcon,
    ];

    const renderCategory = (
        category: SolutionCategory,
        CategoryIcon: ElementType,
        itemIcons: ElementType[],
    ) => {
        const categoryHref = category.href ?? "#";
        const FallbackIcon: ElementType = ItemIcon;

        return (
            <div className={column()}>
                <Link href={categoryHref} className={categoryLink()}>
                    <figure className={iconWrap()}>
                        <CategoryIcon className="h-5 w-5 text-icon-subtle" />
                    </figure>

                    <article className={article()}>
                        <div className="flex items-center gap-2">
                            <p className={titleLg()}>{category.title}</p>
                            <HoverArrowIcon className={arrow()} />
                        </div>
                    </article>
                </Link>

                <div className={itemsWrap()}>
                    {category.items.map((item, index) => {
                        const ItemIconComponent =
                            itemIcons[index] ?? FallbackIcon;

                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className={itemLink()}
                            >
                                <figure className={iconWrap()}>
                                    <ItemIconComponent className="h-5 w-5 text-icon-subtle" />
                                </figure>

                                <article className={article()}>
                                    <div className="flex items-center gap-2">
                                        <p className={titleSm()}>
                                            {item.title}
                                        </p>
                                        <HoverArrowIcon className={arrow()} />
                                    </div>

                                    <p className={desc()}>{item.description}</p>
                                </article>
                            </Link>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className={root()}>
            <div className={overlay()} />

            <div className={container()}>
                <div className={columns()}>
                    {renderCategory(
                        data.condition_monitoring,
                        ConditionMonitoringIcon,
                        conditionMonitoringItemIcons,
                    )}

                    {renderCategory(data.cmms, CmmsIcon, cmmsItemIcons)}

                    {renderCategory(data.oee, OeeIcon, oeeItemIcons)}
                </div>
            </div>
        </div>
    );
};
