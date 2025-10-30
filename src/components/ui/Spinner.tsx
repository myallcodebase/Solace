type Props = {
  label?: string;
};

export function Spinner({ label }: Props) {
  return (
    <div className="flex items-center gap-2">
      <div
        aria-label={label || "Loading"}
        role="status"
        className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-700"
      />
      {label ? <span className="text-sm text-gray-700">{label}</span> : null}
    </div>
  );
}
