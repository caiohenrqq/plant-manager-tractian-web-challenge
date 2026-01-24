/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <Purely decorative> */
import { twMerge } from "tailwind-merge";

interface HamburgerIconProps {
    className?: string;
}

export const HamburgerIcon = ({ className }: HamburgerIconProps) => {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={twMerge("h-6 w-6", className)}
        >
            <path
                d="M0.599609 4.5V3H23.3996V4.5H0.599609Z"
                fill="currentColor"
            />
            <path
                d="M0.599609 13V11.5H23.3996V13H0.599609Z"
                fill="currentColor"
            />
            <path
                d="M0.599609 21.5V20H23.3996V21.5H0.599609Z"
                fill="currentColor"
            />
        </svg>
    );
};
