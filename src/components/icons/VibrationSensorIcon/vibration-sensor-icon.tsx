import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const VibrationSensorIcon = ({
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
        <g clipPath="url(#clip0_vib)">
            <path
                d="M19.5413 9.2H17.958L15.5663 14.775H14.7747V5.225H13.9747L10.7997 18.75H9.99967V1.25H9.19967L6.02467 14.775H5.22467V5.225H4.43301L2.04967 9.2H0.458008"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="clip0_vib">
                <rect fill="white" height="20" width="20" />
            </clipPath>
        </defs>
    </svg>
);
