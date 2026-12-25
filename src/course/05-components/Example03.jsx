// Render the same tag twice. React treats the two positions as separate instances even though the function is shared.
import { useState } from "react";
function Detail() {
  return <p>12 lessons viewed</p>;
}
export default function Demo() {
  const [open, set] = useState(false);
  return (
    <>
      <button onClick={() => set(!open)}>Activity</button>
      {open && <Detail />}
    </>
  );
}
