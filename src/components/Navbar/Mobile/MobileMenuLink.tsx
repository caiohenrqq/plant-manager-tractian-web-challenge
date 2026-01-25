import Link from "next/link";
import type { ElementType, ComponentProps } from "react";
import { MENU_STYLES } from "../Menu/menu-styles";
import { HoverArrowIcon } from "@/components/icons/HoverArrowIcon/hover-arrow-icon";

interface MobileMenuLinkProps extends ComponentProps<typeof Link> {
    title: string;
    description?: string;
    Icon?: ElementType;
    iconClassName?: string;
    onClick?: () => void;
}

export const MobileMenuLink = ({
    title,
    description,
    Icon,
    iconClassName = "text-icon-subtle",
    className,
    children, // Allow custom children (like images for Company menu)
    ...props
}: MobileMenuLinkProps) => {
    return (
        <Link
            className="group flex w-full items-center gap-2"
            {...props}
        >
            <figure className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-neutral-200 bg-white lg:bg-transparent">
                {Icon && <Icon className={`h-5 w-5 ${iconClassName}`} />}
                {children}
            </figure>
            <article className="flex w-full flex-1 flex-col">
                <div className="flex items-center gap-2">
                    <p className={MENU_STYLES.LINK_TITLE}>{title}</p>
                    <HoverArrowIcon className="h-3.5 w-3.5 text-blue-600 opacity-0 transition-all duration-150 group-hover:opacity-100" />
                </div>
                {description && (
                    <p className={MENU_STYLES.DESCRIPTION}>{description}</p>
                )}
            </article>
        </Link>
    );
};
