// Resize the preview. The browser fits as many tracks as possible and wraps the rest onto new rows.
import { useState } from "react";

export default function Demo() {
  const [w, set] = useState(100);
  return (
    <>
      <input
        aria-label="Minimum width"
        type="range"
        min="60"
        max="220"
        onChange={(e) => set(+e.target.value)}
        value={w}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(auto-fit,minmax(${w}px,1fr))`,
        }}
      >
        {["Red", "Green", "Blue"].map((x) => (
          <b key={x}>{x}</b>
        ))}
      </div>
    </>
  );
}
