import Link from "next/link";
import Image from "next/image";
import { ContactUsIcon } from "@/components/icons/ContactUsIcon/contact-us-icon";
import { ReferralsIcon } from "@/components/icons/ReferralsIcon/referrals-icon";
import { TrustCenterIcon } from "@/components/icons/TrustCenterIcon/trust-center-icon";
import { MobileDropdownContainer } from "../MobileDropdownContainer";
import { MobileMenuLink } from "../MobileMenuLink";
import { MobileMenuSection } from "../MobileMenuSection";

interface CompanyMenuProps {
    currentLanguage: string;
    dictionary: any;
    onClose: () => void;
}

export const CompanyMenu = ({
    currentLanguage,
    dictionary,
    onClose,
}: CompanyMenuProps) => {
    const buildHref = (href: string) =>
        href.startsWith("http") ? href : `/${currentLanguage}${href}`;

    const aboutTractian = {
        title: dictionary.company.about_tractian,
        items: [
            {
                title: dictionary.company.items.about_us,
                href: buildHref("/about"),
                imageSrc: "/company-menu/about.avif",
                imageAlt: "About Us",
            },
            {
                title: dictionary.company.items.careers,
                href: "https://careers.tractian.com/",
                imageSrc: "/company-menu/careers.avif",
                imageAlt: "Careers",
            },
            {
                title: dictionary.company.items.newsroom,
                href: buildHref("/press"),
                imageSrc: "/company-menu/newsroom.avif",
                imageAlt: "Newsroom",
            },
        ],
    };

    const others = {
        title: dictionary.company.others,
        items: [
            {
                title: dictionary.company.items.contact_us,
                href: buildHref("/contact"),
                Icon: ContactUsIcon,
            },
            {
                title: dictionary.company.items.referrals,
                href: buildHref("/referrals"),
                Icon: ReferralsIcon,
            },
            {
                title: dictionary.company.items.trust_center,
                href: "https://trust.tractian.com/",
                Icon: TrustCenterIcon,
            },
        ],
    };

    return (
        <MobileDropdownContainer>
            {/* About Tractian Section (Images) */}
            <MobileMenuSection title={aboutTractian.title}>
                {aboutTractian.items.map((item) => (
                    <Link
                        key={item.title}
                        className="group ml-4 flex flex-row items-center gap-4 lg:ml-0 lg:w-[186px] lg:flex-col lg:items-start lg:gap-3"
                        href={item.href}
                        onClick={onClose}
                    >
                        <figure className="h-[90px] w-[160px] rounded-sm lg:h-[110px] lg:w-[186px]">
                            <Image
                                alt={item.imageAlt}
                                src={item.imageSrc}
                                width={160}
                                height={90}
                                className="h-[90px] w-[160px] rounded-sm object-cover transition-all duration-200 group-hover:brightness-95 lg:h-[110px] lg:w-[186px]"
                            />
                        </figure>
                        <article className="flex w-full flex-1 flex-col">
                            <p className="font-medium text-slate-500 text-body-md lg:text-slate-700">
                                {item.title}
                            </p>
                        </article>
                    </Link>
                ))}
            </MobileMenuSection>

            {/* Others Section (Icons) */}
            <MobileMenuSection title={others.title}>
                {others.items.map((item) => (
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