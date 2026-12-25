import { useState } from "react";

export default function Demo() {
  const [n, set] = useState(1);
  return (
    <>
      <button disabled={!n} onClick={() => set(n - 1)}>
        −
      </button>{" "}
      {n} <button onClick={() => set(n + 1)}>+</button>
    </>
  );
}
