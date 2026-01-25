import Link from "next/link";
import Image from "next/image";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { FacebookIcon } from "../icons/facebook-icon/facebook-icon";
import { InstagramIcon } from "../icons/instagram-icon/instagram-icon";
import { LinkedinIcon } from "../icons/linkedin-icon/linkedin-icon";
import { PhoneIcon } from "../icons/phone-icon/phone-icon";
import { PrivacyChoicesIcon } from "../icons/privacy-choices-icon/privacy-choices-icon";
import { TiktokIcon } from "../icons/TiktokIcon/tiktok-icon";
import { XIcon } from "../icons/x-icon/x-icon";
import { YoutubeIcon } from "../icons/youtube-icon/youtube-icon";
import { TractianLogo } from "../TractianLogo/tractian-logo";
import { FOOTER_BADGES, getFooterSections } from "./footer.constants";

export const Footer = async ({ lang }: { lang: Locale }) => {
    const dictionary = await getDictionary(lang);
    type SocialLinks = {
        linkedin: string;
        facebook: string;
        instagram: string;
        youtube: string;
        x: string;
        tiktok?: string;
    };

    const footerDictionary = dictionary.footer as typeof dictionary.footer & {
        social?: SocialLinks;
        phoneHref?: string;
        addressHref?: string;
    };

    const socialLinks = footerDictionary.social ?? {
        linkedin: "https://www.linkedin.com/company/get-tractian/",
        facebook: "https://www.facebook.com/get.tractian/",
        instagram: "https://www.instagram.com/get.tractian/",
        youtube: "https://www.youtube.com/channel/UCmrRZOCxvMbDnR5haGfFe8w",
        x: "https://x.com/tractian",
    };

    const showTiktok =
        (lang === "es" || lang === "pt") && Boolean(socialLinks.tiktok);

    const footerSections = getFooterSections(footerDictionary);

    const leftGridSections = footerSections.slice(0, 4);
    const integrationsAndResources = footerSections.slice(4, 6);
    const supportSection = footerSections[6];
    const downloadSection = footerSections[7];

    if (!supportSection || !downloadSection) return null;

    return (
        <footer className="bg-slate-100 px-4 py-12 xl:px-0">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:gap-12">
                <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <figure className="hidden w-full sm:flex">
                        <TractianLogo className="h-8 w-28 lg:h-12 lg:w-36 text-brand-600" />
                    </figure>

                    <div className="flex w-full flex-wrap gap-1 sm:flex-nowrap sm:gap-2 lg:gap-6">
                        {FOOTER_BADGES.map((badge) => (
                            <figure
                                key={badge.alt}
                                style={{ maxWidth: `${badge.maxWidth}px` }}
                                className="flex items-center"
                            >
                                <Image
                                    alt={badge.alt}
                                    width={badge.width}
                                    height={badge.height}
                                    className="scale-[0.8] object-contain sm:scale-100"
                                    style={{ color: "transparent" }}
                                    src={badge.src}
                                />
                            </figure>
                        ))}
                    </div>
                </div>

                <div className="flex w-full flex-col gap-4 sm:flex-row sm:justify-between sm:gap-8 lg:gap-16">
                    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:gap-x-16 lg:gap-y-8">
                        {leftGridSections.map((section) => (
                            <div
                                key={section.title}
                                className="flex w-full flex-col gap-2 border-b border-slate-300 pb-4 sm:border-transparent lg:pb-0"
                            >
                                <p className="font-bold text-slate-500 text-body-sm font-bold!">
                                    {section.title}
                                </p>

                                {section.links.map((link) => {
                                    const isExternal = Boolean(link.isExternal);
                                    const href = isExternal
                                        ? link.href
                                        : /^\/(en|es|pt)(\/|$)/.test(link.href)
                                          ? link.href
                                          : `/${lang}${link.href}`;

                                    if (isExternal) {
                                        return (
                                            <a
                                                key={link.text}
                                                className="text-slate-500 text-body-sm hover:underline "
                                                href={href}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                {link.text}
                                            </a>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={link.text}
                                            className="text-slate-500 text-body-sm hover:underline "
                                            href={href}
                                        >
                                            {link.text}
                                        </Link>
                                    );
                                })}
                            </div>
                        ))}
                    </div>

                    <div className="flex w-full flex-col gap-4 md:flex-row lg:gap-16">
                        <div className="flex w-full flex-col gap-4 sm:gap-8 lg:gap-12">
                            {integrationsAndResources.map((section) => (
                                <div
                                    key={section.title}
                                    className="flex w-full flex-col gap-2 border-b border-slate-300 pb-4 sm:border-transparent lg:pb-0"
                                >
                                    <p className="text-slate-500 text-body-sm font-bold!">
                                        {section.title}
                                    </p>

                                    {section.links.map((link) => {
                                        const isExternal = Boolean(
                                            link.isExternal,
                                        );
                                        const href = isExternal
                                            ? link.href
                                            : /^\/(en|es|pt)(\/|$)/.test(
                                                    link.href,
                                                )
                                              ? link.href
                                              : `/${lang}${link.href}`;

                                        if (isExternal) {
                                            return (
                                                <a
                                                    key={link.text}
                                                    className="text-slate-500 text-body-sm hover:underline "
                                                    href={href}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    {link.text}
                                                </a>
                                            );
                                        }

                                        return (
                                            <Link
                                                key={link.text}
                                                className="text-slate-500 text-body-sm hover:underline "
                                                href={href}
                                            >
                                                {link.text}
                                            </Link>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>

                        <div className="flex w-full flex-col gap-4 sm:gap-8 lg:gap-12">
                            <div className="flex w-full flex-col gap-2 border-b border-slate-300 pb-4 sm:border-transparent lg:pb-0">
                                <p className="text-slate-500 text-body-sm font-bold!">
                                    {supportSection.title}
                                </p>

                                {supportSection.links.map((link) => {
                                    const isExternal = Boolean(link.isExternal);
                                    const href = isExternal
                                        ? link.href
                                        : /^\/(en|es|pt)(\/|$)/.test(link.href)
                                          ? link.href
                                          : `/${lang}${link.href}`;

                                    if (isExternal) {
                                        return (
                                            <a
                                                key={link.text}
                                                className="text-slate-500 text-body-sm hover:underline "
                                                href={href}
                                                target="_blank"
                                            >
                                                {link.text}
                                            </a>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={link.text}
                                            className="text-slate-500 text-body-sm hover:underline "
                                            href={href}
                                        >
                                            {link.text}
                                        </Link>
                                    );
                                })}
                            </div>

                            <div className="flex w-full flex-col gap-2 ">
                                <p className="text-slate-500 text-body-sm font-bold!">
                                    {downloadSection.title}
                                </p>

                                {downloadSection.links.map((link) => (
                                    <a
                                        key={link.text}
                                        className="text-slate-500 text-body-sm hover:underline "
                                        href={link.href}
                                        target="_blank"
                                    >
                                        {link.text}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-2 flex w-full flex-col-reverse items-center gap-2 sm:mt-0 md:flex-row md:items-start md:justify-between md:gap-4">
                    <div className="flex w-full flex-col items-center gap-2 md:items-start">
                        <button
                            className="group flex items-center gap-x-2"
                            id="ot-sdk-btn"
                            type="button"
                        >
                            <PrivacyChoicesIcon className="flex w-6" />
                            <p className="text-xs group-hover:underline sm:text-body-sm text-slate-400">
                                {footerDictionary.yourPrivacyChoices}
                            </p>
                        </button>

                        <p className="text-xs text-slate-400 sm:text-body-sm">
                            {footerDictionary.copy}
                        </p>
                    </div>

                    <div className="flex w-full flex-col items-center gap-2 md:items-end">
                        <div className="flex items-center gap-x-4 lg:gap-x-6">
                            <a
                                className="transition-all ease-in-out lg:hover:brightness-110 "
                                href={socialLinks.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                title="Linkedin"
                            >
                                <span className="sr-only">Linkedin</span>
                                <LinkedinIcon className="h-4 w-4 text-slate-400 transition hover:text-slate-500" />
                            </a>

                            <a
                                className="transition-all ease-in-out lg:hover:brightness-110 "
                                href={socialLinks.facebook}
                                target="_blank"
                                rel="noreferrer"
                                title="Facebook"
                            >
                                <span className="sr-only">Facebook</span>
                                <FacebookIcon className="h-4 w-4 text-slate-400 transition hover:text-slate-500" />
                            </a>

                            <a
                                className="transition-all ease-in-out lg:hover:brightness-110 "
                                href={socialLinks.instagram}
                                target="_blank"
                                rel="noreferrer"
                                title="Instagram"
                            >
                                <span className="sr-only">Instagram</span>
                                <InstagramIcon className="h-4 w-4 text-slate-400 transition hover:text-slate-500" />
                            </a>

                            <a
                                className="transition-all ease-in-out lg:hover:brightness-110 "
                                href={socialLinks.youtube}
                                target="_blank"
                                rel="noreferrer"
                                title="Youtube"
                            >
                                <span className="sr-only">YouTube</span>
                                <YoutubeIcon className="h-4 w-4 text-slate-400 transition hover:text-slate-500" />
                            </a>

                            {showTiktok ? (
                                <a
                                    className="transition-all ease-in-out lg:hover:brightness-110 "
                                    href={socialLinks.tiktok}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="TikTok"
                                >
                                    <span className="sr-only">TikTok</span>
                                    <TiktokIcon className="h-4 w-4 text-slate-400 transition hover:text-slate-500" />
                                </a>
                            ) : null}

                            <a
                                className="transition-all ease-in-out lg:hover:brightness-110 "
                                href={socialLinks.x}
                                target="_blank"
                                rel="noreferrer"
                                title="Twitter"
                            >
                                <span className="sr-only">X</span>
                                <XIcon className="h-4 w-4 text-slate-400 transition hover:text-slate-500" />
                            </a>

                            <a
                                className="group relative flex items-center gap-x-2 text-slate-400 transition "
                                href={
                                    footerDictionary.phoneHref ??
                                    "tel:+18334388722"
                                }
                            >
                                <PhoneIcon
                                    className="h-4 w-4"
                                    strokeWidth={1.5}
                                />
                                <span className="text-xs group-hover:underline sm:text-body-sm">
                                    {footerDictionary.phone}
                                </span>
                            </a>
                        </div>

                        <div className="flex flex-col lg:items-end">
                            <a
                                className=" "
                                href={
                                    footerDictionary.addressHref ??
                                    "https://maps.app.goo.gl/DTDjgu4zXJrxbfWT9"
                                }
                                target="_blank"
                                rel="noreferrer"
                            >
                                <p className="text-center text-xs text-slate-400 hover:underline sm:text-body-sm md:text-right">
                                    {footerDictionary.address}
                                </p>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
