import { useState, useMemo, useDeferredValue } from "react";
const items = Array.from({ length: 5000 }, (_, i) => "Item " + i);
export default function Demo() {
  const [q, set] = useState("");
  const slow = useDeferredValue(q);
  const matches = useMemo(() => items.filter((x) => x.includes(slow)), [slow]);
  return (
    <>
      <input aria-label="Filter" onChange={(e) => set(e.target.value)} />
      {matches.length} matches
    </>
  );
}
