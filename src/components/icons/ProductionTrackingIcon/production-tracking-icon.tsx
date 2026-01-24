import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export const ProductionTrackingIcon = ({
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
        <path
            d="M6.90801 1.4248H15.4163L11.5497 7.61647H14.6413L6.13301 16.9081L7.67467 10.7165H4.58301L6.90801 1.4248Z"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="0.75"
        />
    </svg>
);
