import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Input = ({ label, className = "", ...props }: InputProps) => {
    return (
        <div className="mb-4">
            {label && (
                <label className="block mb-2 text-base text-black font-normal">
                    {label}
                </label>
            )}

            <input
                className={`
          w-full p-2 border border-gray-400 rounded-lg text-sm 
          placeholder-gray-400 text-black
          focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
          transition-all
          ${className}
        `}
                {...props}
            />
        </div>
    );
};
