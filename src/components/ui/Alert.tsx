type Props = {
  message: string;
  variant?: "error" | "info";
  actionLabel?: string;
  onAction?: () => void;
};

export function Alert({
  message,
  variant = "info",
  actionLabel,
  onAction,
}: Props) {
  const classes =
    variant === "error"
      ? "bg-red-100 text-red-800 ring-1 ring-inset ring-red-300"
      : "bg-sky-100 text-sky-800 ring-1 ring-inset ring-sky-300";

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex items-center justify-between gap-3 rounded-md px-3 py-2 ${classes}`}
    >
      <span className="text-sm">{message}</span>
      {actionLabel && onAction ? (
        <button
          onClick={onAction}
          className="rounded-md border border-current bg-transparent px-2.5 py-1 text-xs font-medium hover:bg-white/30"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
