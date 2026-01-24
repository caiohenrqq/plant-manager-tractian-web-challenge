import type { ComponentProps } from "react";

export const FlagMexicoIcon = (props: ComponentProps<"svg">) => {
    return (
        <svg
            viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            {...props}
        >
            <path
                d="M0,385.379c0,21.177,17.167,38.345,38.345,38.345h435.31c21.177,0,38.345-17.167,38.345-38.345 v-32.276H0V385.379z"
                fill="#C8414B"
            />
            <path
                d="M473.655,88.276H38.345C17.167,88.276,0,105.443,0,126.621v32.276h512v-32.276 C512,105.443,494.833,88.276,473.655,88.276z"
                fill="#128807"
            />
            <rect x="0" y="158.9" fill="#F5F5F5" width="512" height="194.21" />
            <circle cx="256" cy="256" r="50" fill="#A05523" />
        </svg>
    );
};
