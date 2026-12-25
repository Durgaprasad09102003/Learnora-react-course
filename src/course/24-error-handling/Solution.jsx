import { useState } from "react";

export default function Demo() {
  const [msg, set] = useState("");
  return (
    <>
      <input
        aria-label="JSON"
        onChange={(e) => {
          try {
            JSON.parse(e.target.value);
            set("Valid");
          } catch {
            set("Check quotes and braces");
          }
        }}
      />
      <p role="status">{msg}</p>
    </>
  );
}
