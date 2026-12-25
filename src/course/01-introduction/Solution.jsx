import { useState } from "react";

export default function Demo() {
  const [name, set] = useState("");
  return (
    <label>
      Name <input value={name} onChange={(e) => set(e.target.value)} /> Welcome{" "}
      {name || "guest"}
    </label>
  );
}
