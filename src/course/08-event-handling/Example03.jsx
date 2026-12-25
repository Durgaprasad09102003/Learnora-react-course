// Read currentTarget for the element handling the event and target for its origin. Inspect both in a bubbling click.
import { useState } from "react";

export default function Demo() {
  const [msg, set] = useState("");
  return (
    <div onClick={() => set("Outer")}>
      <button>Bubble</button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          set("Inner");
        }}
      >
        Stop
      </button>{" "}
      {msg}
    </div>
  );
}
