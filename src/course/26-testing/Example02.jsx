import { useState } from "react";

export default function Demo() {
  const [n, set] = useState(0);
  return <button onClick={() => set(n + 1)}>Score {n}</button>;
}
