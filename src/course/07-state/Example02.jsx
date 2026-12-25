import { useState } from "react";

export default function Demo() {
  const [n, set] = useState(0);
  return (
    <button
      onClick={() => {
        set((x) => x + 1);
        set((x) => x + 1);
      }}
    >
      Add pair {n}
    </button>
  );
}
