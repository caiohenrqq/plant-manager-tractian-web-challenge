import type { ElementType } from "react";
import { AiFailureDetectionIcon } from "@/components/icons/AiFailureDetectionIcon/ai-failure-detection-icon";
import { CmmsIcon } from "@/components/icons/CmmsIcon/cmms-icon";
import { ConditionMonitoringIcon } from "@/components/icons/ConditionMonitoringIcon/condition-monitoring-icon";
import { CustomDashboardsIcon } from "@/components/icons/CustomDashboardsIcon/custom-dashboards-icon";
import { DigitizedQualityIcon } from "@/components/icons/DigitizedQualityIcon/digitized-quality-icon";
import { DowntimePreventionIcon } from "@/components/icons/DowntimePreventionIcon/downtime-prevention-icon";
import { IntegrationsIcon } from "@/components/icons/IntegrationsIcon/integrations-icon";
import { InventoryIcon } from "@/components/icons/InventoryIcon/inventory-icon";
import { ItemIcon as DefaultItemIcon } from "@/components/icons/ItemIcon/item-icon";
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
import { MobileDropdownContainer } from "../MobileDropdownContainer";
import { MobileMenuLink } from "../MobileMenuLink";

interface SolutionsMenuProps {
    currentLanguage: string;
    dictionary: any;
    onClose: () => void;
}

export const SolutionsMenu = ({
    currentLanguage,
    dictionary,
    onClose,
}: SolutionsMenuProps) => {
    const buildHref = (href: string) => `/${currentLanguage}${href}`;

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

    const categories = [
        {
            title: dictionary.solutions.condition_monitoring.title,
            href: buildHref("/#"),
            icon: ConditionMonitoringIcon,
            itemIcons: conditionMonitoringItemIcons,
            items: dictionary.solutions.condition_monitoring.items.map(
                (item: any) => ({
                    ...item,
                    href: buildHref(item.href),
                }),
            ),
        },
        {
            title: dictionary.solutions.cmms.title,
            href: buildHref("/#"),
            icon: CmmsIcon,
            itemIcons: cmmsItemIcons,
            items: dictionary.solutions.cmms.items.map((item: any) => ({
                ...item,
                href: buildHref(item.href),
            })),
        },
        {
            title: dictionary.solutions.oee.title,
            href: buildHref("/#"),
            icon: OeeIcon,
            itemIcons: oeeItemIcons,
            items: dictionary.solutions.oee.items.map((item: any) => ({
                ...item,
                href: buildHref(item.href),
            })),
        },
    ];

    return (
        <MobileDropdownContainer>
            {categories.map((category) => (
                <div key={category.title} className="flex w-full flex-col gap-4">
                    <MobileMenuLink
                        href={category.href}
                        title={category.title}
                        Icon={category.icon}
                        onClick={onClose}
                    />

                    <div className="ml-4 flex w-full flex-col gap-3">
                        {category.items.map((item: any, index: number) => {
                            const ItemIcon =
                                category.itemIcons[index] ?? DefaultItemIcon;
                            return (
                                <MobileMenuLink
                                    key={item.title}
                                    href={item.href}
                                    title={item.title}
                                    description={item.description}
                                    Icon={ItemIcon}
                                    onClick={onClose}
                                />
                            );
                        })}
                    </div>
                </div>
            ))}
        </MobileDropdownContainer>
    );
};
