import { useState } from "react";

export default function Demo() {
  const [count, set] = useState(0);
  return (
    <button disabled={count >= 3} onClick={() => set(count + 1)}>
      Add {count}/3
    </button>
  );
}
