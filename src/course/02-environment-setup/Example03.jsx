// Follow the import to the default export in App.jsx. Named exports instead use braces around their names.
import { useState } from "react";

export default function Demo() {
  const [version, set] = useState("");
  return (
    <button onClick={async () => set((await import("react")).version)}>
      Check React {version}
    </button>
  );
}
