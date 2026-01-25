/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <Purely decorative> */
"use client";

import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { tv } from "tailwind-variants";

import { ContactUsIcon } from "@/components/icons/ContactUsIcon/contact-us-icon";
import { HelpCenterIcon } from "@/components/icons/HelpCenterIcon/help-center-icon";
import { HoverArrowIcon } from "@/components/icons/HoverArrowIcon/hover-arrow-icon";
import { ReferralsIcon } from "@/components/icons/ReferralsIcon/referrals-icon";
import { TrustCenterIcon } from "@/components/icons/TrustCenterIcon/trust-center-icon";

import { MENU_STYLES } from "../menu-styles";

type MenuIcon = ComponentType<{ className?: string }>;

type CompanyImageItem = {
    title: string;
    href: string;
    imageAlt: string;
    imageSrc: string;
};

type CompanyLinkItem = {
    title: string;
    href: string;
    Icon: MenuIcon;
    iconClassName?: string;
};

export interface CompanyMenuProps {
    currentLanguage: string;
    dictionary: any;
}

const menuVariants = tv({
    slots: {
        container:
            "relative z-30 mx-auto w-full max-w-[970px] bg-slate-50 px-8 h-[274px] py-8",
        columns: "flex h-full w-full gap-4 lg:justify-between",
        leftColumn:
            "animate__animated animate__fadeIn animate__fast flex w-full flex-col gap-6 border-l border-slate-300 pl-4",
        rightColumn:
            "animate__animated animate__fadeIn animate__fast flex w-[40%] flex-col gap-6 border-l border-slate-300 pl-4",
        heading: "text-slate-500! text-body-sm! lg:text-body-md!",
        cardsWrap: "flex w-full flex-col gap-4 lg:flex-row",
        cardLink:
            "group ml-4 flex flex-row items-center gap-4 lg:ml-0 lg:w-[186px] lg:flex-col lg:items-start lg:gap-3",
        cardFigure: "h-[90px] w-[160px] rounded-sm lg:h-[110px] lg:w-[186px]",
        cardImage:
            "h-[90px] w-[160px] rounded-sm object-cover transition-all duration-200 group-hover:brightness-95 lg:h-[110px] lg:w-[186px]",
        cardArticle: "flex w-full flex-1 flex-col",
        cardTitle: "!font-medium text-slate-500 text-body-md lg:text-slate-700",
        list: "flex w-full flex-col gap-4",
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

export const CompanyMenu = ({
    currentLanguage,
    dictionary,
}: CompanyMenuProps) => {
    const {
        container,
        columns,
        leftColumn,
        rightColumn,
        heading,
        cardsWrap,
        cardLink,
        cardFigure,
        cardImage,
        cardArticle,
        cardTitle,
        list,
        link,
        iconWrap,
        article,
        title,
        arrow,
    } = menuVariants();

    const aboutItems: CompanyImageItem[] = [
        {
            title: dictionary.items.about_us,
            href: "/about",
            imageAlt: "About Us",
            imageSrc: "/company-menu/about.avif",
        },
        {
            title: dictionary.items.careers,
            href: "https://careers.tractian.com/",
            imageAlt: "Careers",
            imageSrc: "/company-menu/careers.avif",
        },
        {
            title: dictionary.items.newsroom,
            href: "/press",
            imageAlt: "Newsroom",
            imageSrc: "/company-menu/newsroom.avif",
        },
    ];

    const otherItems: CompanyLinkItem[] =
        currentLanguage === "pt"
            ? [
                  {
                      title: dictionary.items.support,
                      href: "https://faq.tractian.com/pt/",
                      Icon: HelpCenterIcon,
                      iconClassName: "text-icon-subtle",
                  },
                  {
                      title: dictionary.items.contact_us,
                      href: "/contact",
                      Icon: ContactUsIcon,
                      iconClassName: "text-icon-subtle",
                  },
                  {
                      title: dictionary.items.referrals,
                      href: "/referrals",
                      Icon: ReferralsIcon,
                      iconClassName: "text-icon-subtle",
                  },
                  {
                      title: dictionary.items.trust_center,
                      href: "https://trust.tractian.com/",
                      Icon: TrustCenterIcon,
                      iconClassName: "text-icon-subtle",
                  },
              ].filter((item) => Boolean(item.title))
            : [
                  {
                      title: dictionary.items.contact_us,
                      href: "/contact",
                      Icon: ContactUsIcon,
                      iconClassName: "text-icon-subtle",
                  },
                  {
                      title: dictionary.items.referrals,
                      href: "/referrals",
                      Icon: ReferralsIcon,
                      iconClassName: "text-icon-subtle",
                  },
                  {
                      title: dictionary.items.trust_center,
                      href: "https://trust.tractian.com/",
                      Icon: TrustCenterIcon,
                      iconClassName: "text-icon-subtle",
                  },
              ].filter((item) => Boolean(item.title));

    return (
        <div className={container()}>
            <div className={columns()}>
                <div className={leftColumn()}>
                    <p className={heading()}>{dictionary.about_tractian}</p>

                    <div className={cardsWrap()}>
                        {aboutItems.map((item) => (
                            <Link
                                key={item.title}
                                className={cardLink()}
                                href={buildHref(currentLanguage, item.href)}
                            >
                                <figure className={cardFigure()}>
                                    <Image
                                        alt={item.imageAlt}
                                        className={cardImage()}
                                        src={item.imageSrc}
                                        width={160}
                                        height={90}
                                        style={{ objectFit: "cover" }}
                                        sizes="(max-width: 1024px) 160px, 186px"
                                    />
                                </figure>

                                <article className={cardArticle()}>
                                    <p className={cardTitle()}>{item.title}</p>
                                </article>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className={rightColumn()}>
                    <p className={heading()}>{dictionary.others}</p>

                    <div className={list()}>
                        {otherItems.map((item) => (
                            <Link
                                key={item.title}
                                className={link()}
                                href={buildHref(currentLanguage, item.href)}
                            >
                                <figure className={iconWrap()}>
                                    <item.Icon
                                        className={
                                            item.iconClassName ??
                                            "text-icon-subtle"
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
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
