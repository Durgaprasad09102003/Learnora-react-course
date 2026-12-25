import "./styles.css";
import { useState } from "react";

function Controls() {
  const [n, set] = useState(18);
  const [value, show] = useState("");
  function generate() {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    show(
      Array.from(
        crypto.getRandomValues(new Uint8Array(n)),
        (x) => chars[x % 64],
      ).join(""),
    );
  }
  return (
    <>
      <label>
        Length {n}
        <input
          type="range"
          min="12"
          max="48"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <button onClick={generate}>Generate</button>
      <output>{value}</output>
    </>
  );
}
export default function App() {
  return (
    <section className="mini-password">
      <Controls />
    </section>
  );
}
