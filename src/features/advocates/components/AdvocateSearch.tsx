"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onReset: () => void;
};

export function AdvocateSearch({ value, onChange, onReset }: Props) {
  return (
    <div>
      <p>Search</p>
      <p>
        Searching for: <span>{value}</span>
      </p>
      <input
        style={{ border: "1px solid black" }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button onClick={onReset}>Reset Search</button>
    </div>
  );
}
