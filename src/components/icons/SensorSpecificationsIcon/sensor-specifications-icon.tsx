import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const SensorSpecificationsIcon = ({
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
        <g clipPath="url(#clip0_ss)">
            <path
                d="M13.9197 10.0333L13.931 10.6667L14 14.5333L11.7931 15.3333V18H8.48276V15.3333L6 14.5333C6.02868 13.2302 6.05401 12.0795 6.07777 11M13.8 5.69668L13.7241 2H10.1379L6.27586 2C6.25185 3.09096 6.23019 4.07508 6.20983 5"
                stroke="currentColor"
                strokeWidth="0.75"
            />
            <path
                d="M20.5 10.25H15.3088L13.2077 7.24476L10.0505 12.25L6.9044 6.25L4.8033 10.25H-0.5"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="clip0_ss">
                <rect fill="white" height="20" width="20" />
            </clipPath>
        </defs>
    </svg>
);
