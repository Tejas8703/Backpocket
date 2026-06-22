import { useRef, useEffect } from "react";
import { CrossIcon } from "../icons/CrossIcon";
import { Input } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import toast from "react-hot-toast";


export function ContentModal({ open, onClose }: { open: boolean, onClose: () => void }) {
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const titleRef = useRef<HTMLInputElement>(null);
    const descRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);


    function handleLinkChange(e: React.ChangeEvent<HTMLInputElement>) {
        const link = e.target.value;
    
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }
    
        debounceRef.current = setTimeout(() => {
            previewLink(link);
        }, 500);
    }


    async function previewLink(link: string) {
        if (!link.trim()) return;
    
        try {
            const res = await axios.post(`${BACKEND_URL}/api/v1/content/preview`, {
                link,
            }, {
                headers: {
                    "Authorization": localStorage.getItem("token")
                }
            });
    
            if (titleRef.current) {
                titleRef.current.value = res.data.title;
            }
            if (descRef.current && res.data.description && !descRef.current.value) {
                descRef.current.value = res.data.description;
            }
        } catch (e) {
            console.error(e);
            // silent fail for now — user can still type title manually
        }
    }

    async function addcontent() {
        const title = titleRef.current?.value;
        const description = descRef.current?.value;
        const link = linkRef.current?.value;
    
        if (!link?.trim()) {
            toast.error("Please enter a URL");
            return;
        }
    
        try {
            await axios.post(`${BACKEND_URL}/api/v1/content`, {
                link,
                title: title?.trim() || undefined,
                description: description?.trim() || undefined,
            }, {
                headers: {
                    "Authorization": localStorage.getItem("token")
                }
            });
            toast.success("Content added successfully!");
            onClose();
        } catch (e) {
            console.error(e);
            toast.error("Error adding content");
        }
    }
    return (
        <div>
            {open && <div className="h-screen w-screen fixed top-0 left-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center font-outfit">
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl w-full max-w-md shadow-2xl animate-fade-in-up relative">
                    <div onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 transition cursor-pointer p-2">
                        <CrossIcon />
                    </div>

                    <h2 className="text-2xl font-bold text-zinc-100 mb-6 tracking-tight">Add New Content</h2>

                    <div className="flex flex-col gap-4 mb-6 relative z-10">
                        <div>
                            <p className="text-zinc-400 text-sm ml-1 mb-1.5 font-medium">Title</p>
                            <Input ref={titleRef} placeholder="Enter title" />
                        </div>
                        <div>
                            <p className="text-zinc-400 text-sm ml-1 mb-1.5 font-medium">Description</p>
                            <Input ref={descRef} placeholder="Optional description" />
                        </div>
                        <div>
                            <p className="text-zinc-400 text-sm ml-1 mb-1.5 font-medium">URL Link</p>
                            <Input ref={linkRef} placeholder="https://..." onChange={handleLinkChange}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-8">
                        <button onClick={onClose} className="px-5 py-2.5 rounded-lg font-medium text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition">Cancel</button>
                        <button onClick={addcontent} className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-zinc-50 rounded-lg font-semibold transition duration-200">Save Content</button>
                    </div>
                </div>
            </div>}
        </div>
    )
}
