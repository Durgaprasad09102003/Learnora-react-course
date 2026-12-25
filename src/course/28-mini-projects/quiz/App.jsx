import "./styles.css";
import { useState } from "react";

function Controls() {
  const questions = [
    ["Which hook stores visible state?", "useState", "useRef"],
    ["Which method creates rows?", "map", "find"],
    ["Which tag groups siblings without a wrapper?", "Fragment", "div"],
  ];
  const [i, next] = useState(0);
  const [score, set] = useState(0);
  if (i === questions.length)
    return (
      <button
        onClick={() => {
          next(0);
          set(0);
        }}
      >
        {score}/3 • Retry
      </button>
    );
  const [q, right, wrong] = questions[i];
  return (
    <>
      <b>{q}</b>
      {(i % 2 ? [right, wrong] : [wrong, right]).map((x) => (
        <button
          key={x}
          onClick={() => {
            if (x === right) set(score + 1);
            next(i + 1);
          }}
        >
          {x}
        </button>
      ))}
    </>
  );
}
export default function App() {
  return (
    <section className="mini-quiz">
      <Controls />
    </section>
  );
}
