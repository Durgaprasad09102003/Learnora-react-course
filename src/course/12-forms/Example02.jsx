import { useState } from "react";

export default function Demo() {
  const [answer, set] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        set(new FormData(e.currentTarget).get("city"));
      }}
    >
      <select aria-label="City" name="city">
        <option>Delhi</option>
        <option>Pune</option>
      </select>
      <button>Choose</button>
      {answer}
    </form>
  );
}
