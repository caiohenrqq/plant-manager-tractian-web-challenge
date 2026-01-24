import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const CaseStudiesIcon = ({
    className,
    ...props
}: ComponentProps<"svg">) => (
    // biome-ignore lint/a11y/noSvgWithoutTitle: <Purely decorative>
    <svg
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        className={twMerge("", className)}
        {...props}
    >
        <g clipPath="url(#clip0_10598_3935)">
            <path
                d="M6.01699 1.25H2.04199V18.75H6.01699V1.25Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M0.458008 1.25H7.61634"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M13.975 14.7754H10V18.7504H13.975V14.7754Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M17.9587 10V18.75H6.02539V11.5917L12.3837 10V11.5917L17.9587 10Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M0.458008 18.75H19.5413"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="clip0_10598_3935">
                <rect fill="white" height="20" width="20" />
            </clipPath>
        </defs>
    </svg>
);
