import { useState } from "react";

export default function Demo() {
  const [msg, set] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        set(e.target.elements.namedItem("message").value);
      }}
    >
      <input aria-label="Message" name="message" required />
      <button>Send</button>
      {msg}
    </form>
  );
}
