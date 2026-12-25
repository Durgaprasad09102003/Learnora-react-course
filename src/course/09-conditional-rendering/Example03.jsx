// Next check errors and then a successful empty list. Only the populated branch needs to map records.
import { useState } from "react";

export default function Demo() {
  const [step, set] = useState(0);
  function view() {
    if (!step) return "Loading";
    if (step === 1) return "No matches";
    return "Found one";
  }
  return <button onClick={() => set((step + 1) % 3)}>{view()}</button>;
}
