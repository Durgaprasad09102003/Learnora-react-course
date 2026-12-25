import { useState } from "react";

export default function Demo() {
  const [name, set] = useState("");
  return (
    <label>
      Name <input onChange={(e) => set(e.target.value)} />
      {name.trim().length < 2 ? "Too short" : "Ready"}
    </label>
  );
}
