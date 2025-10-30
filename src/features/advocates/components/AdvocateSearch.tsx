"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onReset: () => void;
};

export function AdvocateSearch({ value, onChange, onReset }: Props) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-700">Search</p>
          <p className="text-xs text-gray-500">
            Searching for: {value || "(none)"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            className="w-64 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="Type to filter..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          <button
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 shadow-sm hover:bg-gray-50"
            onClick={onReset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
