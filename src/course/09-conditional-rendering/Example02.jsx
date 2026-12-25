import { useState } from "react";

export default function Demo() {
  const [show, set] = useState(false);
  return (
    <>
      <button onClick={() => set(!show)}>Toggle</button>
      {show && <p>Extra context</p>}
    </>
  );
}
