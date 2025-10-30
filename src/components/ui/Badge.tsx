import { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "sky";
};

export function Badge({ className = "", variant = "default", ...props }: Props) {
  const variants =
    variant === "sky"
      ? "rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
      : "rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200";
  return <span className={`${variants} ${className}`} {...props} />;
}


