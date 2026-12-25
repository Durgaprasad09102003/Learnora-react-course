import { useState } from "react";
export default function Quiz({ lesson }) {
  const [answers, set] = useState({});
  const terms = lesson.terms;
  return (
    <>
      <h2>
        Knowledge check ·{" "}
        {terms.filter(([term], i) => answers[i] === term).length}/5
      </h2>
      {terms.map(([term, description], i) => {
        const choices = [term, terms[(i + 1) % 5][0], terms[(i + 3) % 5][0]];
        const offset = (i + lesson.day) % 3;
        return (
          <section key={term} className="card">
            <h3>{i + 1}. Which concept fits?</h3>
            <p>{description}.</p>
            {choices.map((_, j) => {
              const x = choices[(j + offset) % 3];
              return (
                <button
                  key={x}
                  disabled={!!answers[i]}
                  aria-pressed={answers[i] === x}
                  onClick={() => set({ ...answers, [i]: x })}
                >
                  {x}
                </button>
              );
            })}
            {answers[i] && (
              <p role="status">
                {answers[i] === term ? "Correct" : "Review"} — {term}.{" "}
                {description}.{" "}
                {answers[i] === term && lesson.demos[i % 4].result + ". "}{" "}
                {answers[i] !== term &&
                  answers[i] +
                    " — " +
                    terms.find((t) => t[0] === answers[i])[1] +
                    "."}
              </p>
            )}
          </section>
        );
      })}
      <button onClick={() => set({})}>Retry quiz</button>
    </>
  );
}
