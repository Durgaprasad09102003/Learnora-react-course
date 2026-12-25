import { useState } from "react";

export default function Demo() {
  const [msg, set] = useState("");
  return (
    <button
      onClick={() => {
        try {
          sessionStorage.setItem("demo.tab", "Saved");
          set(sessionStorage.getItem("demo.tab"));
        } catch {
          set("Unavailable");
        }
      }}
    >
      Write {msg}
    </button>
  );
}
