import { ButtonHTMLAttributes, forwardRef } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "sm" | "md";
};

export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ className = "", variant = "default", size = "md", ...props }, ref) => {
    const base =
      "inline-flex items-center rounded-md font-medium focus:outline-none";
    const sizes = size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm";
    const variants =
      variant === "outline"
        ? "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
        : "bg-sky-600 text-white hover:bg-sky-700";
    return (
      <button
        ref={ref}
        className={`${base} ${sizes} ${variants} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
