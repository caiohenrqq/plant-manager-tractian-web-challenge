import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const TractianAcademyIcon = ({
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
        <path
            d="M17.9163 7.625L9.99967 12.375L2.08301 7.625L9.99967 2.875L17.9163 7.625Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M15.542 9.06641V13.1664"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M15.5413 13.1664V13.9581C15.5413 15.7081 13.0413 17.1247 9.99967 17.1247C6.95801 17.1247 4.45801 15.7081 4.45801 13.9581V9.06641"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M10 7.625L13.1667 10.7917"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M13.166 13.9587V10.792"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
    </svg>
);
