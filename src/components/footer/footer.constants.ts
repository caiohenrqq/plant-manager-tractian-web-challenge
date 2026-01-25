export type FooterBadge = {
    alt: string;
    src: string;
    maxWidth: number;
    width: number;
    height: number;
};

export type FooterLink = {
    text: string;
    href: string;
    isExternal?: boolean;
};

export type FooterSection = {
    title: string;
    links: FooterLink[];
};

const resolveLinks = (
    section: { links?: FooterLink[] } | undefined,
    fallback: FooterLink[],
): FooterLink[] => {
    if (section?.links?.length) return section.links;
    return fallback;
};

export const FOOTER_BADGES: FooterBadge[] = [
    {
        alt: "Front Runners",
        src: "/footer/front-runners.avif",
        maxWidth: 50,
        width: 149,
        height: 156,
    },
    {
        alt: "Forbes",
        src: "/footer/forbes-ai.avif",
        maxWidth: 60,
        width: 181,
        height: 144,
    },
    {
        alt: "AICPA",
        src: "/footer/aicpa-soc.avif",
        maxWidth: 52,
        width: 157,
        height: 156,
    },
    {
        alt: "SAP Silver Partner",
        src: "/footer/sap-partner.avif",
        maxWidth: 68,
        width: 205,
        height: 120,
    },
    {
        alt: "ISO 27001",
        src: "/footer/BadgeISO27001.avif",
        maxWidth: 90,
        width: 201,
        height: 80,
    },
    {
        alt: "Oracle Cloud",
        src: "/footer/oracle-cloud.avif",
        maxWidth: 59,
        width: 177,
        height: 138,
    },
    {
        alt: "ISO 9001",
        src: "/footer/iso-9001.avif",
        maxWidth: 42,
        width: 180,
        height: 158,
    },
    {
        alt: "Best Meets Requirements",
        src: "/footer/asset-management-best-meets-requirements.avif",
        maxWidth: 42,
        width: 180,
        height: 158,
    },
];

