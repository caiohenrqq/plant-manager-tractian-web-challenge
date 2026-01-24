import type { ComponentProps } from "react";

export const HoverArrowIcon = (props: ComponentProps<"svg">) => {
    return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: <Purely decorative>
        <svg
            viewBox="0 0 23 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M22.1 8.3L13.9 16.5L12.8 15.4L19.2 9H0V7.5H19.2L12.8 1.1L13.9 0L22.1 8.3Z"
                fill="currentColor"
            />
        </svg>
    );
};
