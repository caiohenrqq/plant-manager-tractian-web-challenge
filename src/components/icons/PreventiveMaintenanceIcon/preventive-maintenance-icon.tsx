import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const PreventiveMaintenanceIcon = ({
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
        <g clipPath="url(#clip0_pm)">
            <path
                d="M18.7667 2.80859H1.2334V6.79193H18.7667V2.80859Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M18.7667 6.79199H1.2334V18.7503H18.7667V6.79199Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M4.41699 10.7754H6.01699"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M7.6084 10.7754H9.20006"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M10.7998 10.7754H12.3915"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M13.9834 10.7754H15.5834"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M13.9834 14.7666H15.5834"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M4.41699 14.7666H6.01699"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M7.6084 14.7666H9.20006"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M10.7998 14.7666H12.3915"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M5.2168 0.416992V4.40033"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M10 0.416992V4.40033"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M14.7832 0.416992V4.40033"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="clip0_pm">
                <rect fill="white" height="20" width="20" />
            </clipPath>
        </defs>
    </svg>
);
