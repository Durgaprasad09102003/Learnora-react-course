import "./styles.css";
import { useState } from "react";

function Controls() {
  const [answer, set] = useState("");
  function solve(e) {
    e.preventDefault();
    const { left, right, op } = e.target.elements;
    const a = +left.value,
      b = +right.value;
    set(
      {
        "+": a + b,
        "−": a - b,
        "×": a * b,
        "÷": b ? a / b : "Cannot divide by zero",
      }[op.value],
    );
  }
  return (
    <form onSubmit={solve}>
      <input name="left" aria-label="First" type="number" step="any" required />
      <select aria-label="Operation" name="op">
        {["+", "−", "×", "÷"].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      <input
        name="right"
        aria-label="Second"
        type="number"
        step="any"
        required
      />
      <button>=</button>
      <output>{answer}</output>
    </form>
  );
}
export default function App() {
  return (
    <section className="mini-calculator">
      <Controls />
    </section>
  );
}
