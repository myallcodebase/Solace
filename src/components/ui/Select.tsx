import { forwardRef, SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {};

export const Select = forwardRef<HTMLSelectElement, Props>(
  ({ className = "", children, ...props }, ref) => {
    const base = "rounded-md border border-slate-300 bg-white px-2 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-200";
    return (
      <select ref={ref} className={`${base} ${className}`} {...props}>
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";


