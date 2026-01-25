import type { ReactNode } from "react";

export const MobileDropdownContainer = ({ children }: { children: ReactNode }) => {
    return (
        <div className="animate__animated animate__fadeIn relative flex flex-col bg-slate-100 px-4 py-4 gap-y-6">
            {children}
        </div>
    );
};
