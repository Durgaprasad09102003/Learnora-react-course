import { useState } from "react";

export default function Demo() {
  const [msg, set] = useState("");
  return (
    <input
      aria-label={"JSON " + msg}
      placeholder={msg || "JSON"}
      onChange={(e) => {
        try {
          JSON.parse(e.target.value);
          set("Valid");
          e.target.setCustomValidity("");
        } catch {
          set("Invalid");
          e.target.setCustomValidity("Check JSON");
        }
        e.target.reportValidity();
      }}
    />
  );
}
