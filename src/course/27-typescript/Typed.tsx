import { useState, type ChangeEvent } from "react";
interface BadgeProps {
  name: string;
}
export function Badge({ name }: BadgeProps) {
  return <strong>{name}</strong>;
}
export function Editor() {
  const [text, set] = useState<string>("");
  function change(event: ChangeEvent<HTMLInputElement>) {
    set(event.target.value);
  }
  return (
    <label>
      Edit <input value={text} onChange={change} />
      {text.length} characters
    </label>
  );
}
export function List<T extends string | number>({
  items,
  label,
}: {
  items: T[];
  label: (item: T) => string;
}) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{label(item)}</li>
      ))}
    </ul>
  );
}
type Option = "Basic" | "Pro";
export function Choice() {
  const [value, set] = useState<Option | null>(null);
  return (
    <button onClick={() => set(value === "Basic" ? "Pro" : "Basic")}>
      {value ?? "Select"}
    </button>
  );
}
