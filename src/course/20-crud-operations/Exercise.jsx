import { useState } from "react";
export default function Exercise() {
  const [notes, set] = useState("");
  const [checked, check] = useState(false);
  return (
    <section>
      <label>
        Build this in VS Code — Count students matching a chosen group.
        <textarea
          placeholder="Write your prediction before checking the expected output"
          value={notes}
          onChange={(event) => set(event.target.value)}
        />
        <small>
          {notes.trim().length
            ? "Compare your approach with the solution below."
            : "Write a prediction before revealing the solution."}
        </small>
      </label>
      <button disabled={!notes.trim()} onClick={() => check(!checked)}>
        Check prediction
      </button>
      {checked && <p>Switching from A to B changes the count from 1 to 2.</p>}
    </section>
  );
}
