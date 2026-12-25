import { useState } from "react";

export default function Demo() {
  const [q, set] = useState("");
  return (
    <>
      <input aria-label="Search" onChange={(e) => set(e.target.value)} />
      {["Sam", "Ana"]
        .filter((n) => n.includes(q))
        .map((n) => (
          <p key={n}>{n}</p>
        ))}
    </>
  );
}
