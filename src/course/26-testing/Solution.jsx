import { useState } from "react";

export default function Demo() {
  const [text, set] = useState("");
  return (
    <>
      <input
        aria-label="Title"
        value={text}
        onChange={(e) => set(e.target.value)}
      />
      <button disabled={!text.trim()} onClick={() => set("")}>
        Clear
      </button>
      <output>{text}</output>
    </>
  );
}
