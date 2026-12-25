import { useState } from "react";

export default function Demo() {
  const [open, set] = useState(false);
  if (open) return <button onClick={() => set(false)}>Close</button>;
  return <button onClick={() => set(true)}>Open</button>;
}
