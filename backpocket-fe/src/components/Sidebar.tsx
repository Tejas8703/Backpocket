import { BrainIcon } from "../icons/Brain";
import { TwitterIcon } from "../icons/twitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar() {
    return (
        <div className="h-screen w-72 fixed left-0 top-0 border-r border-zinc-800 bg-zinc-950 flex flex-col pt-6 font-outfit z-20">
            <div className="flex items-center text-3xl font-bold text-zinc-100 gap-3 px-8 mb-10">
                <span className="text-orange-500 scale-110"><BrainIcon /></span>
                Brainly
            </div>
            <div className="flex flex-col gap-2 px-4">
                <div className="text-xs font-semibold text-zinc-600 uppercase tracking-wider pl-4 mb-2">Sources</div>
                <SidebarItem text="Twitter" icon={<TwitterIcon />} />
                <SidebarItem text="Youtube" icon={<YoutubeIcon />} />
            </div>
        </div>
    );
}