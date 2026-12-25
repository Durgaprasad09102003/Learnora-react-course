import { useState } from "react";

export default function Demo() {
  const [on, set] = useState(false);
  return (
    <button onClick={() => set(!on)}>
      Demo • {on ? "Sign out" : "Sign in"}
    </button>
  );
}
