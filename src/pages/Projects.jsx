import { useState } from "react";
import lessons from "../data/courseData";
import projects from "../data/projects";
import LivePreview from "../components/LivePreview";
import { Link } from "react-router-dom";
export default function Projects() {
  const [demo, set] = useState(projects[0]);
  return (
    <div className="wrap">
      <div className="eyebrow">DAY 28 · HANDS-ON LAB</div>
      <h1>Mini projects</h1>
      <div className="grid">
        {projects.map((p, i) => (
          <button key={p.key} aria-pressed={demo === p} onClick={() => set(p)}>
            {String(i + 1).padStart(2, "0")} · {p.name}
          </button>
        ))}
      </div>
      <LivePreview
        key={demo.key}
        lesson={lessons[27]}
        demo={demo}
        level="Project lab"
      />
      <Link to="/lesson/29">Next up · Studio Supply capstone →</Link>
    </div>
  );
}
