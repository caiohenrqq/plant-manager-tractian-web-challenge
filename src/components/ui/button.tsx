import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    {
                        "bg-brand-600 text-on-brand hover:bg-brand-900":
                            variant === "primary",
                        "border border-brand-600 text-brand-600 hover:bg-brand-600/10":
                            variant === "outline",
                        "hover:bg-surface-muted text-foreground-strong":
                            variant === "ghost",
                    },
                    {
                        "h-9 px-4 text-sm": size === "sm",
                        "h-10 px-6 text-sm": size === "md",
                        "h-12 px-8 text-lg": size === "lg",
                    },
                    className,
                )}
                {...props}
            />
        );
    },
);

Button.displayName = "Button";
