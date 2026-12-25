import { useState } from "react";

export default function Demo() {
  const [group, set] = useState("A");
  return (
    <button onClick={() => set(group === "A" ? "B" : "A")}>
      {group} • {["A", "B", "B"].filter((x) => x === group).length}
    </button>
  );
}
