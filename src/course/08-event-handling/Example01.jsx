import { useState } from "react";

export default function Demo() {
  const [size, set] = useState("M");
  return <button onClick={() => set("L")}>Choose large • {size}</button>;
}
