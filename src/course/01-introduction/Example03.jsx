// On a click, set queues a render. The next call sees a new boolean and returns a different label.
import { useState } from "react";

export default function Demo() {
  const [sold, set] = useState(false);
  return (
    <button onClick={() => set(!sold)}>
      {sold ? "Release ticket" : "Reserve ticket"}
    </button>
  );
}
