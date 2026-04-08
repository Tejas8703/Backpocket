import type { ReactElement } from "react";

interface Sideprops {
    text: string;
    icon: ReactElement
    logo?: ReactElement
}

export function SidebarItem({ text, icon, logo }: Sideprops) {
    return (
        <div className="flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 transition duration-200">
            {logo && <div className="text-xl">{logo}</div>}
            <div className="text-xl">{icon}</div>
            <div className="text-md font-medium">{text}</div>
        </div>
    );
}