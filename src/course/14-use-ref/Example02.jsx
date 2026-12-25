import { useState, useRef } from "react";

export default function Demo() {
  const n = useRef(0);
  const [value, set] = useState(0);
  return (
    <>
      <button onClick={() => n.current++}>Record</button>
      <button onClick={() => set(n.current)}>Reveal {value}</button>
    </>
  );
}
