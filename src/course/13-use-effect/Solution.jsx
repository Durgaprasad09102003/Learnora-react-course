import { useState, useEffect } from "react";

export default function Demo() {
  const [q, set] = useState("");
  const [result, show] = useState("");
  useEffect(() => {
    const id = setTimeout(() => show(q), 400);
    return () => clearTimeout(id);
  }, [q]);
  return (
    <>
      <input aria-label="Query" onChange={(e) => set(e.target.value)} />
      {result}
    </>
  );
}
