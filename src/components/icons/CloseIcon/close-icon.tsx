/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <Purely decorative> */
import { twMerge } from "tailwind-merge";

interface CloseIconProps {
    className?: string;
}

export const CloseIcon = ({ className }: CloseIconProps) => {
    return (
        <svg
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={twMerge("h-4 w-4 text-slate-500", className)}
        >
            <path
                d="M1 1L17 17M1 1L17 17"
                stroke="currentColor"
                strokeWidth="1.6"
            />
            <path
                d="M1 17L17 1M1 17L17 1"
                stroke="currentColor"
                strokeWidth="1.6"
            />
        </svg>
    );
};
