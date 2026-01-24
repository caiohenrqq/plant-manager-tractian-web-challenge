import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const FleetIcon = ({ className, ...props }: ComponentProps<"svg">) => (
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
            d="M5.22546 16.3664C6.10451 16.3664 6.81712 15.6538 6.81712 14.7748C6.81712 13.8957 6.10451 13.1831 5.22546 13.1831C4.3464 13.1831 3.63379 13.8957 3.63379 14.7748C3.63379 15.6538 4.3464 16.3664 5.22546 16.3664Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M14.7753 16.3664C15.6543 16.3664 16.3669 15.6538 16.3669 14.7748C16.3669 13.8957 15.6543 13.1831 14.7753 13.1831C13.8962 13.1831 13.1836 13.8957 13.1836 14.7748C13.1836 15.6538 13.8962 16.3664 14.7753 16.3664Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M3.63333 14.775H1.25V3.6333H15.5667V6.81663L17.1583 9.99997L18.75 10.8916V14.775H16.3667"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M13.1831 14.7749H6.81641"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M17.1588 10.0002H12.3838V6.81689H15.5671"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
    </svg>
);
