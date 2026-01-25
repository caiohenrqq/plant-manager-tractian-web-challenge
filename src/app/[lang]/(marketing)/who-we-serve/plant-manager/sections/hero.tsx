import Image from "next/image";
import type { ComponentProps } from "react";

export interface HeroProps extends ComponentProps<"section"> {
    onGetDemoClick?: () => void;
    dictionary: any;
}

export const Hero = ({
    onGetDemoClick,
    className,
    dictionary,
    ...props
}: HeroProps) => {
    return (
        <section
            data-slot="plant-manager-hero"
            className={[
                "relative w-full",
                "md:bg-cover md:bg-right md:bg-no-repeat 2xl:bg-right-top",
                "3xl:min-h-[675px] 4xl:min-h-[695px]",
                "md:bg-[url('https://tractian-webpage.s3.us-east-1.amazonaws.com/website/pages/who-we-serve/plant-manager/en/plant-manager-header-image.png')]",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...props}
        >
            <div className="relative z-10 flex w-full max-w-full justify-end bg-blue-950 px-4 pb-12 pt-14 md:max-w-[50%] md:items-center md:bg-blue-950/80 lg:px-12 lg:py-16 xl:py-20 xl:pl-16 xl:pr-24 3xl:min-h-[675px] 4xl:min-h-[695px]">
                <div className="flex w-full flex-col items-center gap-8 md:w-fit md:items-start">
                    <article className="relative z-20 flex w-full flex-col items-center gap-4 md:items-start">
                        {/* FIXED: Mobile-first logic
                            1. text-body-sm (Default/Mobile)
                            2. md:text-body-md (Desktop override)
                        */}
                        <p className="text-center text-body-sm md:text-body-md font-light! text-white">
                            {dictionary.label}
                        </p>

                        <h1
                            className="text-center text-title-lg font-bold! text-white md:text-left"
                            // biome-ignore lint/security/noDangerouslySetInnerHtml: <pixel-perfect reason>
                            dangerouslySetInnerHTML={{
                                __html: dictionary.title,
                            }}
                        />

                        {/* FIXED: Mobile-first logic
                            1. text-body-sm (Default/Mobile)
                            2. md:text-body-md (Desktop override)
                            3. md:text-left (Desktop alignment)
                        */}
                        <p
                            className="text-center text-body-sm md:text-body-md font-light! text-white md:text-left"
                            // biome-ignore lint/security/noDangerouslySetInnerHtml: <pixel-perfect reason>
                            dangerouslySetInnerHTML={{
                                __html: dictionary.description,
                            }}
                        />
                    </article>

                    <button
                        data-slot="hero-cta"
                        type="button"
                        onClick={onGetDemoClick}
                        className="relative z-30 mx-auto flex h-10 w-full max-w-fit items-center justify-center gap-2 rounded-xs bg-blue-600 px-4 text-center text-white text-body-md transition duration-150 ease-in-out hover:bg-blue-900 active:bg-blue-950 disabled:cursor-not-allowed disabled:bg-slate-300 md:mx-0"
                    >
                        <span className="text-label-lg text-white font-medium!">
                            {dictionary.cta}
                        </span>
                        <svg
                            fill="none"
                            height="16"
                            viewBox="0 0 16 16"
                            width="16"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path
                                d="M15.3671 8.03333L9.90046 13.5L9.16712 12.7667L13.4338 8.5H0.633789V7.5H13.4338L9.16712 3.23333L9.90046 2.5L15.3671 8.03333Z"
                                fill="white"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="absolute inset-0 mx-auto hidden w-full items-center justify-end lg:flex 2xl:right-8 2xl:mr-0">
                <div className="flex w-full max-w-[240px] flex-col gap-4 rounded-l-sm bg-white px-4 py-4 lg:py-6 2xl:max-w-[280px] 2xl:rounded-sm 2xl:px-5 3xl:max-w-[320px] 3xl:px-6 3xl:py-7 4xl:max-w-[335px]">
                    <p className="text-body-md text-slate-500 2xl:text-body-md 4xl:text-body-lg">
                        {dictionary.testimonial.text}
                    </p>

                    <article className="flex w-full flex-col">
                        <p className="text-[14px] font-bold! text-slate-700 2xl:text-body-sm 4xl:text-body-md">
                            {dictionary.testimonial.author}
                        </p>
                        <p className="text-[14px] text-slate-700 2xl:text-body-sm 4xl:text-body-md">
                            {dictionary.testimonial.role}
                        </p>
                        <p className="text-[14px] font-bold! text-slate-700 2xl:text-body-sm 4xl:text-body-md">
                            {dictionary.testimonial.company}
                        </p>
                    </article>
                </div>
            </div>

            <figure className="flex h-[340px] w-full sm:h-[290px] md:hidden md:h-[310px]">
                <Image
                    alt="Header"
                    loading="lazy"
                    width={2560}
                    height={1980}
                    className="hidden h-full w-full object-cover object-right sm:flex"
                    style={{ color: "transparent" }}
                    src="/plant-manager-header-image.png"
                />

                <Image
                    alt="Header Mobile"
                    loading="lazy"
                    width={2560}
                    height={1980}
                    className="flex h-full w-full object-cover object-center sm:hidden"
                    style={{ color: "transparent" }}
                    src="/plant-manager-header-image-mobile.png"
                />
            </figure>
        </section>
    );
};
