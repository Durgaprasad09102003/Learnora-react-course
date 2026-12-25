import { useState } from "react";

export default function Demo() {
  const [msg, set] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        set(
          e.target.elements.namedItem("rating").value +
            " " +
            e.target.elements.namedItem("note").value,
        );
      }}
    >
      {["Good", "Great"].map((x) => (
        <label key={x}>
          <input required type="radio" name="rating" value={x} />
          {x}
        </label>
      ))}
      <textarea name="note" required aria-label="Note" />
      <button>Review</button>
      {msg}
    </form>
  );
}