// biome-ignore lint/suspicious/noExplicitAny: <json>
export const getFooterSections = (footerDictionary: any): FooterSection[] => [
    {
        title: footerDictionary.conditionMonitoring.title,
        links: resolveLinks(footerDictionary.conditionMonitoring, [
            {
                text: footerDictionary.conditionMonitoring
                    .vibrationSensorAnalysis,
                href: "/solutions/condition-monitoring/vibration-analysis",
            },
            {
                text: footerDictionary.conditionMonitoring.aiFailureDetection,
                href: "/solutions/condition-monitoring/ai-powered-condition-monitoring",
            },
            {
                text: footerDictionary.conditionMonitoring
                    .reliabilityRootCauseAnalysis,
                href: "/solutions/condition-monitoring",
            },
            {
                text: footerDictionary.conditionMonitoring
                    .downtimePreventionReporting,
                href: "/solutions/condition-monitoring/downtime-prevention-and-reporting",
            },
            {
                text: footerDictionary.conditionMonitoring.sensorSpecifications,
                href: "/solutions/condition-monitoring/sensor-specifications",
            },
        ]),
    },
    {
        title: footerDictionary.cmms.title,
        links: resolveLinks(footerDictionary.cmms, [
            {
                text: footerDictionary.cmms.troubleshootingSOPs,
                href: "/solutions/cmms/maintenance-sop",
            },
            {
                text: footerDictionary.cmms.workOrderManagement,
                href: "/solutions/cmms/work-order-software",
            },
            {
                text: footerDictionary.cmms.partsInventoryManagement,
                href: "/solutions/cmms/inventory-management-software",
            },
            {
                text: footerDictionary.cmms.preventiveMaintenance,
                href: "/solutions/cmms/preventive-maintenance-software",
            },
            {
                text: footerDictionary.cmms.mobileApp,
                href: "/solutions/cmms/mobile-app",
            },
        ]),
    },
    {
        title: footerDictionary.oee.title,
        links: resolveLinks(footerDictionary.oee, [
            {
                text: footerDictionary.oee.aiProductionTracking,
                href: "/solutions/oee/plc-reader",
            },
            {
                text: footerDictionary.oee.operatorPerformance,
                href: "/solutions/oee",
            },
            {
                text: footerDictionary.oee.digitizedQuality,
                href: "/solutions/oee",
            },
            {
                text: footerDictionary.oee.customDashboards,
                href: "/solutions/oee/supervisor-reports",
            },
            {
                text: footerDictionary.oee.utilityProcessAnalytics,
                href: "/solutions/oee/energy-trac",
            },
        ]),
    },
    {
        title: footerDictionary.pricing.title,
        links: resolveLinks(footerDictionary.pricing, [
            {
                text: footerDictionary.pricing.conditionMonitoring,
                href: "/solutions/condition-monitoring/vibration-sensor/pricing",
            },
            {
                text: footerDictionary.pricing.cmmsSoftware,
                href: "/solutions/cmms/pricing",
            },
            {
                text: footerDictionary.pricing.oeePlatform,
                href: "/solutions/oee",
            },
        ]),
    },
    {
        title: footerDictionary.integrations.title,
        links: resolveLinks(footerDictionary.integrations, [
            {
                text: footerDictionary.integrations.oracleNetSuite,
                href: "/solutions/integrations/oracle-netsuite",
            },
            {
                text: footerDictionary.integrations.sap,
                href: "/solutions/integrations/sap",
                isExternal: true,
            },
            {
                text: footerDictionary.integrations.powerBi,
                href: "/solutions/integrations/power-bi",
            },
            {
                text: footerDictionary.integrations.allIntegrations,
                href: "/solutions/integrations",
            },
        ]),
    },
    {
        title: footerDictionary.resources.title,
        links: resolveLinks(footerDictionary.resources, [
            {
                text: footerDictionary.resources.caseStudies,
                href: "/case-studies",
            },
            {
                text: footerDictionary.resources.ebooks,
                href: "/resources",
                isExternal: true,
            },
            {
                text: footerDictionary.resources.blog,
                href: "/blog",
            },
            {
                text: footerDictionary.resources.sops,
                href: "/assets",
            },
            {
                text: footerDictionary.resources.productUpdates,
                href: "https://releases.tractian.com/en",
                isExternal: true,
            },
            {
                text: footerDictionary.resources.tractianAcademy,
                href: "https://academy.tractian.com/en",
                isExternal: true,
            },
            {
                text: footerDictionary.resources.helpCenter,
                href: "https://faq.tractian.com/en/",
                isExternal: true,
            },
            {
                text: footerDictionary.resources.maintenanceCalculators,
                href: "/resources/calculators/maintenance-calculators",
            },
        ]),
    },
    {
        title: footerDictionary.support.title,
        links: resolveLinks(footerDictionary.support, [
            {
                text: footerDictionary.support.aboutUs,
                href: "/about",
            },
            {
                text: footerDictionary.support.referrals,
                href: "/referrals",
            },
            {
                text: footerDictionary.support.careers,
                href: "https://careers.tractian.com/",
                isExternal: true,
            },
            {
                text: footerDictionary.support.newsroom,
                href: "/press",
            },
            {
                text: footerDictionary.support.hardwareWarranty,
                href: "/hardware-warranty",
            },
            {
                text: footerDictionary.support.hostedSoftwareSLA,
                href: "/service-level-agreement",
            },
            {
                text: footerDictionary.support.trustCenter,
                href: "https://trust.tractian.com/",
                isExternal: true,
            },
        ]),
    },
    {
        title: footerDictionary.downloadOurApp.title,
        links: resolveLinks(footerDictionary.downloadOurApp, [
            {
                text: footerDictionary.downloadOurApp.appleStore,
                href: "https://apps.apple.com/app/tractian/id1590498655",
                isExternal: true,
            },
            {
                text: footerDictionary.downloadOurApp.googlePlayStore,
                href: "https://play.google.com/store/apps/details?id=com.tractian.app&pli=1",
                isExternal: true,
            },
            {
                text: footerDictionary.downloadOurApp.sapStore,
                href: "https://store.sap.com/dcp/en/product/display-2001016127_live_v1/tractian-ai-machine-intelligence-software",
                isExternal: true,
            },
        ]),
    },
];
