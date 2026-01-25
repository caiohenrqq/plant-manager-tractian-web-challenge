import { CmmsIcon } from "@/components/icons/CmmsIcon/cmms-icon";
import { ConditionMonitoringIcon } from "@/components/icons/ConditionMonitoringIcon/condition-monitoring-icon";
import { MobileDropdownContainer } from "../MobileDropdownContainer";
import { MobileMenuLink } from "../MobileMenuLink";
import { MobileMenuSection } from "../MobileMenuSection";

interface PricingMenuProps {
    currentLanguage: string;
    dictionary: any;
    onClose: () => void;
}

export const PricingMenu = ({
    currentLanguage,
    dictionary,
    onClose,
}: PricingMenuProps) => {
    const buildHref = (href: string) => `/${currentLanguage}${href}`;

    const items = [
        {
            title: dictionary.pricing.items.condition_monitoring,
            href: buildHref("/smart-trac/sensor-pricing"),
            Icon: ConditionMonitoringIcon,
        },
        {
            title: dictionary.pricing.items.cmms_software,
            href: buildHref("/solutions/cmms/pricing"),
            Icon: CmmsIcon,
        },
    ];

    return (
        <MobileDropdownContainer>
            <MobileMenuSection>
                {items.map((item) => (
                    <MobileMenuLink
                        key={item.title}
                        href={item.href}
                        title={item.title}
                        Icon={item.Icon}
                        onClick={onClose}
                    />
                ))}
            </MobileMenuSection>
        </MobileDropdownContainer>
    );
};
