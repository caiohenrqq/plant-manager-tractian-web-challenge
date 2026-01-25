"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { G2BadgeIcon } from "@/components/icons/G2BadgeIcon/g2-badge-icon";
import { QuoteMarkIcon } from "@/components/icons/QuoteMarkIcon/quote-mark-icon";

type Testimonial = {
    quote: string;
    author: string;
    role: string;
    company: string;
    imageSrc: string;
    hasG2Badge?: boolean;
};

type TestimonialsDictionary = {
    title: string;
    items: Testimonial[];
};

interface TestimonialsProps {
    dictionary: TestimonialsDictionary;
}

export const Testimonials = ({ dictionary }: TestimonialsProps) => {
    const testimonials = dictionary.items;

    return (
        <section className="w-full bg-white py-12 sm:px-4 lg:py-16 xl:px-0">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-8 md:gap-12 lg:max-w-6xl">
                <h2 className="px-4 text-left font-bold! text-title-md sm:px-0 lg:text-center text-slate-700">
                    {dictionary.title}
                </h2>

                <div className="hidden h-auto w-full items-stretch gap-8 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between lg:gap-12 text-slate-700">
                    {testimonials.map((testimonial) => (
                        <TestimonialCard
                            key={testimonial.author}
                            testimonial={testimonial}
                        />
                    ))}
                </div>

                <MobileTestimonials testimonials={testimonials} />
            </div>
        </section>
    );
};

type MobileTestimonialsProps = {
    testimonials: Testimonial[];
};

const MobileTestimonials = ({ testimonials }: MobileTestimonialsProps) => {
    const scrollerRef = useRef<HTMLDivElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const slideStep = 339 + 24;

    const infiniteItems = [...testimonials, ...testimonials, ...testimonials];

    // biome-ignore lint/correctness/useExhaustiveDependencies: <non-necessary for this case, can increase complexity and be bad for performance>
    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller) return;

        scroller.scrollLeft = testimonials.length * slideStep;
    }, [testimonials.length, slideStep]);

    const scrollToIndex = (index: number) => {
        const scroller = scrollerRef.current;
        if (!scroller) return;

        const targetScroll = (testimonials.length + index) * slideStep;
        scroller.scrollTo({ left: targetScroll, behavior: "smooth" });
        setActiveIndex(index);
    };

    const handleScroll = () => {
        const scroller = scrollerRef.current;
        if (!scroller) return;

        const scrollLeft = scroller.scrollLeft;
        const totalWidth = testimonials.length * slideStep;

        // Reset scroll position for infinite loop if we go beyond the middle set
        if (scrollLeft <= slideStep / 2) {
            scroller.scrollLeft = totalWidth + scrollLeft;
        } else if (scrollLeft >= totalWidth * 2 - slideStep / 2) {
            scroller.scrollLeft = scrollLeft - totalWidth;
        }

        const nextIndex =
            Math.round(scroller.scrollLeft / slideStep) % testimonials.length;
        if (nextIndex !== activeIndex) setActiveIndex(nextIndex);
    };

    return (
        <div className="flex w-full sm:hidden">
            <div className="relative flex w-full">
                <section className="relative mx-auto w-full max-w-full">
                    <div className="relative z-20 max-w-full select-none">
                        <div
                            ref={scrollerRef}
                            onScroll={handleScroll}
                            className={twMerge(
                                "flex w-full overflow-x-auto scroll-smooth touch-pan-x select-none",
                                "gap-6 pl-4",
                                "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                            )}
                        >
                            {infiniteItems.map((testimonial, idx) => (
                                <div
                                    key={`${testimonial.author}-${idx}`}
                                    className="mb-20 w-[339px] shrink-0"
                                >
                                    <TestimonialCard
                                        testimonial={testimonial}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal">
                            {testimonials.map((testimonial, index) => (
                                <button
                                    type="button"
                                    key={testimonial.author}
                                    onClick={() => scrollToIndex(index)}
                                    onKeyDown={(e) =>
                                        e.key === "Enter" &&
                                        scrollToIndex(index)
                                    }
                                    className={twMerge(
                                        "swiper-pagination-bullet",
                                        index === activeIndex &&
                                            "swiper-pagination-bullet-active",
                                    )}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

type TestimonialCardProps = {
    testimonial: Testimonial;
};

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
    return (
        <div className="flex h-auto w-full cursor-grab flex-col gap-4 sm:cursor-default">
            <div className="flex w-full items-center gap-4">
                <QuoteMarkIcon className="size-8 text-blue-600" />
                {testimonial.hasG2Badge && <G2BadgeIcon className="size-6" />}
            </div>

            <p className="h-full text-slate-500 text-quote">
                {testimonial.quote}
            </p>

            <div className="flex items-center gap-3 lg:justify-between">
                <figure className="flex h-12 w-12 items-center justify-center rounded-full lg:h-14 lg:w-14">
                    <Image
                        alt={testimonial.author}
                        loading="lazy"
                        width={120}
                        height={120}
                        src={testimonial.imageSrc}
                        className="h-full w-full rounded-full object-cover"
                    />
                </figure>

                <article className="flex w-full flex-1 flex-col">
                    <p className="font-bold text-body-sm">
                        {testimonial.author}
                    </p>
                    <p className="text-body-sm">{testimonial.role}</p>
                    <p className="font-bold text-body-sm">
                        {testimonial.company}
                    </p>
                </article>
            </div>
        </div>
    );
};
