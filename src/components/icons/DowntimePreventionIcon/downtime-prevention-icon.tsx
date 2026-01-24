import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const DowntimePreventionIcon = ({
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
        <g clipPath="url(#clip0_dt)">
            <path
                d="M10 3.63379V10.0005L13.975 13.9755"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M18.7667 9.99977C18.765 12.0908 18.0152 14.1123 16.6529 15.6987C15.2906 17.2851 13.4056 18.3318 11.3388 18.6494C9.27198 18.9671 7.15972 18.5348 5.38389 17.4307C3.60806 16.3266 2.28586 14.6235 1.65633 12.6295C1.0268 10.6354 1.13149 8.4819 1.95146 6.5583C2.77144 4.6347 4.25259 3.06795 6.12714 2.1413C8.00168 1.21466 10.1459 0.98927 12.1722 1.50589C14.1984 2.02251 15.973 3.24704 17.175 4.9581"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M17.375 1V5H13.375"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="clip0_dt">
                <rect fill="white" height="20" width="20" />
            </clipPath>
        </defs>
    </svg>
);
