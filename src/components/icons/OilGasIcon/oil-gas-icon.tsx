import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const OilGasIcon = ({ className, ...props }: ComponentProps<"svg">) => (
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
        <g clipPath="url(#oil_gas_clip)">
            <path
                d="M12.3667 1.25H1.2334V8.40833H12.3667V1.25Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M11.5671 8.4082H2.02539V18.7499H11.5671V8.4082Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M13.1669 18.75H0.433594"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M4.41699 3.6333V6.02497"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M6.7998 3.6333V6.02497"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M9.18359 3.6333V6.02497"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M11.5752 8.40817H13.9585C14.38 8.41036 14.7836 8.57876 15.0816 8.87678C15.3796 9.1748 15.548 9.57838 15.5502 9.99984V16.3665C15.5502 16.7886 15.7179 17.1935 16.0164 17.492C16.3149 17.7905 16.7197 17.9582 17.1419 17.9582C17.5633 17.956 17.9669 17.7876 18.2649 17.4896C18.5629 17.1915 18.7313 16.788 18.7335 16.3665V5.22484L15.5502 2.0415"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M17.6083 4.1084C17.46 4.254 17.3423 4.4278 17.2621 4.61958C17.182 4.81135 17.141 5.01722 17.1416 5.22507C17.1438 5.64653 17.3122 6.0501 17.6102 6.34812C17.9082 6.64615 18.3118 6.81454 18.7333 6.81673"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="oil_gas_clip">
                <rect width="20" height="20" fill="white" />
            </clipPath>
        </defs>
    </svg>
);
