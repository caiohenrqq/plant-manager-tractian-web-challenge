import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const DigitizedQualityIcon = ({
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
        <g clipPath="url(#clip0_dq)">
            <path
                d="M15.5669 6.81667C15.5669 10.9917 10.0003 15.8333 10.0003 15.8333C10.0003 15.8333 4.43359 10.9917 4.43359 6.81667C4.43359 5.3403 5.02008 3.92439 6.06403 2.88044C7.10799 1.83649 8.52389 1.25 10.0003 1.25C11.4766 1.25 12.8925 1.83649 13.9365 2.88044C14.9804 3.92439 15.5669 5.3403 15.5669 6.81667Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M13.7667 11.5918H16.3667L18.75 18.7501H1.25L3.63333 11.5918H6.24167"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="clip0_dq">
                <rect fill="white" height="20" width="20" />
            </clipPath>
        </defs>
    </svg>
);
