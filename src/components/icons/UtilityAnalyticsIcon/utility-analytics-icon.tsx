import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const UtilityAnalyticsIcon = ({
    className,
    ...props
}: ComponentProps<"svg">) => (
    // biome-ignore lint/a11y/noSvgWithoutTitle: <Purely decorative>
    <svg
        fill="none"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
        className={twMerge("", className)}
        {...props}
    >
        <path
            d="M10.1462 3H18L14.4308 8.59849H17.2846L9.43077 17L10.8538 11.4015H8L10.1462 3Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M2 6.00349L3.99767 8L8 4"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
    </svg>
);
