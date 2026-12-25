import "./styles.css";
import { useState } from "react";

function Controls() {
  const [n, set] = useState(0);
  return (
    <>
      <button onClick={() => set((x) => x - 1)}>−</button>
      <strong>{n}</strong>
      <button onClick={() => set((x) => x + 1)}>+</button>
      <button onClick={() => set(0)}>Reset</button>
    </>
  );
}
export default function App() {
  return (
    <section className="mini-counter">
      <Controls />
    </section>
  );
}
