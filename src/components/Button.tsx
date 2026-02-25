import { type ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "success" | "danger" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    children: React.ReactNode;
}

export const Button = ({
    variant = "primary",
    className = "",
    disabled,
    children,
    ...props
}: ButtonProps) => {
    const variants = {
        primary: "bg-primary hover:bg-[#8963BA] text-white",
        success: "bg-success hover:bg-green-600 text-white",
        danger: "bg-danger hover:bg-red-600 text-white",
        outline: "bg-white border border-black text-black hover:bg-gray-100",
    };

    const baseStyles =
        "px-8 py-2 font-bold uppercase text-sm rounded-lg transition-colors";

    const finalClass = `
    ${baseStyles}
    ${disabled ? "bg-gray-400 cursor-not-allowed text-white" : variants[variant]}
    ${className}
  `;

    return (
        <button disabled={disabled} className={finalClass} {...props}>
            {children}
        </button>
    );
};
