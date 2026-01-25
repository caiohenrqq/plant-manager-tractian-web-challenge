import type { ReactNode } from "react";

interface MobileMenuSectionProps {
    title?: string;
    children: ReactNode;
}

export const MobileMenuSection = ({ title, children }: MobileMenuSectionProps) => {
    return (
        <div className="flex flex-col gap-4">
            {title && (
                <p className="uppercase text-slate-500 text-body-sm">
                    {title}
                </p>
            )}
            <div className="flex w-full flex-col gap-3">
                {children}
            </div>
        </div>
    );
};
