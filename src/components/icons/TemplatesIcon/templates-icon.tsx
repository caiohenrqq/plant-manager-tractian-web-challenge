import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const TemplatesIcon = ({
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
            d="M17.1585 5.225V18.75H2.8418V1.25H13.1835L17.1585 5.225Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
        <path
            d="M17.1588 5.225V6.025H12.3838V1.25H13.1838L17.1588 5.225Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
    </svg>
);
