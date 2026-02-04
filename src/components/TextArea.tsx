import type { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
}

export const TextArea = ({
    label,
    className = "",
    ...props
}: TextAreaProps) => {
    return (
        <div className="mb-4">
            {label && (
                <label className="block mb-2 text-base text-black font-normal">
                    {label}
                </label>
            )}

            <textarea
                className={`
          w-full p-2 border border-gray-400 rounded-lg text-sm 
          placeholder-gray-400 text-black
          focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
          resize-none transition-all
          ${className}
        `}
                {...props}
            />
        </div>
    );
};
