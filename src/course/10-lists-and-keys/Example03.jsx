// React uses key internally. Pass an explicit item or id as well when the child needs to read it.
import { useState } from "react";

export default function Demo() {
  const [rows, set] = useState([]);
  return (
    <>
      <button
        onClick={() => set([...rows, { id: crypto.randomUUID(), name: "" }])}
      >
        Add row
      </button>
      {rows.map((r) => (
        <input
          key={r.id}
          aria-label="Row"
          value={r.name}
          onChange={(e) =>
            set(
              rows.map((x) =>
                x.id === r.id ? { ...x, name: e.target.value } : x,
              ),
            )
          }
        />
      ))}
    </>
  );
}
