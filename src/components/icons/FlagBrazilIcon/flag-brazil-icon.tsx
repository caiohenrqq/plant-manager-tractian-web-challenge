import type { ComponentProps } from "react";

export const FlagBrazilIcon = (props: ComponentProps<"svg">) => {
	return (
		<svg
			viewBox="0 0 24 16"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden="true"
			{...props}
		>
			<rect width="24" height="16" fill="#128807" />
			<path d="M22 8L12.0002 15L2 8L12.0002 1L22 8Z" fill="#F9CB38" />
			<circle cx="12" cy="8" r="4" fill="white" />
			<path fillRule="evenodd" clipRule="evenodd" d="M15.8279 9.1642C15.9398 8.79582 16 8.40494 16 8C16 5.79086 14.2091 4 12 4C10.3192 4 8.88055 5.03667 8.28854 6.5055C8.82398 6.52062 9.49066 6.56991 10.231 6.69178C11.9226 6.97024 14.0306 7.63317 15.8279 9.1642ZM15.3954 10.1156C14.6888 11.2472 13.4323 12 12 12C9.79086 12 8 10.2091 8 8C8 7.83089 8.01049 7.66424 8.03087 7.50065C8.56069 7.5062 9.26872 7.54683 10.0686 7.67851C11.7244 7.95107 13.7394 8.60765 15.3954 10.1156Z" fill="#002776" />
		</svg>
	);
};