import { forwardRef, InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {};

export const Input = forwardRef<HTMLInputElement, Props>(
  ({ className = "", ...props }, ref) => {
    const base =
      "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-1 ring-transparent placeholder:text-slate-400 focus:border-sky-500 focus:ring-sky-200";
    return <input ref={ref} className={`${base} ${className}`} {...props} />;
  }
);

Input.displayName = "Input";
