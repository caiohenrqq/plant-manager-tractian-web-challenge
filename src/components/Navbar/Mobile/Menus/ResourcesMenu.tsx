import { BlogIcon } from "@/components/icons/BlogIcon/blog-icon";
import { CalculatorsIcon } from "@/components/icons/CalculatorsIcon/calculators-icon";
import { CaseStudiesIcon } from "@/components/icons/CaseStudiesIcon/case-studies-icon";
import { ChatgptPluginsIcon } from "@/components/icons/ChatgptPluginsIcon/chatgpt-plugins-icon";
import { EbooksIcon } from "@/components/icons/EbooksIcon/ebooks-icon";
import { EventsWebinarsIcon } from "@/components/icons/EventsWebinarsIcon/events-webinars-icon";
import { HelpCenterIcon } from "@/components/icons/HelpCenterIcon/help-center-icon";
import { ProductUpdatesIcon } from "@/components/icons/ProductUpdatesIcon/product-updates-icon";
import { SopsIcon } from "@/components/icons/SopsIcon/sops-icon";
import { TemplatesIcon } from "@/components/icons/TemplatesIcon/templates-icon";
import { TractianAcademyIcon } from "@/components/icons/TractianAcademyIcon/tractian-academy-icon";
import { MobileDropdownContainer } from "../MobileDropdownContainer";
import { MobileMenuLink } from "../MobileMenuLink";
import { MobileMenuSection } from "../MobileMenuSection";

interface ResourcesMenuProps {
    currentLanguage: string;
    dictionary: any;
    onClose: () => void;
}

export const ResourcesMenu = ({
    currentLanguage,
    dictionary,
    onClose,
}: ResourcesMenuProps) => {
    const buildHref = (href: string) => `/${currentLanguage}${href}`;

    const resourcesCenterItems = () => {
        if (currentLanguage === "pt") {
            return [
                {
                    title: dictionary.resources.items.case_studies,
                    href: buildHref("/case-studies"),
                    Icon: CaseStudiesIcon,
                },
                {
                    title: dictionary.resources.items.ebooks,
                    href: buildHref("/resources"),
                    Icon: EbooksIcon,
                },
                {
                    title: dictionary.resources.items.blog,
                    href: buildHref("/blog"),
                    Icon: BlogIcon,
                },
                {
                    title: dictionary.resources.items.templates,
                    href: buildHref("/resources"),
                    Icon: TemplatesIcon,
                },
                {
                    title: dictionary.resources.items.sops,
                    href: buildHref("/assets"),
                    Icon: SopsIcon,
                },
                {
                    title: dictionary.resources.items.chatgpt_plugins,
                    href: buildHref("/resources/ai-agents"),
                    Icon: ChatgptPluginsIcon,
                },
            ].filter((item) => Boolean(item.title));
        }

        return [
            {
                title: dictionary.resources.items.case_studies,
                href: buildHref("/case-studies"),
                Icon: CaseStudiesIcon,
            },
            {
                title: dictionary.resources.items.ebooks,
                href: buildHref("/resources"),
                Icon: EbooksIcon,
            },
            {
                title: dictionary.resources.items.blog,
                href: buildHref("/blog"),
                Icon: BlogIcon,
            },
            {
                title: dictionary.resources.items.templates,
                href: buildHref("/resources"),
                Icon: TemplatesIcon,
            },
            {
                title: dictionary.resources.items.calculators,
                href: buildHref(
                    "/resources/calculators/maintenance-calculators",
                ),
                Icon: CalculatorsIcon,
            },
            {
                title: dictionary.resources.items.events_webinars,
                href: buildHref("/events/hub"),
                Icon: EventsWebinarsIcon,
            },
            {
                title: dictionary.resources.items.sops,
                href: buildHref("/assets"),
                Icon: SopsIcon,
            },
            {
                title: dictionary.resources.items.chatgpt_plugins,
                href: buildHref("/resources/ai-agents"),
                Icon: ChatgptPluginsIcon,
            },
        ].filter((item) => Boolean(item.title));
    };

    const sections = [
        {
            title: dictionary.resources.resources_center,
            items: resourcesCenterItems(),
        },
        {
            title: dictionary.resources.customer_hub,
            items: [
                {
                    title: dictionary.resources.items.product_updates,
                    href: "https://releases.tractian.com/",
                    Icon: ProductUpdatesIcon,
                },
                {
                    title: dictionary.resources.items.tractian_academy,
                    href: "https://academy.tractian.com/en",
                    Icon: TractianAcademyIcon,
                },
                {
                    title: dictionary.resources.items.help_center,
                    href: "https://faq.tractian.com/en/",
                    Icon: HelpCenterIcon,
                },
            ],
        },
    ];

    return (
        <MobileDropdownContainer>
            {sections.map((section) => (
                <MobileMenuSection key={section.title} title={section.title}>
                    {section.items.map((item) => (
                        <MobileMenuLink
                            key={item.title}
                            href={item.href}
                            title={item.title}
                            Icon={item.Icon}
                            onClick={onClose}
                        />
                    ))}
                </MobileMenuSection>
            ))}
        </MobileDropdownContainer>
    );
};
