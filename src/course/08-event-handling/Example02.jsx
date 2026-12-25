import { useState } from "react";

export default function Demo() {
  const [key, set] = useState("");
  return (
    <label>
      Press a key <input onKeyDown={(e) => set(e.key)} /> {key}
    </label>
  );
}
