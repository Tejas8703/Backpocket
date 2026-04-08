import { forwardRef } from "react";

interface InputProps {
    placeholder: string;
    type?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ placeholder, type = "text" }, ref) => {
    return (
        <input
            ref={ref}
            placeholder={placeholder}
            type={type}
            className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition duration-200 shadow-sm"
        />
    );
});