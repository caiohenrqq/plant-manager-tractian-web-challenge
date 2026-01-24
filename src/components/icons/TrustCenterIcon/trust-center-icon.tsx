import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const TrustCenterIcon = ({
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
            d="M10.0003 18.75C7.75674 18.3029 5.73749 17.0919 4.28643 15.3233C2.83536 13.5546 2.0422 11.3377 2.04199 9.05V2.84167L10.0003 1.25L17.9587 2.84167V9.05C17.9585 11.3377 17.1653 13.5546 15.7142 15.3233C14.2632 17.0919 12.2439 18.3029 10.0003 18.75Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M6.02539 9.10788L9.00872 12.0912L13.9754 7.11621"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
    </svg>
);
