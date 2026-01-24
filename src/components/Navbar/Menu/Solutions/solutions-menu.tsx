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
        titleLg:
            "text-slate-500 transition-all duration-150 group-hover:text-blue-600 lg:font-semibold text-title-lg",
        titleSm:
            "text-slate-500 transition-all duration-150 group-hover:text-blue-600 lg:font-semibold text-title-sm",
        arrow: "h-3.5 w-3.5 text-blue-600 opacity-0 transition-all duration-150 group-hover:opacity-100",
        desc: "text-tag",
    },
});

const buildHref = (currentLanguage: string, href: string) =>
    `/${currentLanguage}${href}`;

const solutionsData = (currentLanguage: string) => ({
    condition_monitoring: {
        title: "Tractian Condition Monitoring",
        items: [
            {
                title: "Vibration Sensor & Analysis",
                description:
                    "All the tools you need to remotely monitor machine health.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "AI Failure Detection",
                description: "Spot issues early, trigger automatic alerts.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Reliability & Root Cause Analysis",
                description:
                    "Get to the why faster, build your reliability program.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Downtime Prevention & Reporting",
                description:
                    "Uncover failure trends, act before breakdowns happen.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Sensor Specifications",
                description:
                    "Monitor real-time vibration, temperature, runtime, and RPM.",
                href: buildHref(currentLanguage, "/#"),
            },
        ],
    },
    cmms: {
        title: "Tractian CMMS",
        items: [
            {
                title: "Troubleshooting & SOPs",
                description: "Guide technicians with smart SOPs and checklists.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Work Order Management",
                description:
                    "Plan, assign, and track every work order in one place.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Parts Inventory Management",
                description:
                    "Track critical parts and link them to maintenance tasks.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Preventive Maintenance",
                description:
                    "Automate tasks, prevent failures, and cut downtime.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Integrations",
                description:
                    "Connect Tractian with ERPs, sensors, and data systems.",
                href: buildHref(currentLanguage, "/#"),
            },
        ],
    },
    oee: {
        title: "Tractian OEE",
        items: [
            {
                title: "AI Production Tracking",
                description:
                    "Get status of production, lines, stations with live insights.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Operator Performance",
                description: "Connect and empower the frontline.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Digitized Quality",
                description: "Take quality forms and measurements digital.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Custom Dashboards",
                description: "Drive operations with real-time data reports.",
                href: buildHref(currentLanguage, "/#"),
            },
            {
                title: "Utility & Process Analytics",
                description: "Analyze energy consumption and process metrics.",
                href: buildHref(currentLanguage, "/#"),
            },
        ],
    },
});

export const SolutionsMenu = ({ currentLanguage }: SolutionsMenuProps) => {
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

    const data = solutionsData(currentLanguage);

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