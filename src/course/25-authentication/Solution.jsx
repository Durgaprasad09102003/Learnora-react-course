import { useState } from "react";

export default function Demo() {
  const [name, set] = useState("Demo visitor");
  return name ? (
    <button onClick={() => set("")}>Logout {name}</button>
  ) : (
    "Signed out"
  );
}
