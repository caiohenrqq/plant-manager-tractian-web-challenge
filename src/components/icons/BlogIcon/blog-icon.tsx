import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const BlogIcon = ({ className, ...props }: ComponentProps<"svg">) => (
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
        <g clipPath="url(#clip0_10598_3972)">
            <path
                d="M18.7674 7.625V17.2167C18.7674 17.641 18.5988 18.048 18.2988 18.348C17.9987 18.6481 17.5917 18.8167 17.1674 18.8167C16.745 18.8102 16.3418 18.6396 16.0431 18.3409C15.7445 18.0422 15.5738 17.639 15.5674 17.2167V7.625H18.7674Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M17.1669 18.8167H2.78359C2.35925 18.8167 1.95228 18.6482 1.65222 18.3481C1.35216 18.048 1.18359 17.6411 1.18359 17.2167V1.2334H15.5669V17.2167C15.5734 17.6391 15.744 18.0423 16.0427 18.341C16.3414 18.6396 16.7446 18.8103 17.1669 18.8167Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M12.3755 9.22461H4.38379V12.4246H12.3755V9.22461Z"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M3.58398 15.6172H13.1757"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M1.18359 6.02539H15.5669"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M3.58398 3.63379H5.18398"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
            <path
                d="M6.77539 3.63379H8.37539"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="0.75"
            />
        </g>
        <defs>
            <clipPath id="clip0_10598_3972">
                <rect fill="white" height="20" width="20" />
            </clipPath>
        </defs>
    </svg>
);
