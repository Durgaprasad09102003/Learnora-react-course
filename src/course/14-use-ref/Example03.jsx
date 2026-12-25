// After commit the click handler can call field.current?.focus(). React clears the reference when the node leaves.
import { useState, useRef } from "react";

export default function Demo() {
  const previous = useRef("");
  const [text, set] = useState("");
  return (
    <>
      <input
        aria-label="Text"
        value={text}
        onChange={(e) => {
          previous.current = text;
          set(e.target.value);
        }}
      />
      <button onClick={() => set(previous.current)}>Undo edit</button>
    </>
  );
}
