import { useState } from "react";

export default function Demo() {
  const [n, set] = useState(0);
  return <button onClick={() => set((x) => x + 1)}>Count {n}</button>;
}
