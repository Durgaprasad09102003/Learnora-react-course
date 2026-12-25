// The multiplication produces a number React can render. A plain object cannot be displayed as text directly.
import { useState } from "react";

export default function Demo() {
  const [color, set] = useState("#138565");
  return (
    <label style={{ color }}>
      Accent{" "}
      <input type="color" value={color} onChange={(e) => set(e.target.value)} />
    </label>
  );
}
