import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const OeeIcon = ({ className, ...props }: ComponentProps<"svg">) => (
    // biome-ignore lint/a11y/noSvgWithoutTitle: <Purely decorative>
    <svg
        fill="none"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
        className={twMerge("", className)}
        {...props}
    >
        <rect
            height="5"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="0.75"
            width="17.5"
            x="1.25"
            y="13.75"
        />
        <circle
            cx="4.89551"
            cy="16.25"
            r="1.25"
            stroke="currentColor"
            strokeWidth="0.625"
        />
        <circle
            cx="9.89551"
            cy="16.25"
            r="1.25"
            stroke="currentColor"
            strokeWidth="0.625"
        />
        <circle
            cx="14.8955"
            cy="16.25"
            r="1.25"
            stroke="currentColor"
            strokeWidth="0.625"
        />
        <path
            d="M3.75 8.75V1.25H16.25V8.75M3.75002 10L3.75 13.75H16.25L16.25 10"
            stroke="currentColor"
            strokeWidth="0.75"
        />
        <rect
            height="4.375"
            stroke="currentColor"
            strokeWidth="0.75"
            width="3.125"
            x="8.4375"
            y="1.25"
        />
        <path
            d="M18.75 9.375H14.9577L13.0078 6.55759L10.0779 11.25L7.15817 5.625L5.20828 9.375H1.25"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
    </svg>
);