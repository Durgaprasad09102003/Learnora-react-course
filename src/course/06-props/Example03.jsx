// Destructure fields in the parameter list and use children for flexible nested markup.
import { useState } from "react";
function Plan({ choose }) {
  return <button onClick={() => choose("Plus")}>Upgrade</button>;
}
export default function Demo() {
  const [plan, set] = useState("Free");
  return (
    <>
      <Plan choose={set} /> {plan}
    </>
  );
}
